import React, { useState, useCallback } from 'react';
import { Leaf, RefreshCcw } from 'lucide-react';
import { AnalysisState, ChatMessage, PlantData } from './types';
import { identifyPlant, sendChatMessage } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import PlantCard from './components/PlantCard';
import ChatInterface from './components/ChatInterface';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    data: null,
    imagePreview: null,
  });

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isChatTyping, setIsChatTyping] = useState(false);

  // Handle Image Selection and Analysis
  const handleImageSelected = async (base64: string) => {
    setAnalysis({
      isLoading: true,
      error: null,
      data: null,
      imagePreview: base64,
    });
    setMessages([]); // Reset chat on new image

    try {
      const result = await identifyPlant(base64);
      setAnalysis((prev) => ({
        ...prev,
        isLoading: false,
        data: result,
      }));
      
      // Add initial greeting from bot based on identification
      setMessages([{
        role: 'model',
        text: `I've identified this as ${result.name} (${result.scientificName})! \n\nFeel free to ask me any specific questions about its care.`,
        timestamp: new Date()
      }]);

    } catch (error) {
      console.error(error);
      setAnalysis((prev) => ({
        ...prev,
        isLoading: false,
        error: "Failed to identify the plant. Please try another image.",
      }));
    }
  };

  // Handle Chat Messages
  const handleSendMessage = useCallback(async (text: string) => {
    const newUserMessage: ChatMessage = { role: 'user', text, timestamp: new Date() };
    setMessages((prev) => [...prev, newUserMessage]);
    setIsChatTyping(true);

    try {
      // Prepare history for Gemini
      // Map local message format to GoogleGenAI Content format
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // If we have an identified plant, we pass it as context
      const plantContext = analysis.data || undefined;

      const responseText = await sendChatMessage(history, text, plantContext);

      const newBotMessage: ChatMessage = {
        role: 'model',
        text: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newBotMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        role: 'model',
        text: "I'm having trouble connecting right now. Please try again.",
        timestamp: new Date(),
        isError: true
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsChatTyping(false);
    }
  }, [messages, analysis.data]);

  const resetApp = () => {
    setAnalysis({
      isLoading: false,
      error: null,
      data: null,
      imagePreview: null,
    });
    setMessages([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 text-gray-800 font-sans pb-12">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={resetApp}>
            <div className="bg-emerald-600 p-2 rounded-lg">
               <Leaf className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-800 to-teal-600">
              Botanica AI
            </h1>
          </div>
          {analysis.imagePreview && (
            <button 
              onClick={resetApp}
              className="flex items-center space-x-2 text-sm font-medium text-emerald-700 hover:text-emerald-900 bg-emerald-100 hover:bg-emerald-200 px-4 py-2 rounded-full transition-colors"
            >
              <RefreshCcw className="w-4 h-4" />
              <span>New Scan</span>
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Welcome / Upload State */}
        {!analysis.imagePreview && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] animate-fade-in">
             <div className="text-center mb-10 max-w-2xl">
               <h2 className="text-4xl md:text-5xl font-extrabold text-emerald-900 mb-6 tracking-tight">
                 Your AI Gardening Assistant
               </h2>
               <p className="text-xl text-emerald-700/80 leading-relaxed">
                 Snap a photo of any plant to get instant identification, detailed care guides, and chat with our AI botanist.
               </p>
             </div>
             
             <div className="w-full max-w-md">
               <ImageUploader onImageSelected={handleImageSelected} />
             </div>

             {analysis.error && (
               <div className="mt-6 bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
                 {analysis.error}
               </div>
             )}
          </div>
        )}

        {/* Loading State */}
        {analysis.isLoading && (
           <div className="flex flex-col items-center justify-center min-h-[50vh]">
              <LoadingSpinner />
              <p className="mt-4 text-emerald-800 font-medium animate-pulse">Analyzing your plant...</p>
           </div>
        )}

        {/* Results Dashboard */}
        {!analysis.isLoading && analysis.data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in-up">
            
            {/* Left Column: Image & Plant Info */}
            <div className="lg:col-span-7 space-y-6">
              {/* Image Preview */}
              <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <img 
                  src={analysis.imagePreview!} 
                  alt="Uploaded Plant" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                   <p className="text-white p-4 font-medium opacity-90 text-sm">Original Photo</p>
                </div>
              </div>
              
              <PlantCard data={analysis.data} />
            </div>

            {/* Right Column: Chat */}
            <div className="lg:col-span-5 relative">
              <div className="sticky top-24">
                <ChatInterface 
                  messages={messages} 
                  onSendMessage={handleSendMessage}
                  isTyping={isChatTyping}
                />
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default App;
