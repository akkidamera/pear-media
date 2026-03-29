 "use client";
import { useState } from 'react';

export default function Home() {
  const [textInput, setTextInput] = useState('');
  const [enhancedText, setEnhancedText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

   
  const handleEnhance = async () => {
    if (!textInput) return alert("Please enter a prompt!");
    setLoading(true);
    setStatus('Analyzing tone and enhancing prompt...');
    try {
      const res = await fetch('/api/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: textInput }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setEnhancedText(data.enhancedText);
    } catch (err) {
      alert("Enhancement failed: " + err.message);
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  
  const handleGenerate = async () => {
    setLoading(true);
    setStatus('Generating image based on approved prompt...');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: enhancedText }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setImageUrl(data.url);
    } catch (err) {
      alert("Generation failed: " + err.message);
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

   
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setLoading(true);
    setStatus('Analyzing image objects and style...');
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
       
      setEnhancedText(`A creative variation focusing on: ${data.description}`);
      alert("Image analyzed successfully!");
    } catch (err) {
      alert("Analysis failed: " + err.message);
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 min-h-screen bg-slate-50">
       
      <div className="text-center my-12">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">PEAR MEDIA AI STUDIO</h1>
        <p className="text-slate-500 mt-2 font-medium">Prototype: Text Enhancement & Image Variation Workflow</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="space-y-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-bold text-blue-600 mb-4 uppercase tracking-wide">Text Input Workflow</h2>
            <textarea 
              className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32 text-slate-700"
              placeholder="Enter your basic idea here..."
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
            />
            <button 
              onClick={handleEnhance} 
              disabled={loading || !textInput}
              className="w-full mt-4 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:bg-slate-300 transition-all shadow-md"
            >
              {loading && status.includes('Analyzing') ? "Processing..." : "Enhance & Analyze Prompt ✨"}
            </button>
          </div>

          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-bold text-purple-600 mb-4 uppercase tracking-wide">Image Input Workflow</h2>
            <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-purple-400 transition-colors group">
              <input 
                type="file" 
                onChange={handleImageUpload} 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
              />
              <div className="text-slate-400 group-hover:text-purple-500">
                <p className="font-semibold">Click to upload image for analysis</p>
                <p className="text-xs mt-1">System will detect objects and theme</p>
              </div>
            </div>
          </div>
        </div>

         
        <div className="space-y-6">
          
          {loading && (
            <div className="bg-white border border-blue-100 p-4 rounded-xl flex items-center gap-3 shadow-sm">
              <div className="w-3 h-3 bg-blue-600 rounded-full animate-ping"></div>
              <p className="text-blue-700 font-bold text-xs uppercase">{status}</p>
            </div>
          )}

           
          {enhancedText && (
            <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-green-500 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-widest">Enhanced Proposal (Awaiting Approval)</h3>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-700 italic leading-relaxed">
                "{enhancedText}"
              </div>
              <div className="mt-6 flex gap-3">
                <button 
                  onClick={handleGenerate} 
                  disabled={loading}
                  className="flex-1 bg-green-600 text-white py-4 rounded-xl font-black hover:bg-green-700 transition shadow-lg shadow-green-100"
                >
                  APPROVE & GENERATE 🖼️
                </button>
                <button 
                  onClick={() => {setEnhancedText(''); setTextInput(''); setImageUrl('');}}
                  className="px-6 py-4 border border-slate-200 rounded-xl font-bold text-slate-400 hover:bg-slate-50 transition"
                >
                  RESET
                </button>
              </div>
            </div>
          )}

         
          {imageUrl && (
            <div className="bg-white p-2 rounded-2xl shadow-2xl border border-white overflow-hidden ring-1 ring-slate-200">
              <img 
                src={imageUrl} 
                alt="AI Result" 
                className="w-full h-auto rounded-xl"
              />
              <div className="p-4 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">FINAL GENERATION</span>
                <a href={imageUrl} download target="_blank" className="text-blue-600 text-xs font-black hover:underline">OPEN ORIGINAL</a>
              </div>
            </div>
          )}

          {!enhancedText && !imageUrl && !loading && (
            <div className="h-64 flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-100 rounded-2xl">
              <p className="text-sm font-bold uppercase tracking-widest">Awaiting Input...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}