import React, { useRef } from 'react';
import { Upload, Camera, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          onImageSelected(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <div 
        onClick={triggerUpload}
        className="cursor-pointer group relative border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-3xl bg-emerald-50 hover:bg-emerald-100 transition-all duration-300 h-64 flex flex-col items-center justify-center p-6 text-center"
      >
        <div className="bg-white p-4 rounded-full shadow-md mb-4 group-hover:scale-110 transition-transform duration-300">
            <Camera className="w-8 h-8 text-emerald-600" />
        </div>
        <h3 className="text-xl font-semibold text-emerald-800 mb-2">Identify a Plant</h3>
        <p className="text-emerald-600 text-sm max-w-xs">
          Click to upload or capture a photo. We'll identify it and tell you how to care for it.
        </p>
      </div>
    </div>
  );
};

export default ImageUploader;
