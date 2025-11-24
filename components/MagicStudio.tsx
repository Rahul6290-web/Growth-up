import React, { useState, useRef } from 'react';
import { editImageWithPrompt } from '../services/geminiService';
import { Upload, Wand2, Download, Image as ImageIcon, Loader2, Sparkles } from 'lucide-react';

const MagicStudio: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setOriginalImage(result);
        setGeneratedImage(null); // Reset generated on new upload
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!originalImage || !prompt) return;
    setLoading(true);
    try {
      // Strip base64 header for API
      const base64Data = originalImage.split(',')[1];
      const result = await editImageWithPrompt(base64Data, prompt);
      setGeneratedImage(result);
    } catch (error) {
      console.error("Image generation failed", error);
      alert("Failed to edit image. Try a simpler prompt.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex justify-center items-center gap-2">
          <Wand2 className="text-purple-600" /> Magic Studio
        </h1>
        <p className="text-slate-500">
          Upload an image and use natural language to edit it. 
          <br/><span className="text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded-full mt-2 inline-block">Powered by Gemini 2.5 Flash Image</span>
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Upload className="w-4 h-4" /> Source Image
          </h3>
          
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`
              border-2 border-dashed rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer transition-colors overflow-hidden relative
              ${originalImage ? 'border-purple-200 bg-purple-50/30' : 'border-slate-300 hover:border-purple-400 hover:bg-slate-50'}
            `}
          >
            {originalImage ? (
              <img src={originalImage} alt="Original" className="w-full h-full object-contain" />
            ) : (
              <>
                <div className="bg-slate-100 p-4 rounded-full mb-3">
                  <ImageIcon className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-sm font-medium text-slate-600">Click to upload photo</p>
                <p className="text-xs text-slate-400 mt-1">PNG, JPG supported</p>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Edit Instruction
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'Add a vintage filter', 'Make it snowy', 'Add a cat'"
                className="flex-1 border border-slate-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500/20 focus:outline-none"
              />
              <button
                onClick={handleGenerate}
                disabled={!originalImage || !prompt || loading}
                className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Wand2 className="w-4 h-4" />}
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-purple-700">
            <Sparkles className="w-4 h-4" /> Result
          </h3>
          
          <div className="bg-slate-900 rounded-xl h-64 flex items-center justify-center overflow-hidden relative border border-slate-200">
            {loading ? (
              <div className="text-center">
                <Loader2 className="w-10 h-10 text-purple-500 animate-spin mx-auto mb-2" />
                <p className="text-slate-400 text-sm">Gemini is processing pixels...</p>
              </div>
            ) : generatedImage ? (
              <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
            ) : (
              <p className="text-slate-500 text-sm">Generated image will appear here</p>
            )}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              disabled={!generatedImage}
              className="border border-slate-200 hover:bg-slate-50 disabled:opacity-50 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
              onClick={() => {
                  if (generatedImage) {
                      const link = document.createElement('a');
                      link.href = generatedImage;
                      link.download = 'edited-image.png';
                      link.click();
                  }
              }}
            >
              <Download className="w-4 h-4" /> Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagicStudio;