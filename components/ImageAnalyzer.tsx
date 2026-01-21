
import React, { useState, useRef } from 'react';
import { Upload, X, Loader2, Search, FileText } from 'lucide-react';
import { analyzeMedicalImage } from '../geminiService';

const ImageAnalyzer: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysis('');
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    try {
      const base64 = selectedImage.split(',')[1];
      const result = await analyzeMedicalImage(base64, "Analyze this medical image (e.g. X-ray, MRI, skin rash). Provide findings and suggest potential areas of concern for a doctor to review.");
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/95 rounded-2xl shadow-sm border border-pink-100 p-8 text-center">
        {!selectedImage ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-pink-200 rounded-2xl p-12 hover:border-sky-300 hover:bg-sky-50/50 transition-all cursor-pointer group"
          >
            <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Upload className="w-8 h-8 text-pink-400" />
            </div>
            <h4 className="text-lg font-bold text-slate-800 mb-2">Upload Medical Image</h4>
            <p className="text-slate-400 text-sm">Support for X-rays, MRI scans, or skin photos (JPEG/PNG)</p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*"
            />
          </div>
        ) : (
          <div className="relative inline-block max-w-full">
            <img src={selectedImage} alt="Uploaded medical document" className="rounded-2xl max-h-96 shadow-xl border-4 border-white" />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-3 -right-3 p-2 bg-pink-500 text-white rounded-full shadow-lg hover:bg-pink-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {selectedImage && !analysis && (
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={startAnalysis}
              disabled={isAnalyzing}
              className="bg-sky-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-sky-600 shadow-lg shadow-sky-100 transition-all"
            >
              {isAnalyzing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              {isAnalyzing ? 'Analyzing Pattern...' : 'Run Pharma-Nova Scan'}
            </button>
          </div>
        )}
      </div>

      {analysis && (
        <div className="bg-white/95 rounded-2xl shadow-sm border border-pink-100 p-6 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-pink-50">
            <div className="p-2 bg-pink-50 rounded-lg">
              <FileText className="w-5 h-5 text-pink-500" />
            </div>
            <h4 className="font-bold text-slate-800">AI Interpretation Report</h4>
          </div>
          <div className="prose prose-pink max-w-none">
            <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-sm">
              {analysis}
            </div>
          </div>
          <div className="mt-8 p-4 bg-sky-50/50 rounded-xl border border-sky-100 text-xs text-sky-700 flex items-start gap-3">
            <Loader2 className="w-4 h-4 flex-shrink-0 animate-pulse mt-0.5" />
            <p>
              This is a prototype analysis. The model is trained to recognize patterns but cannot replace clinical validation. 
              The findings above should be reviewed by a certified healthcare professional.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageAnalyzer;
