import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Satellite, Cpu, Radio, CheckCircle2 } from 'lucide-react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  const statuses = [
    { text: "Connecting to Copernicus Sentinel-2 Constellation...", icon: Satellite },
    { text: "Initializing Geospatial Processing Subsystems...", icon: Radio },
    { text: "Mounting U-Net Forest Segmentation Weights...", icon: Cpu },
    { text: "Synchronizing Multi-Temporal Change Engine...", icon: Shield },
    { text: "Environmental Intelligence Operational.", icon: CheckCircle2 },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete && onComplete(), 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return next > 100 ? 100 : next;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    if (progress < 25) setStatusIdx(0);
    else if (progress < 50) setStatusIdx(1);
    else if (progress < 75) setStatusIdx(2);
    else if (progress < 95) setStatusIdx(3);
    else setStatusIdx(4);
  }, [progress]);

  const CurrentIcon = statuses[statusIdx].icon;

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07110D] text-[#F1F5F2] scanline-grid overflow-hidden"
    >
      {/* Background orbital rings */}
      <div className="absolute w-[600px] h-[600px] rounded-full border border-[#8BDBA5]/10 animate-[spin_30s_linear_infinite]" />
      <div className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-[#8BDBA5]/20 animate-[spin_20s_linear_infinite_reverse]" />
      <div className="absolute w-[260px] h-[260px] rounded-full border border-[#C7F36B]/15 animate-[pulse_4s_ease-in-out_infinite]" />

      <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
        {/* Core emblem */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-2xl bg-[#101F18] border border-[#8BDBA5]/30 flex items-center justify-center shadow-glow-green">
            <CurrentIcon className="w-9 h-9 text-[#8BDBA5] animate-pulse" />
          </div>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7F36B] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C7F36B]"></span>
          </span>
        </div>

        {/* Title & Tagline */}
        <h1 className="text-3xl font-bold tracking-wider font-mono text-[#F1F5F2] mb-1">
          FORESTWATCH <span className="text-[#8BDBA5]">AI</span>
        </h1>
        <p className="text-xs uppercase tracking-[0.25em] text-[#91A39A] mb-8 font-mono">
          See What Satellites See. Protect What Matters.
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-[#101F18] border border-[#1B2E24] rounded-full h-2 mb-3 overflow-hidden p-0.5">
          <motion.div 
            className="h-full bg-gradient-to-r from-[#3DA66B] via-[#8BDBA5] to-[#C7F36B] rounded-full shadow-[0_0_12px_rgba(139,219,165,0.6)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Status text */}
        <div className="flex justify-between w-full text-xs font-mono text-[#91A39A]">
          <span className="truncate pr-2 text-left text-[#8BDBA5]">{statuses[statusIdx].text}</span>
          <span className="font-semibold text-[#F1F5F2]">{progress}%</span>
        </div>

        <div className="mt-8 pt-4 border-t border-[#1B2E24]/60 text-[11px] text-[#5A6F64] font-mono tracking-wide">
          SYSTEM CLASSIFICATION: EO-MULTISPECTRAL INTELLIGENCE
        </div>
      </div>
    </motion.div>
  );
}
