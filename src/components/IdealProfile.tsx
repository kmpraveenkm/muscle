import * as React from "react";
import { motion } from "motion/react";
import { Activity, Target, TrendingUp } from "lucide-react";

const PROFILES = [
  {
    id: "athletic",
    title: "Athletic",
    muscleMass: "High",
    bodyFat: "10-12%",
    description: "Balanced physique with visible muscle definition and high functional strength.",
    image: "https://picsum.photos/seed/athletic/800/800"
  },
  {
    id: "bodybuilder",
    title: "Bodybuilder",
    muscleMass: "Very High",
    bodyFat: "6-8%",
    description: "Extreme muscle hypertrophy with minimal body fat for maximum definition.",
    image: "https://picsum.photos/seed/bodybuilder/800/800"
  },
  {
    id: "lean",
    title: "Lean & Toned",
    muscleMass: "Moderate",
    bodyFat: "12-15%",
    description: "Slim physique with aesthetic muscle tone and excellent cardiovascular health.",
    image: "https://picsum.photos/seed/lean/800/800"
  }
];

export function IdealProfile() {
  const [activeTab, setActiveTab] = React.useState(PROFILES[0].id);

  const activeProfile = PROFILES.find(p => p.id === activeTab)!;

  return (
    <div className="p-8 bg-zinc-900/50 rounded-3xl border border-zinc-800">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          <div className="flex gap-2 mb-8 p-1 bg-zinc-800 rounded-xl w-fit">
            {PROFILES.map((profile) => (
              <button
                key={profile.id}
                onClick={() => setActiveTab(profile.id)}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                  activeTab === profile.id
                    ? "bg-orange-500 text-white shadow-lg"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {profile.title}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-4xl font-display uppercase italic mb-6 text-white">
              The <span className="text-orange-500">{activeProfile.title}</span> Standard
            </h3>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              {activeProfile.description}
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-zinc-800/50 border border-zinc-700">
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">
                  <Activity size={14} />
                  Muscle Mass
                </div>
                <div className="text-2xl font-black text-white">{activeProfile.muscleMass}</div>
              </div>
              <div className="p-6 rounded-2xl bg-zinc-800/50 border border-zinc-700">
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">
                  <TrendingUp size={14} />
                  Body Fat
                </div>
                <div className="text-2xl font-black text-white">{activeProfile.bodyFat}</div>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-orange-500/10 border border-orange-500/20">
              <div className="flex items-center gap-3 text-orange-500 font-bold mb-2">
                <Target size={20} />
                Key Focus
              </div>
              <p className="text-zinc-300 text-sm">
                To achieve this profile, focus on progressive overload and a strict macronutrient balance optimized for recovery.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="w-full md:w-[400px]">
          <motion.div
            key={activeTab + "-img"}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[3/4] rounded-2xl overflow-hidden border border-zinc-800 relative group"
          >
            <img
              src={activeProfile.image}
              alt={activeProfile.title}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
