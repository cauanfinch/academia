
import React, { useState, useRef } from 'react';
import { Camera, RefreshCw, CheckCircle2, AlertCircle, Loader2, Info, Video, ExternalLink, Activity } from 'lucide-react';
import { identifyEquipment } from '../services/gemini';
import { EquipmentScanResult } from '../types';

const EquipmentScanner: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<(EquipmentScanResult & {videoUrl: string, imageUrl: string}) | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(',')[1];
      setImage(reader.result as string);
      setIsLoading(true);
      setError(null);
      setResult(null);

      try {
        const data = await identifyEquipment(base64);
        setResult(data);
      } catch (err) {
        setError('Não foi possível identificar. Tente com mais luz.');
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      {!image ? (
        <section className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 bg-slate-900/50 rounded-[40px] border-4 border-dashed border-slate-800 p-8">
          <div className="w-24 h-24 bg-lime-400/10 text-lime-400 rounded-full flex items-center justify-center">
            <Camera size={48} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-outfit font-black uppercase italic tracking-tighter">Vibe Vision IA</h2>
            <p className="text-slate-500 text-sm font-medium">Aponte para qualquer máquina e aprenda em segundos.</p>
          </div>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-full max-w-xs bg-lime-400 text-slate-950 py-5 rounded-3xl font-black uppercase tracking-[0.2em] shadow-xl shadow-lime-500/20 active:scale-95 transition-all"
          >
            ESCANEAR MÁQUINA
          </button>
          <input type="file" ref={fileInputRef} onChange={handleCapture} accept="image/*" capture="environment" className="hidden" />
        </section>
      ) : (
        <div className="space-y-6 animate-in zoom-in-95 duration-300 pb-10">
          <div className="relative aspect-video rounded-[32px] overflow-hidden border-2 border-slate-800 shadow-2xl">
            <img src={image} className="w-full h-full object-cover" alt="Scan" />
            {isLoading && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center gap-4 text-lime-400">
                <Loader2 size={48} className="animate-spin" />
                <p className="font-black uppercase tracking-widest text-[10px]">Consultando Bio-IA...</p>
              </div>
            )}
          </div>

          {result && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <h3 className="text-3xl font-outfit font-black text-white italic tracking-tighter">{result.name}</h3>
                <a 
                  href={result.videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-red-600/20"
                >
                  <Video size={14} /> Ver Execução
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl space-y-2">
                   <h4 className="text-[10px] font-black text-lime-400 uppercase tracking-widest">Alvo Muscular</h4>
                   <div className="flex flex-wrap gap-1">
                      {result.muscles.map(m => (
                        <span key={m} className="px-2 py-0.5 bg-lime-400/10 text-lime-400 rounded-md text-[9px] font-black">{m}</span>
                      ))}
                   </div>
                 </div>
                 <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl relative overflow-hidden">
                    <img src={result.imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-20" />
                    <div className="relative z-10">
                       <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Dica Bio</h4>
                       <p className="text-[10px] text-white font-bold leading-tight mt-1">{result.tips}</p>
                    </div>
                 </div>
              </div>

              <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-lime-400">
                   <Activity size={18} />
                   <h4 className="font-black text-xs uppercase tracking-widest">Guia de Execução</h4>
                </div>
                <p className="text-sm text-slate-300 font-medium leading-relaxed">{result.execution}</p>
              </section>

              <section className="bg-red-500/10 border border-red-500/20 rounded-3xl p-6 space-y-4">
                <h4 className="font-black text-xs uppercase tracking-widest text-red-400 flex items-center gap-2">
                   <AlertCircle size={18} /> Erros Comuns
                </h4>
                <ul className="space-y-2">
                   {result.commonErrors.map((err, i) => (
                     <li key={i} className="text-xs text-slate-400 font-medium flex items-center gap-2">
                       <div className="w-1.5 h-1.5 bg-red-500 rounded-full" /> {err}
                     </li>
                   ))}
                </ul>
              </section>

              <button 
                onClick={() => { setImage(null); setResult(null); }}
                className="w-full py-5 border-2 border-slate-800 rounded-3xl font-black text-slate-500 uppercase tracking-widest text-xs"
              >
                NOVA CONSULTA
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EquipmentScanner;
