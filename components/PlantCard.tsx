import React from 'react';
import { PlantData } from '../types';
import { Droplets, Sun, Thermometer, Sprout, Info, Sparkles } from 'lucide-react';

interface PlantCardProps {
  data: PlantData;
}

const PlantCard: React.FC<PlantCardProps> = ({ data }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-emerald-100 animate-fade-in-up">
      <div className="bg-emerald-600 p-6 text-white">
        <h2 className="text-3xl font-bold">{data.name}</h2>
        <p className="text-emerald-100 italic mt-1">{data.scientificName}</p>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
          <h3 className="flex items-center text-emerald-800 font-semibold mb-2">
            <Info className="w-5 h-5 mr-2" />
            Description
          </h3>
          <p className="text-gray-700 leading-relaxed">{data.description}</p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Sprout className="w-6 h-6 mr-2 text-emerald-600" />
            Care Instructions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start p-3 bg-blue-50 rounded-lg">
              <Droplets className="w-5 h-5 text-blue-500 mt-1 mr-3 flex-shrink-0" />
              <div>
                <span className="block text-sm font-semibold text-blue-900">Water</span>
                <span className="text-sm text-gray-700">{data.care.water}</span>
              </div>
            </div>

            <div className="flex items-start p-3 bg-amber-50 rounded-lg">
              <Sun className="w-5 h-5 text-amber-500 mt-1 mr-3 flex-shrink-0" />
              <div>
                <span className="block text-sm font-semibold text-amber-900">Light</span>
                <span className="text-sm text-gray-700">{data.care.light}</span>
              </div>
            </div>

            <div className="flex items-start p-3 bg-stone-50 rounded-lg">
              <Sprout className="w-5 h-5 text-stone-500 mt-1 mr-3 flex-shrink-0" />
              <div>
                <span className="block text-sm font-semibold text-stone-900">Soil</span>
                <span className="text-sm text-gray-700">{data.care.soil}</span>
              </div>
            </div>

            <div className="flex items-start p-3 bg-red-50 rounded-lg">
              <Thermometer className="w-5 h-5 text-red-500 mt-1 mr-3 flex-shrink-0" />
              <div>
                <span className="block text-sm font-semibold text-red-900">Temperature</span>
                <span className="text-sm text-gray-700">{data.care.temperature}</span>
              </div>
            </div>
            
             <div className="flex items-start p-3 bg-purple-50 rounded-lg md:col-span-2">
              <Sparkles className="w-5 h-5 text-purple-500 mt-1 mr-3 flex-shrink-0" />
              <div>
                <span className="block text-sm font-semibold text-purple-900">Fertilizer</span>
                <span className="text-sm text-gray-700">{data.care.fertilizer}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
           <h3 className="flex items-center text-yellow-800 font-semibold mb-2">
            <Sparkles className="w-5 h-5 mr-2" />
            Fun Fact
          </h3>
          <p className="text-gray-700 italic">{data.funFact}</p>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
