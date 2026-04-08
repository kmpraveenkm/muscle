import * as React from "react";
import { motion } from "motion/react";
import { Upload, Camera, Shield, Zap, Activity } from "lucide-react";
import { Button } from "./ui/Button";

interface LandingProps {
  onStart: () => void;
}

export function Landing({ onStart }: LandingProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] rounded-full bg-blue-500/10 blur-[100px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
            <Activity className="text-white" size={24} />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">MuscleScan AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Technology</a>
          <a href="#" className="hover:text-white transition-colors">Science</a>
          <a href="#" className="hover:text-white transition-colors">Community</a>
        </div>
        <Button variant="outline" size="sm" onClick={onStart}>Analyze Now</Button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold uppercase tracking-widest mb-6">
              <Zap size={14} />
              Powered by Advanced CNN
            </div>
            <h1 className="text-6xl md:text-8xl font-display leading-[0.9] tracking-tighter mb-8 uppercase italic">
              Quantify Your <br />
              <span className="text-orange-500">Muscle Mass</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-lg mb-10 leading-relaxed">
              Upload a photo and let our neural network analyze your physique. Get precise estimates of muscle mass and body composition in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={onStart} className="gap-2">
                <Upload size={20} />
                Upload Photo
              </Button>
              <Button variant="secondary" size="lg" className="gap-2">
                <Shield size={20} />
                Privacy First
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
              <img
                src="https://picsum.photos/seed/fitness/1000/1000"
                alt="Fitness Analysis"
                className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
              
              {/* Scanning Effect */}
              <motion.div
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.8)] z-20"
              />

              {/* Data Overlays */}
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
                  <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Muscle Index</div>
                  <div className="text-2xl font-black text-orange-500">84.2</div>
                </div>
                <div className="p-4 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
                  <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Body Fat %</div>
                  <div className="text-2xl font-black text-blue-400">12.5%</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-32">
          {[
            { icon: <Camera />, title: "Instant Capture", desc: "Just snap or upload a photo of your physique." },
            { icon: <Zap />, title: "Neural Analysis", desc: "Our CNN identifies muscle groups and estimates volume." },
            { icon: <Activity />, title: "Track Progress", desc: "Monitor your gains with detailed historical data." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-orange-500/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
