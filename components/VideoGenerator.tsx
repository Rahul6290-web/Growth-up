import React, { useState, useRef } from 'react';
import { generateVideoFromImage } from '../services/geminiService';
import { Video, Clapperboard, Upload, Loader2, AlertCircle } from 'lucide-react';

const VideoGenerator: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [keyError, setKeyError] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setVideoUrl(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image) return;
    
    // Check for API Key selection (Veo requirement)
    if (window.aistudio) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        setKeyError(true);
        return;
      }
    }

    setLoading(true);
    setKeyError(false);
    setStatus('Initializing Veo model...');
    
    try {
      const base64Data = image.split(',')[1];
      setStatus('Generating video... This may take a moment.');
      const url = await generateVideoFromImage(base64Data, prompt);
      setVideoUrl(url);
      setStatus('Done!');
    } catch (error: any) {
      console.error(error);
      if (error.message === 'API_KEY_MISSING' || error.message?.includes('Requested entity was not found')) {
        setKeyError(true);
      } else {
        alert("Video generation failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const openKeySelection = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      // Assume success and clear error to allow retry
      setKeyError(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2 flex justify-center items-center gap-2">
          <Clapperboard className="text-red-500" /> Animate with Veo
        </h1>
        <p className="text-slate-500">
          Bring your static educational assets to life using Veo video generation.
        </p>
      </div>

      {keyError && (
        <div className="mb-6 bg-amber-50 border border-amber-200 p-4 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
          <div>
            <h4 className="font-semibold text-amber-800">Billing Account Required</h4>
            <p className="text-sm text-amber-700 mt-1">
              Veo models require a paid billing project. Please select your API Key project to continue.
            </p>
            <div className="mt-3 flex gap-4 items-center">
                <button 
                    onClick={openKeySelection}
                    className="bg-amber-600 text-white px-4 py-2 rounded-md text-sm hover:bg-amber-700 transition"
                >
                    Select API Key Project
                </button>
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-sm text-amber-800 underline">Read billing docs</a>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
            {/* Left: Input */}
            <div className="flex-1 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Reference Image</label>
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="h-48 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition relative overflow-hidden"
                    >
                        {image ? (
                            <img src={image} alt="Ref" className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-center p-4">
                                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                                <span className="text-sm text-slate-500">Upload Image</span>
                            </div>
                        )}
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Animation Prompt (Optional)</label>
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe how the image should move (e.g., 'The flag waves in the wind', 'The camera zooms out')"
                        className="w-full border border-slate-200 rounded-lg p-3 h-24 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none resize-none"
                    />
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={!image || loading}
                    className="w-full bg-red-600 hover:bg-red-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold shadow-lg shadow-red-500/20 flex justify-center items-center gap-2"
                >
                    {loading ? <><Loader2 className="animate-spin" /> Generating...</> : <><Video className="w-5 h-5" /> Generate Video</>}
                </button>
                {loading && <p className="text-center text-sm text-slate-500 animate-pulse">{status}</p>}
            </div>

            {/* Right: Output */}
            <div className="flex-1 bg-black rounded-xl flex items-center justify-center min-h-[300px]">
                {videoUrl ? (
                    <video 
                        src={videoUrl} 
                        controls 
                        autoPlay 
                        loop 
                        className="w-full h-full rounded-xl"
                    />
                ) : (
                    <div className="text-center text-slate-600">
                        <Video className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p className="text-sm">Video output will appear here</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default VideoGenerator;