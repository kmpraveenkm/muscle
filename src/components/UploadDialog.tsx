import * as React from "react";
import { motion } from "motion/react";
import { Upload, Loader2, CheckCircle2, AlertCircle, RefreshCcw, Activity } from "lucide-react";
import { Modal } from "./ui/Modal";
import { Button } from "./ui/Button";
import { analyzeMuscleMass, type AnalysisResult } from "@/src/services/gemini";

interface UploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UploadDialog({ isOpen, onClose }: UploadDialogProps) {
  const [file, setFile] = React.useState<File | null>(null);
  const [preview, setPreview] = React.useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [result, setResult] = React.useState<AnalysisResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!preview || !file) return;

    setIsAnalyzing(true);
    setError(null);
    try {
      const analysisResult = await analyzeMuscleMass(preview, file.type);
      setResult(analysisResult);
    } catch (err) {
      setError("Failed to analyze image. Please try again with a clearer photo.");
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Physique Analysis">
      <div className="space-y-6">
        {!preview ? (
          <div className="relative group">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="border-2 border-dashed border-zinc-800 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 group-hover:border-orange-500/50 transition-colors bg-zinc-900/50">
              <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500 group-hover:text-orange-500 transition-colors">
                <Upload size={32} />
              </div>
              <div className="text-center">
                <p className="text-white font-bold">Click or drag to upload</p>
                <p className="text-zinc-500 text-sm">PNG, JPG or WEBP (max 10MB)</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
              <img src={preview} alt="Preview" className="w-full h-full object-contain" />
              {isAnalyzing && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                  <Loader2 className="text-orange-500 animate-spin" size={48} />
                  <p className="text-white font-bold animate-pulse">Neural Network Processing...</p>
                </div>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500 text-sm">
                <AlertCircle size={20} />
                {error}
              </div>
            )}

            {result ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-zinc-800/50 border border-zinc-700">
                    <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Muscle Mass</div>
                    <div className="text-xl font-black text-white">{result.muscleMassEstimate}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-zinc-800/50 border border-zinc-700">
                    <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Body Fat %</div>
                    <div className="text-xl font-black text-white">{result.bodyFatPercentage}</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-800/50 border border-zinc-700">
                  <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3">Recommendations</div>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                        <CheckCircle2 className="text-orange-500 shrink-0 mt-0.5" size={16} />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <Button onClick={reset} variant="secondary" className="flex-1 gap-2">
                    <RefreshCcw size={18} />
                    New Scan
                  </Button>
                  <Button onClick={onClose} className="flex-1">Done</Button>
                </div>
              </motion.div>
            ) : (
              !isAnalyzing && (
                <div className="flex gap-3">
                  <Button onClick={reset} variant="secondary" className="flex-1">Cancel</Button>
                  <Button onClick={handleAnalyze} className="flex-1 gap-2">
                    <Activity size={18} />
                    Start Analysis
                  </Button>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
