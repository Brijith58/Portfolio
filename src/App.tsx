/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring
} from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowUpRight, 
  ArrowUp,
  Moon, 
  Sun, 
  Cpu, 
  Database, 
  GitBranch, 
  Terminal, 
  Activity, 
  ChevronRight, 
  Scan, 
  Radio,
  Wind, 
  Gauge, 
  Thermometer, 
  CloudLightning, 
  RefreshCw, 
  Play, 
  CheckCircle2, 
  AlertTriangle,
  Server,
  Layers,
  FileCheck
} from 'lucide-react';

import { 
  HERO_INFO, 
  ABOUT_INFO, 
  SKILLS_DATA, 
  PROJECTS_DATA, 
  PUBLICATION_DATA,
  TIMELINE_DATA, 
  PHILOSOPHY_QUOTE 
} from './data';
import { Project } from './types';
import MonoCube from './components/MonoCube';
import ProjectDetailsModal from './components/ProjectDetailsModal';
import BmpShell from './components/BmpShell';

function SectionDivider({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <motion.div 
      ref={ref} 
      className="w-full max-w-[1440px] mx-auto px-6 md:px-16 pointer-events-none select-none overflow-hidden py-4"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 0.4, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div 
        style={{ x }}
        className="flex items-center justify-between text-[8px] font-mono text-muted tracking-[0.25em] uppercase w-[108%] -ml-[4%]"
      >
        <div className="flex items-center gap-3 flex-1 mr-4">
          <span className="font-bold text-[10px] text-neutral-400 dark:text-neutral-600">+</span>
          <div className="flex-1 h-px border-t border-dashed border-muted/20" />
        </div>
        <span className="px-3 py-1 border border-muted/15 bg-neutral-900/5 dark:bg-neutral-100/5 font-extrabold tracking-[0.3em] shrink-0">
          {label}
        </span>
        <div className="flex items-center gap-3 flex-1 ml-4">
          <div className="flex-1 h-px border-t border-dashed border-muted/20" />
          <span className="font-bold text-[10px] text-neutral-400 dark:text-neutral-600">+</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ParallaxBackgroundText({ text, speed = 0.15, offsetStyles = "right-4 bottom-8" }: { text: string; speed?: number; offsetStyles?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-120 * speed, 120 * speed]);
  
  // Calculate depth-blur based on distance from the center of the viewport (scrollYProgress = 0.5)
  const blurValue = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, 8]);
  const filter = useTransform(blurValue, (v) => `blur(${v}px)`);
  
  // Subtle scale change to enhance 3D parallax depth
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.93, 1, 0.93]);
  
  // Dynamic opacity fade-out away from center (balances light and dark modes elegantly)
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.008, 0.035, 0.008]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      <motion.div 
        style={{ y, filter, scale, opacity }} 
        className={`absolute ${offsetStyles} text-[8rem] md:text-[18rem] font-display font-black leading-none uppercase tracking-tighter text-neutral-800 dark:text-[#F5F5F5] select-none`}
      >
        {text}
      </motion.div>
    </div>
  );
}

function ViewportStaggerContainer({ 
  children, 
  className = "", 
  id, 
  amount = 0.1 
}: { 
  children: React.ReactNode; 
  className?: string; 
  id?: string; 
  amount?: number 
}) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.14,
      }
    }
  };

  return (
    <motion.div
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
}

function ViewportStaggerItem({ 
  children, 
  className = "",
  yOffset = 20 
}: { 
  children: React.ReactNode; 
  className?: string;
  yOffset?: number 
}) {
  const itemVariants = {
    hidden: { opacity: 0, y: yOffset },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const outerTargetX = useMotionValue(-100);
  const outerTargetY = useMotionValue(-100);
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [clickCount, setClickCount] = useState(0);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.6 };
  const cursorX = useSpring(outerTargetX, springConfig);
  const cursorY = useSpring(outerTargetY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setIsHidden(false);

      const target = e.target as HTMLElement | null;
      let hoveredElement: HTMLElement | null = null;
      
      if (target) {
        hoveredElement = (
          target.closest('a') || 
          target.closest('button') || 
          target.closest('[role="button"]') ||
          target.closest('[id^="sk-card-"]') ||
          target.closest('.cursor-pointer') ||
          (target.tagName === 'A' || target.tagName === 'BUTTON' || target.classList.contains('cursor-pointer') ? target : null)
        ) as HTMLElement | null;
      }

      if (hoveredElement) {
        setIsHovered(true);
        const rect = hoveredElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Inner dot: magnetic pull towards center
        mouseX.set(centerX + (e.clientX - centerX) * 0.25);
        mouseY.set(centerY + (e.clientY - centerY) * 0.25);
        
        // Outer crosshair: exact center snap
        outerTargetX.set(centerX);
        outerTargetY.set(centerY);
      } else {
        setIsHovered(false);
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        outerTargetX.set(e.clientX);
        outerTargetY.set(e.clientY);
      }
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseDown = () => {
      setClickCount((prev) => prev + 1);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, [mouseX, mouseY, outerTargetX, outerTargetY]);

  if (isHidden) return null;

  return (
    <>
      <style>{`
        @media (min-width: 768px) {
          *, a, button, [role="button"], select, input, textarea, .cursor-pointer {
            cursor: none !important;
          }
        }
      `}</style>
      
      {/* Dynamic Ripple Element on Click */}
      {clickCount > 0 && (
        <motion.div
          key={`ripple-${clickCount}`}
          className="fixed top-0 left-0 rounded-full border border-black dark:border-[#F5F5F5] pointer-events-none z-50 mix-blend-difference hidden md:block"
          style={{
            x: mouseX,
            y: mouseY,
            translateX: "-50%",
            translateY: "-50%",
            width: 8,
            height: 8,
          }}
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 6, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      )}

      {/* Inner Dot - Exact Tracking with Magnetic Pull */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 bg-black dark:bg-[#F5F5F5] rounded-full pointer-events-none z-50 mix-blend-difference hidden md:block"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      
      {/* Outer Corners Crosshair - Spring Snapping to Center */}
      <motion.div
        className="fixed top-0 left-0 w-7 h-7 pointer-events-none z-50 hidden md:block text-black dark:text-[#F5F5F5] mix-blend-difference"
        animate={{
          scale: isHovered ? 1.4 : 1,
          rotate: isHovered ? 45 : 0,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        {/* Architectural bounding frame lines */}
        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-current opacity-80" />
        <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-current opacity-80" />
        <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-current opacity-80" />
        <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-current opacity-80" />
      </motion.div>
    </>
  );
}

const SKILL_DESCRIPTIONS: Record<string, string> = {
  "LANGUAGES": "Foundational programming paradigms, syntax compilation, static compilation optimization, and memory-efficient algorithms.",
  "FRAMEWORKS": "High-throughput modular state machines, responsive typography and layout viewports, and unified system lifecycle layers.",
  "DEVOP & CLOUD": "Continuous delivery pipelines, production cluster nodes, automated container networking, and secure VM provisioning.",
  "ML & DATA Science": "Supervised transfer learning networks, high-dimension SMOTE target scaling, and automated computer vision inference pipelines."
};

function SkillCard({ cat, idx, isDarkMode }: { cat: any; idx: number; isDarkMode: boolean; key?: any }) {
  const [isHovered, setIsHovered] = useState(false);
  const desc = SKILL_DESCRIPTIONS[cat.title] || "";

  return (
    <div
      className={`p-8 transition-all duration-300 relative group flex flex-col justify-between overflow-hidden cursor-none ${
        isDarkMode 
          ? 'bg-[#000] hover:bg-[#070707]' 
          : 'bg-[#F5F5F5] hover:bg-white'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={`sk-card-${idx}`}
    >
      {/* Outer Border Expansion Overlay (Architectural double border) */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-20 border border-neutral-400 dark:border-neutral-700"
        initial={{ inset: 0, opacity: 0 }}
        animate={{
          inset: isHovered ? "-4px" : "0px",
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Crosshair accents mirroring the custom cursor blueprint theme */}
      <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-neutral-400 dark:border-neutral-600 opacity-60 z-30" />
      <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-neutral-400 dark:border-neutral-600 opacity-60 z-30" />
      <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-neutral-400 dark:border-neutral-600 opacity-60 z-30" />
      <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-neutral-400 dark:border-neutral-600 opacity-60 z-30" />

      <div>
        <div className="flex items-center justify-between mb-8">
          <span className="font-mono text-[11px] font-bold tracking-widest text-muted">
            {cat.title}
          </span>
          <span className="font-mono text-[10px] text-muted-foreground opacity-50">
            [0{idx + 1}]
          </span>
        </div>

        <div className="space-y-3">
          {cat.items.map((item: string) => (
            <div 
              key={item} 
              className="flex items-center justify-between transition-transform duration-300"
              style={{
                transform: isHovered ? "translateX(4px)" : "translateX(0px)"
              }}
            >
              <span className="font-display text-lg font-semibold tracking-tight">{item}</span>
              <span className={`font-mono text-[9px] transition-all duration-300 ${isHovered ? 'opacity-100 text-muted' : 'opacity-0'}`}>
                OK
              </span>
            </div>
          ))}
        </div>

        {/* Revealed descriptive snippet */}
        <motion.div
          initial={{ height: 0, opacity: 0, marginTop: 0 }}
          animate={{
            height: isHovered ? "auto" : 0,
            opacity: isHovered ? 1 : 0,
            marginTop: isHovered ? 16 : 0
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden border-t border-dashed border-muted/10"
        >
          <p className="text-[11px] leading-relaxed text-muted mt-3 py-1 font-sans">
            {desc}
          </p>
        </motion.div>
      </div>

      {/* BMP Verified badge with animated pulsing diagnostic telemetry node */}
      <motion.div 
        className="mt-8 pt-4 border-t border-muted/10 flex items-center justify-between"
        animate={{ borderColor: isHovered ? "rgba(120,120,120,0.3)" : "rgba(120,120,120,0.1)" }}
      >
        <span className="font-mono text-[9px] text-muted uppercase tracking-widest">
          {isHovered ? "BMP VERIFIED SYSTEM" : "BMP SYSTEM CERTIFIED"}
        </span>
        <AnimatePresence mode="wait">
          {isHovered ? (
            <motion.div
              key="verified"
              initial={{ opacity: 0, scale: 0.8, x: 5 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: -5 }}
              className="flex items-center gap-1.5 text-emerald-500 font-mono text-[8px] font-bold"
            >
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              VERIFIED
            </motion.div>
          ) : (
            <motion.div
              key="certified"
              initial={{ opacity: 0, scale: 0.8, x: 5 }}
              animate={{ opacity: 0.4, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: -5 }}
              className="font-mono text-[8px] text-muted-foreground"
            >
              STANDBY
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function BlueprintRevealOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-0 group-hover/project:opacity-100 transition-opacity duration-500 ease-out" id="blueprint-overlay">
      {/* 3D Perspective Grid Backdrop */}
      <div className="absolute inset-0 w-full h-full" style={{ perspective: '300px' }}>
        <motion.div 
          className="absolute inset-0 origin-top h-[150%] w-full text-neutral-400/[0.08] dark:text-neutral-500/[0.08]"
          style={{ 
            rotateX: '55deg', 
            translateY: '-15%',
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px',
          }}
          animate={{
            backgroundPositionY: ['0px', '24px']
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "linear"
          }}
        />
      </div>

      {/* Sweeping Blueprint Scanline */}
      <motion.div 
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-600 to-transparent opacity-25"
        animate={{
          top: ['-5%', '105%']
        }}
        transition={{
          repeat: Infinity,
          duration: 3.5,
          ease: "easeInOut"
        }}
      />

      {/* Blueprint Schematic Corner Markers & Framing */}
      <div className="absolute inset-4 border border-dashed border-neutral-400/[0.06] dark:border-neutral-500/[0.06]" />
      
      {/* Tiny Blueprint Stats / Blueprint Legend in Mono font */}
      <div className="absolute bottom-2 left-6 flex items-center gap-4 font-mono text-[8px] text-muted-foreground/30 select-none">
        <span>[ GRID_REF // PERSPECTIVE_3D ]</span>
        <span>SCALE: 1:1</span>
        <span>LOD: ULTRA</span>
      </div>
      <div className="absolute bottom-2 right-6 font-mono text-[8px] text-muted-foreground/30 select-none">
        <span>SYS_COORD_Z: OK</span>
      </div>
    </div>
  );
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Architectural deep-contrast default
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Reading progress scroll logic
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setShowScrollTop(latest > 0.05);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Interactive CI/CD simulator states
  const [pipelineState, setPipelineState] = useState<'idle' | 'testing' | 'building' | 'deploying' | 'completed'>('idle');
  const [pipelineLogs, setPipelineLogs] = useState<string[]>([]);
  const [demoCommits, setDemoCommits] = useState<number>(37);

  // Interactive Crop AI disease states
  const [selectedCrop, setSelectedCrop] = useState<'Tomato' | 'Potato' | 'Pepper'>('Tomato');
  const [cropCondition, setCropCondition] = useState<'Diseased' | 'Healthy'>('Diseased');
  const [isCropsInferring, setIsCropsInferring] = useState<boolean>(false);
  const [cropResult, setCropResult] = useState<any | null>(null);

  // Deep Learning Diabetic Retinopathy simulator states
  const [preprocessingState, setPreprocessingState] = useState<'raw' | 'clahe' | 'gradcam'>('raw');
  const [drSimulatorTab, setDrSimulatorTab] = useState<'preprocessing' | 'dataset' | 'training' | 'prediction'>('preprocessing');
  const [drSelectedDataset, setDrSelectedDataset] = useState<'APTOS' | 'DRIVE' | 'EyePACS' | 'Messidor'>('APTOS');
  const [drIsTraining, setDrIsTraining] = useState<boolean>(false);
  const [drEpochsRun, setDrEpochsRun] = useState<number>(0);
  const [drTrainingLogs, setDrTrainingLogs] = useState<string[]>([]);
  const [drSelectedSeverity, setDrSelectedSeverity] = useState<'normal' | 'mild' | 'moderate' | 'severe' | 'proliferative' | 'corrupt_intruder'>('moderate');
  const [drPredictedFolders, setDrPredictedFolders] = useState<{name: string, folder: string, time: string}[]>([
    { name: "scan_8821.jpg", folder: "mild", time: "2026-06-02 14:15:22" },
    { name: "scan_3441.jpg", folder: "normal", time: "2026-06-02 15:20:10" },
    { name: "scan_1094.jpg", folder: "severe", time: "2026-06-02 16:05:45" }
  ]);
  const [drIntruders, setDrIntruders] = useState<{id: string, reason: string, score: number, time: string}[]>([
    { id: "ERR_SCAN_4021.jpg", reason: "Severe Blurring / Scanner Aberration", score: 28.4, time: "2026-06-02 12:44:12" },
    { id: "ERR_SCAN_0019.jpg", reason: "Low Lux Contrast / No visible Macula", score: 14.5, time: "2026-06-02 13:50:04" }
  ]);
  const [drInferenceProcessing, setDrInferenceProcessing] = useState<boolean>(false);
  const [drInferenceResult, setDrInferenceResult] = useState<any | null>(null);

  const runDrTraining = () => {
    if (drIsTraining) return;
    setDrIsTraining(true);
    setDrEpochsRun(0);
    setDrTrainingLogs(["[TRAINING] Initializing DenseNet121 architecture (121 layers)...", "[INFO] Setting cross-entropy loss and Adam optimizer (lr=0.0001)..."]);
    
    let epoch = 0;
    const interval = setInterval(() => {
      epoch++;
      const loss = (0.75 - (epoch * 0.045)).toFixed(4);
      const acc = (74.2 + (epoch * 1.35)).toFixed(1);
      const sens = (71.5 + (epoch * 1.58)).toFixed(1);
      const spec = (77.0 + (epoch * 1.15)).toFixed(1);
      
      setDrTrainingLogs(prev => [
        ...prev,
        `[EPOCH ${epoch}/10] loss: ${loss} - acc: ${acc}% - val_sens: ${sens}% - val_spec: ${spec}%`
      ]);
      setDrEpochsRun(epoch);
      
      if (epoch >= 10) {
        clearInterval(interval);
        setDrIsTraining(false);
        setDrTrainingLogs(prev => [
          ...prev,
          "[TRAINING] Validation loop complete. Overfitting criteria minimized successfully.",
          "[SAVED] Exported calibrated weights to 'densenet121_dr_best.h5'."
        ]);
      }
    }, 400);
  };

  const runDrInference = () => {
    setDrInferenceProcessing(true);
    setDrInferenceResult(null);
    
    setTimeout(() => {
      setDrInferenceProcessing(false);
      const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
      
      if (drSelectedSeverity === 'corrupt_intruder') {
        const newIntruder = {
          id: `CORRUPT_CLIP_${Math.floor(1000 + Math.random() * 9000)}.jpg`,
          reason: "Artifact Saturation / Corrupt Camera Channel / Under-exposure",
          score: parseFloat((15.0 + Math.random() * 20.0).toFixed(1)),
          time: timestamp
        };
        setDrIntruders(prev => [newIntruder, ...prev]);
        setDrInferenceResult({
          status: 'intruder',
          severity: 'Anomaly Rejected',
          message: "Out-of-distribution unknown specimen registered in clinical Intruder Database.",
          confidence: newIntruder.score,
          savedFolder: "intruder_database/",
          fileName: newIntruder.id,
          treatment: "Scanner calibration failure. Image rejected. Let the system alert security monitoring & prompt clinician review."
        });
      } else {
        const newScan = {
          name: `scan_grade_${Math.floor(1000 + Math.random() * 9000)}.jpg`,
          folder: drSelectedSeverity,
          time: timestamp
        };
        setDrPredictedFolders(prev => [newScan, ...prev]);
        
        let confidence = (85 + Math.random() * 12.5).toFixed(1);
        let treatment = "";
        let labels = {
          normal: "Normal (Grade 0) - No diabetic retinopathy lesions detected.",
          mild: "Mild NPDR (Grade 1) - Only microaneurysms detected.",
          moderate: "Moderate NPDR (Grade 2) - Microaneurysms, hemorrhages, and hard exudates.",
          severe: "Severe NPDR (Grade 3) - Numerous hemorrhages in 4 quadrants.",
          proliferative: "Proliferative DR (Grade 4) - Neovascularization or vitreous hemorrhage."
        };
        
        if (drSelectedSeverity === 'normal') treatment = "Pristine retinal condition. Advise annual regular screening reviews.";
        else if (drSelectedSeverity === 'mild') treatment = "Advise glucose regulation assessment. Monitor microvascular dilation closely every 6 months.";
        else if (drSelectedSeverity === 'moderate') treatment = "Retinal capillaries lesions detected. Schedule active endocrinologist consultation and pan-retinal follow-ups.";
        else if (drSelectedSeverity === 'severe') treatment = "High danger of vision degradation. Refer to retinal specialist for urgent evaluation and scatter laser photocoagulation.";
        else if (drSelectedSeverity === 'proliferative') treatment = "Critical microvascular neovascularization. Urgent surgical surgical intervention (vitrectomy or anti-VEGF injection injections).";
        
        setDrInferenceResult({
          status: 'success',
          severity: drSelectedSeverity,
          message: labels[drSelectedSeverity as keyof typeof labels],
          confidence,
          savedFolder: `predictions/${drSelectedSeverity}/`,
          fileName: newScan.name,
          treatment
        });
      }
    }, 800);
  };

  // Meteorological Cyclone publication simulator states
  const [windSpeed, setWindSpeed] = useState<number>(85);
  const [pressure, setPressure] = useState<number>(982);
  const [temperature, setTemperature] = useState<number>(29);
  const [humidity, setHumidity] = useState<number>(85);

  useEffect(() => {
    const htmlElement = document.documentElement;
    if (isDarkMode) {
      htmlElement.classList.add('dark-mode');
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark-mode');
      htmlElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Track active navigation section based on view scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'publication', 'experience', 'philosophy', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // DevOps live pipeline run function
  const runPipelineDemo = () => {
    if (pipelineState !== 'idle') return;
    setPipelineState('testing');
    setPipelineLogs([
      "[SYSTEM] Code push detected on branch 'origin/main'. Running webhook agent...",
      "[LINT] Running automated code quality checks (ESLint, Prettier)...",
      "[LINT] 0 audit warnings found. Static code matches standard specifications."
    ]);
    
    setTimeout(() => {
      setPipelineState('building');
      setPipelineLogs(prev => [
        ...prev,
        "[TESTS] Executing 24 structural unit and integration checks...",
        "[TESTS] All diagnostic checks PASSED successfully (1.18s).",
        "[DOCKER] Triggering Docker client. Reading local 'Dockerfile' manifest...",
        "[DOCKER] Packaging asset layers into lightweight alpine image standard..."
      ]);
      
      setTimeout(() => {
        setPipelineState('deploying');
        setPipelineLogs(prev => [
          ...prev,
          "[DOCKER] Successfully pushed image 'brijith54/production-app:latest' to central Docker Hub.",
          "[REMOTE] Opening secure SSH transport layer tunnel with endpoint '40.117.185.12' on port 22...",
          "[REMOTE] Docker pull initiated inside Azure VM. Stopping legacy container agents...",
          "[REMOTE] Spinning up dynamic isolated node container clusters..."
        ]);
        
        setTimeout(() => {
          setPipelineState('completed');
          setPipelineLogs(prev => [
            ...prev,
            "[CONTAINER] Replaced active instances securely with rolling update strategy.",
            "[SERVER] Container health: ONLINE (Active/Green).",
            "[SYSTEM] Deployment completed successfully! PING response: 24ms."
          ]);
          setDemoCommits(prev => prev + 1);
        }, 1200);
      }, 1200);
    }, 1200);
  };

  const resetPipeline = () => {
    setPipelineState('idle');
    setPipelineLogs([]);
  };

  // Crop AI simulator function
  const runCropInference = () => {
    setIsCropsInferring(true);
    setCropResult(null);
    setTimeout(() => {
      setIsCropsInferring(false);
      if (selectedCrop === 'Tomato') {
        setCropResult({
          disease: cropCondition === 'Diseased' ? "Tomato Early Blight (Alternaria solani)" : "Healthy Tomato Leaf",
          probability: cropCondition === 'Diseased' ? 96.5 : 99.1,
          customCnnProb: cropCondition === 'Diseased' ? 87.3 : 90.5,
          treatment: cropCondition === 'Diseased' 
            ? "Apply copper-based fungicides. Prune lower infested foliage immediately and avoid overhead watering to stop spore dispersion." 
            : "No active symptomatic lesions detected. Maintain robust soil moisture regulation and daily crop surveillance."
        });
      } else if (selectedCrop === 'Potato') {
        setCropResult({
          disease: cropCondition === 'Diseased' ? "Potato Late Blight (Phytophthora infestans)" : "Healthy Potato Leaf",
          probability: cropCondition === 'Diseased' ? 95.8 : 98.6,
          customCnnProb: cropCondition === 'Diseased' ? 84.1 : 89.2,
          treatment: cropCondition === 'Diseased' 
            ? "High risk alert: Deployed spores cause rapid total loss. Spray chlorothalonil, and meticulously isolate infected tubers." 
            : "Symptom-free sample. Track local atmospheric humidity levels carefully as preventive measures."
        });
      } else {
        setCropResult({
          disease: cropCondition === 'Diseased' ? "Pepper Bacterial Spot (Xanthomonas campestris)" : "Healthy Bell Pepper Leaf",
          probability: cropCondition === 'Diseased' ? 97.2 : 99.4,
          customCnnProb: cropCondition === 'Diseased' ? 86.9 : 91.1,
          treatment: cropCondition === 'Diseased' 
            ? "Spray streptomycin or copper-sulfate formulations. Rotate with non-solanaceous hosts during the next planting cycle." 
            : "Leaf cuticle and structure is pristine. Monitor for aphid vectors to ensure sustained optimal growth."
        });
      }
    }, 850);
  };

  // Cyclone meteorological prediction rules (Springer co-authored physics formula)
  const calculateCycloneRisk = () => {
    // GB probability calculation based on storm drivers bounds
    let gbProb = 0;
    // Wind factor is heavily weighted (30 km/h is low, 160 is extreme)
    const windFactor = Math.min(100, Math.max(0, (windSpeed - 30) / 130)) * 100;
    // Pressure drops trigger storms (1013 hPa is fair, 920 is absolute severe)
    const pressureFactor = Math.min(100, Math.max(0, (1013 - pressure) / 93)) * 100;
    const humidityFactor = Math.max(0, (humidity - 40) / 60) * 100;
    const tempFactor = temperature >= 26 ? Math.min(100, (temperature - 26) / 12 * 100) : 0;

    gbProb = (windFactor * 0.45) + (pressureFactor * 0.35) + (humidityFactor * 0.1) + (tempFactor * 0.1);
    
    // Add non-linear storm triggers representing Gradient Boosting splits
    if (pressure < 950) gbProb += 15;
    if (windSpeed > 110) gbProb += 10;
    gbProb = Math.min(99.6, Math.max(0.4, gbProb));

    // Logistic regression sigmoid formula
    const logOdds = -5.0 + (0.045 * windSpeed) + (0.052 * (1013 - pressure)) + (0.02 * humidity) + (0.06 * (temperature - 22));
    const lrProb = (1 / (1 + Math.exp(-logOdds))) * 100;

    let severity: 'LOW' | 'WARNING' | 'HIGH' | 'EXTREME' = 'LOW';
    if (gbProb > 75) severity = 'EXTREME';
    else if (gbProb > 45) severity = 'HIGH';
    else if (gbProb > 20) severity = 'WARNING';

    return {
      gbProbability: parseFloat(gbProb.toFixed(1)),
      lrProbability: parseFloat(Math.min(99.1, Math.max(0.6, lrProb)).toFixed(1)),
      severity,
      strongestPredictor: windFactor > pressureFactor ? "Wind Velocity Gradients" : "Atmospheric Expansion Drops"
    };
  };

  const riskResult = calculateCycloneRisk();

  const handleResumePreview = () => {
    alert(
      "BRIJITH MANIKANDAN P — Professional Specifications:\n\n" +
      "• Major: B.E. Computer Science & Engineering (Rajalakshmi Engineering College) - CGPA: 7.86 / 10\n" +
      "• Research: Published under Springer Nature (IEMSC-25) in cyclone forecasting models.\n" +
      "• DevOps: Proficient in automated Jenkins, containerized Docker systems, and Azure VM deployments.\n" +
      "• Deep Learning: Computer Vision diagnostic classification (MobileNetV2, DenseNet121 and Grad-CAM layers).\n" +
      "• Full Stack: React, Node.js, Express.js, Flask APIs, and Flutter mobile architectures.\n\n" +
      "Connect at: brijith54@gmail.com | +91 638-193-1228"
    );
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${
      isDarkMode ? 'bg-[#000000] text-[#F5F5F5]' : 'bg-[#F5F5F5] text-[#1A1A1A]'
    }`}>
      
      {/* Subtle Custom Architectural Cursor */}
      <CustomCursor />
      
      {/* Floating Diamond Scroll-to-Top Indicator */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-50 flex items-center justify-center cursor-none group"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title="Scroll to Top"
            id="scroll-to-top-button"
          >
            <div className="relative w-14 h-14 flex items-center justify-center">
              {/* Inner solid-ish diamond background with rotation */}
              <div className={`absolute inset-[6px] rotate-45 transition-colors duration-300 border ${
                isDarkMode 
                  ? 'bg-[#000000]/90 border-neutral-800 group-hover:bg-neutral-900 group-hover:border-neutral-700' 
                  : 'bg-[#FCFCFC]/90 border-neutral-200 group-hover:bg-white group-hover:border-neutral-300'
              }`} />

              {/* SVG Overlay to draw the dynamic progress path */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 60 60">
                {/* Background Diamond Track */}
                <path
                  d="M 30 6 L 54 30 L 30 54 L 6 30 Z"
                  fill="none"
                  stroke={isDarkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}
                  strokeWidth="2"
                />
                {/* Dynamic Progress Path */}
                <motion.path
                  d="M 30 6 L 54 30 L 30 54 L 6 30 Z"
                  fill="none"
                  stroke={isDarkMode ? "#F5F5F5" : "#1A1A1A"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ pathLength: scaleY }}
                />
              </svg>

              {/* Upward Arrow Icon inside, maintained upright */}
              <motion.div 
                className={`z-10 transition-colors duration-300 ${
                  isDarkMode ? 'text-[#F5F5F5] group-hover:text-white' : 'text-[#1A1A1A] group-hover:text-black'
                }`}
                animate={{
                  y: [0, -3, 0]
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 1.2,
                  ease: "easeInOut"
                }}
              >
                <ArrowUp className="w-5 h-5 stroke-[2.5]" />
              </motion.div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
      
      {/* Structural Minimalist Grid lines (Brutalist Architectural Overlay) */}
      <div className="fixed inset-0 pointer-events-none z-40 opacity-[0.03] dark:opacity-[0.07] flex justify-between px-6 md:px-16" id="blueprint-grid">
        <div className="w-px h-full bg-[#1A1A1A] dark:bg-sky-500/80" />
        <div className="w-px h-full bg-[#1A1A1A] dark:bg-sky-500/80 hidden md:block" />
        <div className="w-px h-full bg-[#1A1A1A] dark:bg-sky-500/80 hidden md:block" />
        <div className="w-px h-full bg-[#1A1A1A] dark:bg-sky-500/80" />
      </div>

      {/* Header Bar */}
      <header className={`fixed top-0 left-0 w-full z-45 border-b transition-all duration-300 ${
        isDarkMode ? 'border-neutral-900 bg-[#000000]/80' : 'border-muted/30 bg-[#F5F5F5]/80'
      } backdrop-blur-md`}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 h-20 flex items-center justify-between" id="navigation-bar">
          
          {/* Brand Logo initials */}
          <a href="#hero" className="flex items-center gap-2 group cursor-pointer" id="logo-link">
            <span className="font-display text-xl font-black tracking-widest text-[#000] dark:text-[#fff] border border-[#000] dark:border-[#fff] px-2 py-0.5 transition-all group-hover:bg-[#1a1a1a] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black">
              {HERO_INFO.brandInitials}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted hidden sm:inline-block">
              // YOUNG ENGINEER
            </span>
          </a>

          {/* Nav links */}
          <nav className="hidden lg:flex items-center gap-8 font-mono text-xs uppercase" id="desk-nav">
            {['about', 'skills', 'projects', 'publication', 'experience', 'philosophy', 'contact'].map((sect) => (
              <a
                key={sect}
                href={`#${sect}`}
                className={`transition-colors py-1 relative no-underline cursor-pointer ${
                  activeSection === sect 
                    ? 'text-black dark:text-white font-medium' 
                    : 'text-muted hover:text-black dark:hover:text-white'
                }`}
                id={`nav-${sect}`}
              >
                {sect}
                {activeSection === sect && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 w-full h-[1.5px] bg-black dark:bg-[#F5F5F5]"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Theme & Actions controller */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 border cursor-pointer transition-all ${
                isDarkMode 
                  ? 'border-neutral-800 hover:border-[#F5F5F5] text-white' 
                  : 'border-muted/30 hover:border-black text-black'
              }`}
              title="Toggle Architectural Viewport"
              id="theme-toggle"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            
            <a
              onClick={handleResumePreview}
              className={`hidden sm:inline-block px-4 py-2 text-xs font-mono tracking-widest border transition-all uppercase cursor-pointer ${
                isDarkMode
                  ? 'border-[#F5F5F5] bg-[#F5F5F5] text-black hover:bg-black hover:text-[#F5F5F5]'
                  : 'border-black bg-black text-[#F5F5F5] hover:bg-transparent hover:text-black'
              }`}
              id="resume-btn"
            >
              RESUME.spec
            </a>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section 
        id="hero" 
        className="min-h-screen flex items-center justify-center pt-24 px-6 md:px-16 relative overflow-hidden"
      >
        <ParallaxBackgroundText text="ENGINEER" speed={0.06} offsetStyles="right-12 bottom-24" />
        <div className="w-full max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
          
          {/* Main Statement Left-aligned */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8" id="hero-statement-column">
            
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                [ CHENNAI, INDIA ]
              </span>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] flex flex-col">
                <span className="text-stroke dark:text-[#000]">{HERO_INFO.firstName}</span>
                <span className="text-black dark:text-white uppercase">{HERO_INFO.lastName}</span>
              </h1>
            </div>

            {/* Brutalist subheadings links */}
            <div className="py-2 border-y border-muted/20 flex flex-wrap gap-x-8 gap-y-2 text-xs font-mono tracking-widest text-muted">
              {HERO_INFO.substatements.map((sub, idx) => (
                <span key={idx} className="flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 bg-black dark:bg-[#F5F5F5]" />
                  {sub}
                </span>
              ))}
            </div>

            {/* Subtext tagline */}
            <p className="font-display text-lg sm:text-2xl font-light text-muted dark:text-[#B5B5B5] leading-relaxed max-w-xl">
              {HERO_INFO.tagline}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a 
                href="#projects" 
                className={`px-8 py-4 font-mono text-xs uppercase tracking-widest text-center border transition-all ${
                  isDarkMode 
                    ? 'border-[#F5F5F5] bg-[#F5F5F5] text-black hover:bg-transparent hover:text-[#F5F5F5]' 
                    : 'border-black bg-black text-[#F5F5F5] hover:bg-transparent hover:text-black'
                }`}
                id="hero-view-work-btn"
              >
                VIEW PROJECTS & PORTFOLIO
              </a>
              <button 
                onClick={handleResumePreview}
                className={`px-8 py-4 font-mono text-xs uppercase tracking-widest text-center border transition-all cursor-pointer ${
                  isDarkMode 
                    ? 'border-[#333] hover:border-white text-white' 
                    : 'border-muted hover:border-black text-black'
                }`}
                id="hero-resume-btn"
              >
                PRINT SPECIFICATION
              </button>
            </div>

          </div>

          {/* Monumental 3D Cube Canvas Right Column */}
          <div className="lg:col-span-5 flex justify-center items-center relative border border-dashed border-muted/15 p-4" id="hero-cube-column">
            {/* Absolute coordinates panel to represent architectural blueprint details */}
            <div className="absolute top-4 right-4 font-mono text-[9px] text-muted space-y-1 text-right select-none opacity-50">
              <div>TARGET: BE CS</div>
              <div>BATCH: 2027</div>
              <div>CGPA: 7.86</div>
            </div>
            
            <div className="w-full max-w-[420px] bg-neutral-900/5 dark:bg-neutral-100/5 aspect-square border border-muted/20 flex flex-col items-center justify-center font-sans">
              <MonoCube isDarkMode={isDarkMode} />
            </div>
          </div>

        </div>
      </section>

      <SectionDivider label="SYS-BLOCK: 01 // BIOGRAPHY" />

      {/* About Section */}
      <section 
        id="about" 
        className="py-40 px-6 md:px-16 relative overflow-hidden"
      >
        <ParallaxBackgroundText text="01 // BIO" speed={0.12} offsetStyles="left-10 bottom-10" />
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 z-10 relative" id="about-structural-grid">
          
          <ViewportStaggerContainer className="lg:col-span-4" id="about-sidebar">
            <ViewportStaggerItem>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                [ 01 // ABOUT ]
              </span>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <h2 className="font-display text-4xl font-bold tracking-tight mt-4 uppercase">STATEMENT OF OBJECTIVE</h2>
            </ViewportStaggerItem>
            
            <ViewportStaggerItem>
              <div className="mt-8 space-y-4 text-xs font-mono text-muted">
                <p className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-muted" />
                  {ABOUT_INFO.location}
                </p>
                <p className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-muted" />
                  {ABOUT_INFO.education.degree}
                </p>
                <p className="flex items-center gap-2 pl-3 italic text-[11px] leading-relaxed text-muted-foreground">
                  {ABOUT_INFO.education.institution}
                </p>
                <p className="flex items-center gap-2 pt-2">
                  <span className="w-1.5 h-1.5 bg-muted" />
                  {ABOUT_INFO.education.schoolDegree}
                </p>
                <p className="flex items-center gap-2 pl-3 italic text-[11px] leading-relaxed text-muted-foreground">
                  {ABOUT_INFO.education.schoolInstitution}
                </p>
              </div>
            </ViewportStaggerItem>
          </ViewportStaggerContainer>

          <div className="lg:col-span-8 flex flex-col justify-between" id="about-narrative">
            <h3 className="font-display text-xl sm:text-3xl font-light leading-relaxed opacity-95 text-balance">
              {ABOUT_INFO.statement}
            </h3>

            {/* Custom structured system summary statistics in bento cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12" id="about-stats-bento">
              <div className={`p-6 border ${isDarkMode ? 'border-[#222]' : 'border-muted/30'} flex flex-col justify-between`}>
                <span className="font-mono text-xs text-muted uppercase">SYSTEM DEPLOYMENT TARGET</span>
                <span className="font-display text-lg font-semibold mt-4">Scalable Mobile, Cloud & Deep Learning Pipeline</span>
              </div>
              <div className={`p-6 border ${isDarkMode ? 'border-[#222]' : 'border-muted/30'} flex flex-col justify-between`}>
                <span className="font-mono text-xs text-muted uppercase">CORE RESEARCH FOCUS</span>
                <span className="font-display text-lg font-semibold mt-4">Computer Vision & Storm Meteorological Classification</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <SectionDivider label="SYS-BLOCK: 02 // STACK ANALYSIS" />

      {/* Skills Section */}
      <section 
        id="skills" 
        className="py-40 px-6 md:px-16 relative overflow-hidden"
      >
        <ParallaxBackgroundText text="02 // STACK" speed={0.15} offsetStyles="right-10 bottom-20" />
        <div className="w-full max-w-[1440px] mx-auto space-y-16 z-10 relative" id="skills-structural-section">
          
          <ViewportStaggerContainer id="skills-header" className="max-w-xl">
            <ViewportStaggerItem>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                [ 02 // TECHNICAL STACK ]
              </span>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <h2 className="font-display text-4xl font-bold tracking-tight mt-4 uppercase">TECHNICAL SKILLS</h2>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <p className="text-sm font-light text-muted mt-2">
                Verified operational proficiency across programming languages, automation server nodes, and diagnostic neural model pipelines.
              </p>
            </ViewportStaggerItem>
          </ViewportStaggerContainer>

          {/* Elegant bento skill cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#B0B0B0]/30 dark:bg-[#222]" id="skills-grid">
            {SKILLS_DATA.map((cat, idx) => (
              <SkillCard 
                key={idx} 
                cat={cat} 
                idx={idx} 
                isDarkMode={isDarkMode} 
              />
            ))}
          </div>

        </div>
      </section>

      <SectionDivider label="SYS-BLOCK: 03 // SYSTEM PRODUCTS" />

      {/* Projects Section */}
      <section 
        id="projects" 
        className="py-40 px-6 md:px-16 relative overflow-hidden"
      >
        <ParallaxBackgroundText text="03 // WORK" speed={0.08} offsetStyles="left-20 top-20" />
        <div className="w-full max-w-[1440px] mx-auto space-y-36 z-10 relative" id="projects-structural-section">
          
          <ViewportStaggerContainer id="projects-header">
            <ViewportStaggerItem>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                [ 03 // ENGINEERING PORTFOLIO ]
              </span>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <h2 className="font-display text-4xl font-bold tracking-tight mt-4 uppercase">FEATURED SYSTEM PRODUCTS</h2>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <p className="text-sm font-light text-muted mt-2 max-w-xl">
                Production-ready platforms built around architectural DevOps, neural computer vision, and detailed deployment constraints.
              </p>
            </ViewportStaggerItem>
          </ViewportStaggerContainer>

          {/* Deep Case Studies Grid */}
          <div className="space-y-44">
            
            {/* Project 1: CI/CD Pipeline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-none" id="project-cicd-row">
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-muted">[ DEVOPS SYSTEMS PRACTITIONER ]</span>
                </div>
                <h3 className="font-display text-4xl sm:text-5xl font-black tracking-tighter uppercase leading-none">Automated CI/CD Pipeline</h3>
                <h4 className="font-display text-lg font-medium italic text-muted">Jenkins, Docker & Azure VM Release Stream</h4>
                
                <p className="text-sm font-light leading-relaxed">
                  Engineered an end-to-end cloud CI/CD release structure taking raw source code from commits to containerized packages dynamically pushed to Docker Hub and self-deployed to remote secure Azure virtual machinery.
                </p>

                {/* Structured tag list */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Jenkins", "Docker", "Azure VM", "GitHub", "Ubuntu"].map(t => (
                    <span key={t} className={`font-mono text-[10px] uppercase px-3 py-1 border ${
                      isDarkMode ? 'border-[#333] text-muted' : 'border-muted/30 text-black'
                    }`}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setSelectedProject(PROJECTS_DATA[0])}
                    className={`px-6 py-3 font-mono text-xs uppercase tracking-widest text-center cursor-pointer border flex items-center justify-center gap-2 transition-all ${
                      isDarkMode 
                        ? 'border-[#F5F5F5] bg-[#F5F5F5] text-black hover:bg-transparent hover:text-white' 
                        : 'border-black bg-black text-[#F5F5F5] hover:bg-transparent hover:text-black'
                    }`}
                    id="cicd-modal-trigger"
                  >
                    DEPLOYMENT WORKFLOW <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={pipelineState === 'idle' ? runPipelineDemo : resetPipeline}
                    className={`px-6 py-3 font-mono text-xs uppercase tracking-widest text-center cursor-pointer border flex items-center justify-center gap-2 transition-all ${
                      isDarkMode ? 'border-neutral-800 hover:border-[#eee]' : 'border-muted hover:border-black'
                    }`}
                    id="cicd-sim-trigger"
                  >
                    {pipelineState === 'idle' ? (
                      <>
                        <Play className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500 animate-pulse" /> RUN RELEASE BUILD
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 text-sky-500 animate-spin" /> RESET SIMULATOR
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Dynamic Interactive Jenkins Console Simulator */}
              <div className="lg:col-span-7 border border-muted/20 p-6 relative bg-black/5 dark:bg-white/[0.02] overflow-hidden group/project transition-all duration-300 hover:border-neutral-400 dark:hover:border-neutral-700 hover:shadow-[0_24px_48px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)]" id="cicd-simulator-box">
                <BlueprintRevealOverlay />
                <div className="absolute top-4 right-4 font-mono text-[9px] uppercase tracking-widest text-muted z-10">
                  [ Azure Staging Server ]
                </div>
                <h4 className="font-mono text-xs uppercase font-bold mb-6 text-muted flex items-center gap-2 relative z-10">
                  <Terminal className="w-3.5 h-3.5" /> JENKINS-MASTER // AUTOMATION TERMINAL
                </h4>

                <div className="space-y-4 relative z-10">
                  {/* Status Indicator Bar */}
                  <div className={`p-4 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-white'} flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-mono`}>
                    <div className="flex items-center gap-2">
                      <span className="text-muted">STAGE_RUNNER:</span>
                      <span className={`px-2 py-0.5 font-bold uppercase tracking-wider text-[10px] ${
                        pipelineState === 'completed' ? 'bg-emerald-500/15 text-emerald-500' :
                        pipelineState === 'idle' ? 'bg-neutral-500/15 text-neutral-400' :
                        'bg-amber-500/15 text-amber-500 animate-pulse'
                      }`}>
                        {pipelineState}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>TOTAL_BUILDS: <b>{demoCommits}</b></span>
                      <span className="text-muted">|</span>
                      <span>PING: <span className={pipelineState === 'completed' ? 'text-emerald-500 font-bold' : 'text-neutral-400'}>
                        {pipelineState === 'completed' ? '24ms' : '---'}
                      </span></span>
                    </div>
                  </div>

                  {/* Terminal Log Console Frame */}
                  <div className="h-[210px] rounded-none border border-neutral-800 bg-[#0c0c0c] p-4 overflow-y-auto font-mono text-[11px] leading-relaxed select-text flex flex-col justify-between">
                    <div className="space-y-2 text-emerald-500">
                      {pipelineLogs.length === 0 && (
                        <div className="text-neutral-500 italic flex items-center justify-center h-28">
                          No active job in heap. Press 'RUN RELEASE BUILD' to simulate Azure packaging pipeline.
                        </div>
                      )}
                      {pipelineLogs.map((log, index) => (
                        <div key={index} className="flex gap-2">
                          <span className="text-neutral-600 shrink-0">~</span>
                          <span>{log}</span>
                        </div>
                      ))}
                    </div>

                    {pipelineState !== 'idle' && pipelineState !== 'completed' && (
                      <div className="text-amber-500 flex items-center gap-2 animate-pulse mt-2">
                        <RefreshCw className="w-3 h-3 animate-spin text-amber-500" />
                        <span>Compiling architecture layers in sandboxed thread. Please stand by...</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* Project 2: Crop Disease AI */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="project-crops-row">
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-muted">[ CROP CLASSIFICATION & TELEMETRY ]</span>
                </div>
                <h3 className="font-display text-4xl sm:text-5xl font-black tracking-tighter uppercase leading-none">Crop Disease AI</h3>
                <h4 className="font-display text-lg font-medium italic text-muted">MobileNetV2 Diagnostic Web API Platform</h4>
                
                <p className="text-sm font-light leading-relaxed">
                  Specially built to process agricultural plant leaf uploads across 15 distinct symptom groups (Tomato, Potato, Pepper) achieving an impressive 96.5% accuracy rate using pre-trained convolutional feature weights.
                </p>

                {/* Accuracy card summary metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-4 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-neutral-200/40'}`}>
                    <div className="font-mono text-[10px] text-muted">MOBILENETV2</div>
                    <div className="font-display text-xl font-bold text-emerald-500">96.5% Accuracy</div>
                  </div>
                  <div className={`p-4 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-neutral-200/40'}`}>
                    <div className="font-mono text-[10px] text-muted">BASELINE CNN</div>
                    <div className="font-display text-xl font-bold text-sky-500">87.0% Accuracy</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {["TensorFlow", "Keras", "Flask REST", "MobileNetV2"].map(t => (
                    <span key={t} className={`font-mono text-[10px] uppercase px-3 py-1 border ${
                      isDarkMode ? 'border-[#333] text-muted' : 'border-muted/30 text-black'
                    }`}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setSelectedProject(PROJECTS_DATA[1])}
                    className={`px-6 py-3 font-mono text-xs uppercase tracking-widest text-center cursor-pointer border flex items-center justify-center gap-2 transition-all ${
                      isDarkMode 
                        ? 'border-[#F5F5F5] bg-[#F5F5F5] text-black hover:bg-transparent hover:text-white' 
                        : 'border-black bg-black text-[#F5F5F5] hover:bg-transparent hover:text-black'
                    }`}
                    id="crops-modal-trigger"
                  >
                    CNN FLOW SCHEMATIC <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Dynamic Interactive Crop Leaf Inference Simulator */}
              <div className="lg:col-span-7 border border-muted/20 p-6 relative bg-black/5 dark:bg-white/[0.02] overflow-hidden group/project transition-all duration-300 hover:border-neutral-400 dark:hover:border-neutral-700 hover:shadow-[0_24px_48px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)]" id="crops-simulator-box">
                <BlueprintRevealOverlay />
                <div className="absolute top-4 right-4 font-mono text-[9px] uppercase tracking-widest text-muted z-10">
                  [ CNN Inference Node ]
                </div>
                <h4 className="font-mono text-xs uppercase font-bold mb-6 text-muted flex items-center gap-2 relative z-10">
                  <Activity className="w-3.5 h-3.5" /> FARMER DIAGNOSIS DASHBOARD
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start relative z-10">
                  
                  {/* Left panel: selection of crop */}
                  <div className="md:col-span-5 space-y-4 font-mono text-xs text-muted">
                    <div className="flex flex-col gap-1.5">
                      <span>CROP CLASSIFICATION</span>
                      <div className="flex gap-2">
                        {['Tomato', 'Potato', 'Pepper'].map((crop) => (
                          <button
                            key={crop}
                            onClick={() => setSelectedCrop(crop as any)}
                            className={`flex-1 py-2 text-center border text-[11px] font-semibold cursor-pointer transition-all ${
                              selectedCrop === crop
                                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                                : 'bg-transparent border-muted/20'
                            }`}
                          >
                            {crop}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span>LEAF HEALTH SETTING</span>
                      <div className="flex gap-2">
                        {['Diseased', 'Healthy'].map((cond) => (
                          <button
                            key={cond}
                            onClick={() => setCropCondition(cond as any)}
                            className={`flex-1 py-2 text-center border text-[11px] font-semibold cursor-pointer transition-all ${
                              cropCondition === cond
                                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                                : 'bg-transparent border-muted/20'
                            }`}
                          >
                            {cond}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={runCropInference}
                      className={`w-full py-3 mt-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 transition-all cursor-pointer`}
                      id="run-inference-crop-btn"
                    >
                      <Scan className={`w-4 h-4 ${isCropsInferring ? 'animate-spin' : ''}`} /> Run Diagnostic AI
                    </button>
                  </div>

                  {/* Right panel: results render */}
                  <div className="md:col-span-7 flex flex-col justify-center min-h-[190px]">
                    <AnimatePresence mode="wait">
                      {isCropsInferring ? (
                        <motion.div
                          key="loader"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex flex-col items-center justify-center p-8 border border-dashed border-muted/20 text-center space-y-3"
                        >
                          <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
                          <span className="font-mono text-xs text-muted">MOBILENETV2 EXTRACTING HIGHER CAP CONTRACTS (38ms CPU)</span>
                        </motion.div>
                      ) : cropResult ? (
                        <motion.div
                          key="result"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-5 border text-xs leading-relaxed font-mono ${
                            cropCondition === 'Diseased' ? 'border-red-950/40 bg-red-950/[0.04]' : 'border-emerald-950/40 bg-emerald-950/[0.04]'
                          }`}
                        >
                          <h5 className="font-bold text-sm text-black dark:text-white mb-2 uppercase flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${cropCondition === 'Diseased' ? 'bg-red-500' : 'bg-green-500'}`} />
                            {cropResult.disease}
                          </h5>
                          
                          <div className="space-y-2 mt-4 text-[11px] leading-relaxed">
                            <div className="flex justify-between border-b border-muted/10 pb-1">
                              <span className="text-muted">MOBILENETV2 CONFIDENCE:</span>
                              <span className="font-bold text-emerald-500">{cropResult.probability}%</span>
                            </div>
                            <div className="flex justify-between border-b border-muted/10 pb-1">
                              <span className="text-muted">BASELINE CNN ACCURACY:</span>
                              <span className="font-bold text-sky-500">{cropResult.customCnnProb}%</span>
                            </div>
                            <div className="pt-2 text-muted leading-relaxed">
                              <span className="text-black dark:text-white font-bold block mb-1">REMEDIAL METRICS:</span>
                              {cropResult.treatment}
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <div className="p-8 border border-dashed border-muted/20 rounded-none text-center font-mono text-[11px] text-muted flex items-center justify-center">
                          Adjust settings and press "Run Diagnostic AI" to query classification layers.
                        </div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>
              </div>

            </div>

            {/* Project 3: Diabetic Retinopathy */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="project-dr-row">
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-muted">[ COMPUTER VISION MEDICAL AI ]</span>
                </div>
                <h3 className="font-display text-4xl sm:text-5xl font-black tracking-tighter uppercase leading-[0.9]">DIABETIC RETINOPATHY</h3>
                <h4 className="font-display text-lg font-medium italic text-muted">DenseNet121 Multi-Label Diagnostic Model</h4>
                
                <p className="text-sm font-light leading-relaxed">
                  A high-end clinical classification system isolating retinal capillary blood vessels. Optimizes deep transfer-learning parameters to grade macular anomalies with top-tier expert graders parity.
                </p>

                {/* Metrics boxes */}
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-4 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-neutral-200/40'}`}>
                    <div className="font-mono text-[10px] text-muted">VALIDATION ACCURACY</div>
                    <div className="font-display text-xl font-bold text-emerald-500">87.8%</div>
                  </div>
                  <div className={`p-4 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-neutral-200/40'}`}>
                    <div className="font-mono text-[10px] text-muted">QUADRATIC KAPPA</div>
                    <div className="font-display text-xl font-bold text-sky-500">0.9214</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {["TensorFlow", "Keras", "DenseNet121", "Grad-CAM"].map(t => (
                    <span key={t} className={`font-mono text-[10px] uppercase px-3 py-1 border ${
                      isDarkMode ? 'border-[#333] text-muted' : 'border-muted/30 text-black'
                    }`}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setSelectedProject(PROJECTS_DATA[2])}
                    className={`px-6 py-3 font-mono text-xs uppercase tracking-widest text-center cursor-pointer border flex items-center justify-center gap-2 transition-all ${
                      isDarkMode 
                        ? 'border-[#F5F5F5] bg-[#F5F5F5] text-black hover:bg-transparent hover:text-white' 
                        : 'border-black bg-black text-[#F5F5F5] hover:bg-transparent hover:text-black'
                    }`}
                    id="dr-modal-trigger"
                  >
                    SYSTEM BREAKDOWN <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Retinal Fundus Pre-processing Graphic simulator */}
              <div className="lg:col-span-7 border border-muted/20 p-6 relative bg-black/5 dark:bg-white/[0.02] overflow-hidden group/project transition-all duration-300 hover:border-neutral-400 dark:hover:border-neutral-700 hover:shadow-[0_24px_48px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_24px_48px_rgba(0,0,0,0.4)]" id="dr-simulator-box">
                <BlueprintRevealOverlay />
                <div className="relative z-10 w-full h-full flex flex-col">
                  <div className="absolute top-0 right-0 font-mono text-[9px] uppercase tracking-widest text-muted">
                    [ CLINICAL CONSOLE V1.02 ]
                  </div>
                  <h4 className="font-mono text-xs uppercase font-bold mb-4 text-muted flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-rose-500" /> MULTI-LABEL CLINICAL TRAINING & DIAGNOSIS CONSOLE
                  </h4>

                {/* Sub Tab Navigation */}
                <div className="flex flex-wrap gap-1 border-b border-muted/15 pb-3 mb-6">
                  {[
                    { id: 'preprocessing', label: '1 // PREPROCESSING' },
                    { id: 'dataset', label: '2 // MEDICAL REPOS' },
                    { id: 'training', label: '3 // MODEL TRAINING' },
                    { id: 'prediction', label: '4 // INFERENCE & INTRUDERS' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setDrSimulatorTab(tab.id as any)}
                      className={`px-3 py-1.5 text-[10px] font-mono border transition-all cursor-pointer ${
                        drSimulatorTab === tab.id
                          ? 'border-black dark:border-[#F5F5F5] bg-black text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-black font-semibold'
                          : 'border-transparent text-muted hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Content based on selected tab */}
                {drSimulatorTab === 'preprocessing' && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Left Column: Visual frame of eye fundus */}
                    <div className="md:col-span-7 flex flex-col items-center">
                      <div className={`relative w-48 h-48 border overflow-hidden rounded-full ${
                        isDarkMode ? 'border-neutral-800 bg-neutral-950' : 'border-muted bg-[#eaeaea]'
                      } flex items-center justify-center`}>
                        
                        <div className="absolute inset-2 rounded-full bg-radial-gradient from-orange-400 via-rose-700 to-amber-950 opacity-40" />

                        {/* Bilateral capillary paths drawn via dynamic CSS masks */}
                        <svg className="absolute inset-0 w-full h-full stroke-current opacity-85" viewBox="0 0 100 100">
                          <path 
                            d="M 50 15 Q 45 40 50 50 Q 55 60 48 85 M 50 50 Q 75 42 85 55 M 50 55 Q 22 52 12 40" 
                            stroke={preprocessingState === 'raw' ? 'rgba(127, 29, 29, 0.45)' : 'rgba(239, 68, 68, 0.85)'}
                            strokeWidth={preprocessingState === 'raw' ? "0.8" : "1.8"}
                            fill="none" 
                          />
                          <path 
                            d="M 45 35 Q 30 18 15 22 M 52 65 Q 68 85 82 80" 
                            stroke={preprocessingState === 'raw' ? 'rgba(127, 29, 29, 0.3)' : 'rgba(239, 68, 68, 0.7)'}
                            strokeWidth="0.8"
                            fill="none" 
                          />
                          
                          {/* Grad-CAM overlays */}
                          {preprocessingState === 'gradcam' && (
                            <>
                              <circle cx="50" cy="50" r="14" className="stroke-none fill-amber-500/35 animate-pulse" />
                              <circle cx="50" cy="50" r="6" className="stroke-none fill-red-600/50" />
                              <circle cx="75" cy="45" r="8" className="stroke-none fill-amber-500/25" />
                            </>
                          )}
                        </svg>

                        {/* Optical disk indicator */}
                        <div className={`absolute w-12 h-12 rounded-full border border-orange-500/60 flex items-center justify-center ${
                          preprocessingState === 'gradcam' ? 'bg-orange-500/20' : 'bg-transparent'
                        }`} style={{ top: '35%', left: '15%' }}>
                          <span className="font-mono text-[7px] text-orange-500 opacity-60">MACULA</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Controller selectors */}
                    <div className="md:col-span-5 flex flex-col gap-2.5">
                      <span className="font-mono text-[10px] text-muted uppercase tracking-wider">PREPROCESSING STAGE</span>
                      
                      {[
                        { id: 'raw', label: '1 // Raw Eye Photograph', desc: 'Screener capillary fundus image.' },
                        { id: 'clahe', label: '2 // Bilateral Contrast', desc: 'Isolates cap capillaries via OpenCV CLAHE.' },
                        { id: 'gradcam', label: '3 // Grad-CAM Heatmap', desc: 'Neural attention indicators localized.' }
                      ].map((stage) => (
                        <button
                          key={stage.id}
                          onClick={() => setPreprocessingState(stage.id as any)}
                          className={`p-3 text-left border cursor-pointer transition-all flex flex-col group ${
                            preprocessingState === stage.id
                              ? 'border-black dark:border-[#F5F5F5] bg-black text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-black font-semibold'
                              : 'border-muted/20 hover:border-muted/75 bg-transparent text-muted'
                          }`}
                          id={`btn-dr-${stage.id}`}
                        >
                          <span className="font-mono text-[11px] uppercase">{stage.label}</span>
                          <span className="font-sans text-[10px] mt-0.5 opacity-80 font-light group-hover:pl-0.5 transition-all">
                            {stage.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {drSimulatorTab === 'dataset' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-muted uppercase text-[10px]">Select Labeled Medical Dataset Repository</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'APTOS', name: 'APTOS 2019', size: '3,662 scans' },
                          { id: 'DRIVE', name: 'DRIVE DB', size: '1,200 scans' },
                          { id: 'EyePACS', name: 'EyePACS', size: '10,000 scans' },
                          { id: 'Messidor', name: 'Messidor', size: '1,215 scans' }
                        ].map((repo) => (
                          <button
                            key={repo.id}
                            onClick={() => setDrSelectedDataset(repo.id as any)}
                            className={`p-2.5 border text-left cursor-pointer transition-all flex flex-col justify-between ${
                              drSelectedDataset === repo.id
                                ? 'bg-black text-white dark:bg-[#F5F5F5] dark:text-black border-black dark:border-[#F5F5F5]'
                                : 'bg-transparent border-muted/20 hover:border-muted/50 text-muted'
                            }`}
                          >
                            <span className="font-bold text-[11px]">{repo.name}</span>
                            <span className="text-[10px] opacity-60 mt-0.5">{repo.size}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={`p-4 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-white'} space-y-3`}>
                      <span className="text-muted text-[10px] uppercase font-bold block">VERIFIED FOLDER LAYOUT ON DISK:</span>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px]">
                        {[
                          { path: 'normal/', color: 'bg-emerald-500', pct: '45%' },
                          { path: 'mild/', color: 'bg-sky-500', pct: '15%' },
                          { path: 'moderate/', color: 'bg-amber-500', pct: '20%' },
                          { path: 'severe/', color: 'bg-orange-500', pct: '12%' },
                          { path: 'proliferative/', color: 'bg-rose-500', pct: '8%' }
                        ].map((folder) => (
                          <div key={folder.path} className="p-2 border border-muted/10 bg-black/10 flex flex-col justify-between">
                            <span className="text-muted">{folder.path}</span>
                            <div className="flex items-center gap-1.5 mt-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${folder.color}`} />
                              <span className="font-bold text-black dark:text-white">{folder.pct}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-[11px] leading-relaxed font-sans font-light text-muted space-y-2">
                      <p>
                        <b>APTOS 2019, DRIVE, EyePACS & Messidor</b> provide highly diverse retina photographs captured under varied conditions (exposure brightness, cameras models, severity settings). Expert medical annotations grade lesions on a 0-4 point matrix.
                      </p>
                      <div className="p-3 bg-rose-950/10 border border-rose-950/20 text-rose-500 rounded-none text-xs font-mono flex items-center justify-between">
                        <span>DATA SPLIT COEFFICIENT: Train=80%, Val=20%</span>
                        <span className="bg-rose-500/15 px-1 py-0.5 font-bold uppercase tracking-wider text-[9px]">ACTIVE</span>
                      </div>
                    </div>
                  </div>
                )}

                {drSimulatorTab === 'training' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className={`p-3 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-neutral-200/40'}`}>
                        <span className="text-muted text-[10px]">EPOCHS</span>
                        <span className="block text-lg font-bold text-black dark:text-white mt-1">
                          {drEpochsRun ? `${drEpochsRun}/10` : '---'}
                        </span>
                      </div>
                      <div className={`p-3 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-neutral-200/40'}`}>
                        <span className="text-muted text-[10px]">DENSENET DEPTH</span>
                        <span className="block text-lg font-bold text-emerald-500 mt-1">121 Layers</span>
                      </div>
                      <div className={`p-3 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-neutral-200/40'}`}>
                        <span className="text-muted text-[10px]">VAL SPECIFICITY</span>
                        <span className="block text-lg font-bold text-indigo-500 mt-1">
                          {drEpochsRun ? `${(77.0 + drEpochsRun * 1.15).toFixed(1)}%` : '---'}
                        </span>
                      </div>
                      <div className={`p-3 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950' : 'border-muted/30 bg-neutral-200/40'}`}>
                        <span className="text-muted text-[10px]">VAL ACCURACY</span>
                        <span className="block text-lg font-bold text-sky-500 mt-1">
                          {drEpochsRun ? `${(74.2 + drEpochsRun * 1.35).toFixed(1)}%` : '---'}
                        </span>
                      </div>
                    </div>

                    <div className="h-[140px] rounded-none border border-neutral-800 bg-[#0c0c0c] p-3 overflow-y-auto font-mono text-[10px] leading-relaxed text-emerald-500">
                      {drTrainingLogs.length === 0 ? (
                        <div className="text-neutral-500 italic flex items-center justify-center h-full">
                          No training loop in progress. Press 'RUN DENSENET121 TRAINING' to start.
                        </div>
                      ) : (
                        <div className="space-y-1">
                          {drTrainingLogs.map((log, index) => (
                            <div key={index} className="flex gap-2">
                              <span className="text-emerald-700 shrink-0">&gt;&gt;</span>
                              <span>{log}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={runDrTraining}
                      disabled={drIsTraining}
                      className={`w-full py-3 border font-bold text-xs uppercase tracking-widest cursor-pointer flex items-center justify-center gap-2 transition-all ${
                        drIsTraining
                          ? 'border-amber-500 bg-amber-500/15 text-amber-500'
                          : isDarkMode
                            ? 'border-neutral-200 bg-white text-black hover:border-white hover:bg-transparent hover:text-white'
                            : 'border-black bg-black text-white hover:bg-transparent hover:text-black'
                      }`}
                    >
                      {drIsTraining ? (
                        <>
                          <RefreshCw className="w-4.5 h-4.5 animate-spin" /> TRAINING DENSENET121 NEURAL WEIGHTS ({drEpochsRun}/10)...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current text-emerald-500 border-none" /> AUTOMATE DENSENET121 TRAINING (121 Layers)
                        </>
                      )}
                    </button>
                  </div>
                )}

                {drSimulatorTab === 'prediction' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      
                      {/* Control Panel Column */}
                      <div className="md:col-span-5 space-y-3 font-mono">
                        <span className="text-[9px] text-muted uppercase block font-bold">Inference Scenario Injector</span>
                        <div className="space-y-1 py-1 text-[10px]">
                          {[
                            { id: 'normal', label: 'Normal Retina Specimen' },
                            { id: 'mild', label: 'Mild Diabetic Condition' },
                            { id: 'moderate', label: 'Moderate Lesion Severity' },
                            { id: 'severe', label: 'Severe Hemorrhage Scan' },
                            { id: 'proliferative', label: 'Proliferative Neovascular' },
                            { id: 'corrupt_intruder', label: 'Corrupt Outlier (Intruder DB)' }
                          ].map((option) => (
                            <button
                              key={option.id}
                              onClick={() => setDrSelectedSeverity(option.id as any)}
                              className={`w-full p-2 text-left border cursor-pointer flex justify-between items-center transition-all ${
                                drSelectedSeverity === option.id
                                  ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black font-semibold'
                                  : 'border-muted/10 hover:border-muted/40 text-muted bg-[#fdfdfd] dark:bg-black/20'
                              }`}
                            >
                              <span>{option.label}</span>
                              {option.id === 'corrupt_intruder' && (
                                <span className="bg-rose-500/10 text-rose-500 px-1 py-0.2 text-[8px] font-bold shrink-0">OOD</span>
                              )}
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={runDrInference}
                          disabled={drInferenceProcessing}
                          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 cursor-pointer text-[11px]"
                        >
                          <Scan className={`w-3.5 h-3.5 ${drInferenceProcessing ? 'animate-spin' : ''}`} /> Run Diagnostic Inference
                        </button>
                      </div>

                      {/* Display Outputs Column */}
                      <div className="md:col-span-7 space-y-3">
                        <div className={`p-3.5 border min-h-[145px] flex flex-col justify-between ${
                          drInferenceResult?.status === 'intruder' 
                            ? 'border-rose-950 bg-rose-950/10' 
                            : drInferenceResult 
                              ? 'border-emerald-950 bg-emerald-950/10'
                              : 'border-dashed border-muted/20 flex items-center justify-center bg-black/5 dark:bg-[#111]'
                        }`}>
                          {drInferenceProcessing ? (
                            <div className="flex flex-col items-center justify-center gap-2 py-8 text-center min-h-[120px]">
                              <RefreshCw className="w-5 h-5 text-emerald-500 animate-spin" />
                              <span className="text-[10px] text-muted uppercase">Evaluating 121 Layer Activation Patterns...</span>
                            </div>
                          ) : drInferenceResult ? (
                            <div className="space-y-2 text-[10px] leading-relaxed">
                              <div className="flex justify-between items-center border-b border-muted/15 pb-1">
                                <span className="font-bold uppercase tracking-wider text-black dark:text-white">DIAGNOSTIC RECORD</span>
                                <span className={`px-2 py-0.5 text-[8px] font-bold uppercase ${
                                  drInferenceResult.status === 'intruder' 
                                    ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
                                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                }`}>
                                  {drInferenceResult.severity}
                                </span>
                              </div>
                              <p className="text-black dark:text-white font-semibold text-[11px] leading-snug">
                                {drInferenceResult.message}
                              </p>
                              <div>
                                <span className="text-muted block text-[9px]">STAGED FOLDER PATH:</span>
                                <code className="text-[10px] text-sky-400 font-bold tracking-tight">
                                  {drInferenceResult.savedFolder}{drInferenceResult.fileName}
                                </code>
                              </div>
                              <div>
                                <span className="text-muted block text-[9px]">CLINICAL ACTION PLAN:</span>
                                <p className="text-[10px] text-black dark:text-[#aaa] leading-relaxed font-light mt-0.5">
                                  {drInferenceResult.treatment}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <div className="text-muted text-[10px] text-center p-4">
                              Select a pupil clinical specimen to inject, and trigger "Run Diagnostic Inference" to witness categorization foldering and outlier telemetry in action.
                            </div>
                          )}
                        </div>

                        {/* Staged output and Intruder logs listings */}
                        <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
                          <div className={`p-2 border border-muted/10 bg-black/15`}>
                            <div className="text-muted uppercase font-bold border-b border-muted/10 pb-1 mb-1.5 text-center sm:text-left">
                              STAGED IMAGES FOLDERS
                            </div>
                            <div className="space-y-1 max-h-[70px] overflow-y-auto">
                              {drPredictedFolders.slice(0, 3).map((item, idx) => (
                                <div key={idx} className="flex justify-between text-muted gap-1">
                                  <span className="truncate max-w-[65px] text-emerald-500">{item.name}</span>
                                  <span className="truncate">&gt;&gt; {item.folder}/</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className={`p-2 border border-rose-950/20 bg-rose-950/5 text-rose-400`}>
                            <div className="font-bold border-b border-rose-950/20 pb-1 mb-1.5 flex items-center justify-between">
                              <span>INTRUDER / OUTLIER DB</span>
                              <span className="bg-rose-500/10 px-1 py-0.2 text-[7px]" id="intruder-badge-state">TRACED</span>
                            </div>
                            <div className="space-y-1 max-h-[70px] overflow-y-auto text-rose-300">
                              {drIntruders.slice(0, 3).map((item, idx) => (
                                <div key={idx} className="flex justify-between leading-snug gap-0.5">
                                  <span className="truncate max-w-[65px]">{item.id}</span>
                                  <span className="shrink-0">{item.score}% confidence</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                )}
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      <SectionDivider label="SYS-BLOCK: 04 // SCIENTIFIC PAPERS" />

      {/* Research Publication Section */}
      <section 
        id="publication" 
        className="py-40 px-6 md:px-16 relative overflow-hidden"
      >
        <ParallaxBackgroundText text="04 // PAPER" speed={0.14} offsetStyles="right-10 bottom-10" />
        <div className="w-full max-w-[1440px] mx-auto space-y-24 z-10 relative" id="publication-structural-section">
          
          <ViewportStaggerContainer id="publication-header" className="max-w-xl">
            <ViewportStaggerItem>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                [ 04 // SCIENTIFIC PAPERS ]
              </span>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <h2 className="font-display text-4xl font-bold tracking-tight mt-4 uppercase">RESEARCH PUBLICATIONS</h2>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <p className="text-sm font-light text-muted mt-2">
                Peer-reviewed mathematical and deep learning research contributions co-authored under international conferences constraints.
              </p>
            </ViewportStaggerItem>
          </ViewportStaggerContainer>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="publication-layout-grid">
            
            {/* Left: publication content card */}
            <div className="lg:col-span-5 space-y-6">
              <div className={`p-6 border ${isDarkMode ? 'border-neutral-900 bg-neutral-950/60' : 'border-muted/40 bg-zinc-100/40'} space-y-4`}>
                <div className="font-mono text-[10px] uppercase text-sky-500 font-black flex items-center gap-1.5">
                  <FileCheck className="w-3.5 h-3.5" /> Published under {PUBLICATION_DATA.publisher}
                </div>
                
                <h3 className="font-display text-2xl font-bold leading-tight uppercase">
                  {PUBLICATION_DATA.title}
                </h3>
                
                <div className="font-mono text-xs text-muted">
                  CONF: {PUBLICATION_DATA.conference}
                </div>

                <div className="pt-4 border-t border-muted/10 space-y-4">
                  {PUBLICATION_DATA.bullets.map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs font-light leading-relaxed">
                      <ChevronRight className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: interactive meteorological cyclone predictor demo */}
            <div className={`lg:col-span-7 border border-muted/20 p-6 relative bg-black/5 dark:bg-white/[0.02]`} id="cyclone-simulator-root">
              <div className="absolute top-4 right-4 font-mono text-[9px] uppercase tracking-widest text-muted">
                [ Meteorological Co-processor ]
              </div>
              <h4 className="font-mono text-xs uppercase font-bold mb-6 text-muted flex items-center gap-2">
                <CloudLightning className="w-4 h-4 text-sky-500 animate-pulse" /> STORM CYCLONE SIMULATOR (IEMSC-25)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start font-mono text-xs">
                
                {/* Sliders columns */}
                <div className="md:col-span-6 space-y-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span className="text-muted flex items-center gap-1">
                        <Wind className="w-3 h-3 text-cyan-500" /> WIND SPEED
                      </span>
                      <span className="font-bold text-black dark:text-white">{windSpeed} km/h</span>
                    </div>
                    <input 
                      type="range" 
                      min="30" 
                      max="180" 
                      value={windSpeed} 
                      onChange={(e) => setWindSpeed(parseInt(e.target.value))}
                      className="w-full accent-black dark:accent-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span className="text-muted flex items-center gap-1">
                        <Gauge className="w-3 h-3 text-sky-500" /> AIR PRESSURE
                      </span>
                      <span className="font-bold text-black dark:text-white">{pressure} hPa</span>
                    </div>
                    <input 
                      type="range" 
                      min="900" 
                      max="1013" 
                      value={pressure} 
                      onChange={(e) => setPressure(parseInt(e.target.value))}
                      className="w-full accent-black dark:accent-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span className="text-muted flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-amber-500" /> TEMPERATURE
                      </span>
                      <span className="font-bold text-black dark:text-white">{temperature}°C</span>
                    </div>
                    <input 
                      type="range" 
                      min="15" 
                      max="40" 
                      value={temperature} 
                      onChange={(e) => setTemperature(parseInt(e.target.value))}
                      className="w-full accent-black dark:accent-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span className="text-muted flex items-center gap-1">
                        <CloudLightning className="w-3 h-3 text-purple-500" /> HUMIDITY
                      </span>
                      <span className="font-bold text-black dark:text-white">{humidity}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="35" 
                      max="100" 
                      value={humidity} 
                      onChange={(e) => setHumidity(parseInt(e.target.value))}
                      className="w-full accent-black dark:accent-white"
                    />
                  </div>
                </div>

                {/* Computational results */}
                <div id="cyclone-result" className="md:col-span-6 flex flex-col h-full justify-between">
                  
                  <div className={`p-4 border ${
                    riskResult.severity === 'EXTREME' ? 'border-red-900 bg-red-950/15 text-red-400' :
                    riskResult.severity === 'HIGH' ? 'border-amber-900 bg-amber-950/15 text-amber-400' :
                    riskResult.severity === 'WARNING' ? 'border-sky-900 bg-sky-950/15 text-sky-400' :
                    'border-neutral-800 bg-[#0a0a0a] text-[#ccc]'
                  } rounded-none`}>
                    <div className="text-[9px] uppercase tracking-widest text-muted">CYCLONE ALERT LEVEL</div>
                    <div className="text-lg font-black tracking-widest mt-1 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" /> {riskResult.severity} RISK
                    </div>
                  </div>

                  <div className="space-y-4 mt-4 bg-black/10 dark:bg-black/30 p-4 border border-zinc-800 text-[11px] leading-relaxed">
                    <div className="flex justify-between border-b border-muted/10 pb-1.5">
                      <span className="text-muted">GRADIENT BOOSTING:</span>
                      <span className="font-bold text-red-500 text-xs">{riskResult.gbProbability}% PROB</span>
                    </div>
                    <div className="flex justify-between border-b border-muted/10 pb-1.5">
                      <span className="text-muted">LOGISTIC REGRESSION:</span>
                      <span className="font-bold text-sky-400 text-xs">{riskResult.lrProbability}% PROB</span>
                    </div>
                    <div className="text-neutral-500 text-[10px] space-y-1">
                      <div>PRIMARY STORM DRIVER:</div>
                      <div className="text-black dark:text-white font-bold">{riskResult.strongestPredictor}</div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      <SectionDivider label="SYS-BLOCK: 05 // EXPERIENCE TIMELINE" />

      {/* Experience Section */}
      <section 
        id="experience" 
        className="py-40 px-6 md:px-16 relative overflow-hidden"
      >
        <ParallaxBackgroundText text="05 // STAGE" speed={0.11} offsetStyles="left-10 top-40" />
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 z-10 relative" id="experience-structural-layout">
          
          <ViewportStaggerContainer className="lg:col-span-4" id="experience-sidebar">
            <ViewportStaggerItem>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                [ 05 // TIMELINE ]
              </span>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <h2 className="font-display text-4xl font-bold tracking-tight mt-4 uppercase">EXPERIENCE & TIMELINE</h2>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <p className="text-sm font-light text-muted mt-2">
                Deep alignment with computer science research, automated Azure hosting, and national hackathons optimization.
              </p>
            </ViewportStaggerItem>
          </ViewportStaggerContainer>

          <div className="lg:col-span-8 space-y-12 relative pl-6 border-l border-muted/25" id="experience-timeline">
            {TIMELINE_DATA.map((item, index) => (
              <div 
                key={index}
                className="relative group space-y-3"
                id={`timeline-item-${index}`}
              >
                {/* Node structural marker */}
                <div className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 transition-all ${
                  isDarkMode 
                    ? 'border-neutral-800 bg-[#000000] group-hover:border-[#F5F5F5]' 
                    : 'border-muted bg-[#F5F5F5] group-hover:border-black'
                }`} />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted">
                    {item.year}
                  </span>
                  <span className="font-mono text-[10px] border border-muted/20 px-2 py-0.5 uppercase text-black dark:text-[#F5F5F5]">
                    {item.organization}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-stroke-none dark:text-white">
                  {item.role}
                </h3>

                <p className="text-sm font-light text-muted leading-relaxed max-w-2xl">
                  {item.description}
                </p>

                {item.achievements && (
                  <ul className="space-y-1.5 pt-1">
                    {item.achievements.map((ach, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-light text-muted">
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-muted" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      <SectionDivider label="SYS-BLOCK: 06 // CORE CODES" />

      {/* Philosophy Section */}
      <section 
        id="philosophy" 
        className="py-40 px-6 md:px-16 relative overflow-hidden"
      >
        <ParallaxBackgroundText text="06 // CODE" speed={0.1} offsetStyles="left-10 bottom-2" />
        <ViewportStaggerContainer className="w-full max-w-[1440px] mx-auto text-center space-y-12 z-10 relative" id="philosophy-section">
          <ViewportStaggerItem>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              [ 06 // CORE PHILOSOPHY ]
            </span>
          </ViewportStaggerItem>
          
          <ViewportStaggerItem className="max-w-3xl mx-auto space-y-6">
            <div>
              <blockquote className="font-display text-3xl sm:text-5xl font-extralight tracking-tight leading-snug italic">
                "{PHILOSOPHY_QUOTE.quote}"
              </blockquote>
              <cite className="font-mono text-xs uppercase tracking-widest text-muted not-italic block mt-8">
                — {PHILOSOPHY_QUOTE.signature}
              </cite>
            </div>
          </ViewportStaggerItem>
        </ViewportStaggerContainer>
      </section>

      <SectionDivider label="SYS-BLOCK: 07 // CONNECT MODULE" />

      {/* Contact Section */}
      <section 
        id="contact" 
        className="py-40 px-6 md:px-16 bg-neutral-900/5 dark:bg-neutral-100/[0.01] relative overflow-hidden"
      >
        <ParallaxBackgroundText text="07 // INBOX" speed={0.18} offsetStyles="right-4 bottom-2" />
        <div className="w-full max-w-[1440px] mx-auto space-y-16 z-10 relative" id="contact-structural-section">
          
          <ViewportStaggerContainer className="space-y-6 text-center max-w-2xl mx-auto">
            <ViewportStaggerItem>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                [ 07 // CONNECT ]
              </span>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <h2 className="font-display text-4xl sm:text-6xl font-black tracking-tight uppercase leading-[0.9]">
                LET'S BUILD <br /> SOMETHING MEANINGFUL.
              </h2>
            </ViewportStaggerItem>
            <ViewportStaggerItem>
              <p className="text-sm font-light text-muted mt-4">
                Now accepting consulting challenges, machine learning pipelines design, and full-stack software development projects.
              </p>
            </ViewportStaggerItem>
          </ViewportStaggerContainer>

          {/* Interactive Unix Shell Prompt (BMP-Shell) */}
          <div className="max-w-3xl mx-auto" id="bmp-terminal-shell-container">
            <BmpShell isDarkMode={isDarkMode} />
          </div>

          {/* Social connections array */}
          <div className="flex flex-wrap justify-center items-center gap-4 max-w-md mx-auto" id="contact-links-grid">
            
            <a 
              href="https://github.com/Brijith58" 
              target="_blank" 
              rel="noreferrer" 
              className={`flex-1 min-w-[120px] p-5 border text-center transition-all flex flex-col items-center justify-center gap-2 font-mono text-sm uppercase ${
                isDarkMode 
                  ? 'border-neutral-800 hover:border-white bg-[#000]' 
                  : 'border-muted/30 hover:border-black bg-white'
              }`}
              id="github-link-btn"
            >
              <Github className="w-5 h-5" />
              <span>GITHUB</span>
            </a>

            <a 
              href="https://www.linkedin.com/in/brijith-manikandan-p-82a980310" 
              target="_blank" 
              rel="noreferrer" 
              className={`flex-1 min-w-[120px] p-5 border text-center transition-all flex flex-col items-center justify-center gap-2 font-mono text-sm uppercase ${
                isDarkMode 
                  ? 'border-neutral-800 hover:border-white bg-[#000]' 
                  : 'border-muted/30 hover:border-black bg-white'
              }`}
              id="linkedin-link-btn"
            >
              <Linkedin className="w-5 h-5" />
              <span>LINKEDIN</span>
            </a>

            <a 
              href="mailto:brijith54@gmail.com" 
              className={`flex-1 min-w-[120px] p-5 border text-center transition-all flex flex-col items-center justify-center gap-2 font-mono text-sm uppercase ${
                isDarkMode 
                  ? 'border-neutral-800 hover:border-white bg-[#000]' 
                  : 'border-muted/30 hover:border-black bg-white'
              }`}
              id="email-link-btn"
            >
              <Mail className="w-5 h-5" />
              <span>EMAIL</span>
            </a>

          </div>

          <div className="text-center font-mono text-[9px] uppercase text-muted tracking-widest pt-12">
            © {new Date().getFullYear()} PORTFOLIO SPECS (BMP) // Brijith Manikandan P
          </div>

        </div>
      </section>

      {/* Interactive Case Study Drawer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            isDarkMode={isDarkMode}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
