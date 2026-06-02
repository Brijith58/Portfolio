/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, Check, Server, Cpu, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '../types';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
  isDarkMode: boolean;
}

export default function ProjectDetailsModal({ project, onClose, isDarkMode }: ProjectDetailsModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden"
      id="project-modal-wrapper"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        id="project-modal-backdrop"
      />

      {/* Drawer Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className={`relative w-full max-w-2xl h-full flex flex-col pointer-events-auto border-l border-muted/30 shadow-2xl overflow-y-auto ${
          isDarkMode ? 'bg-[#0a0a0a] text-[#F5F5F5]' : 'bg-[#F5F5F5] text-[#1A1A1A]'
        }`}
        id="project-modal-panel"
      >
        {/* Header bar */}
        <div className={`sticky top-0 z-10 flex items-center justify-between p-6 border-b ${
          isDarkMode ? 'border-[#222] bg-[#0a0a0a]/90' : 'border-muted/35 bg-[#F5F5F5]/90'
        } backdrop-blur-md`}>
          <div className="flex flex-col">
            <span className="font-mono text-xs text-muted tracking-widest uppercase">CASE STUDY</span>
            <h3 className="font-display text-2xl font-bold tracking-tight mt-1">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className={`p-2.5 border transition-all cursor-pointer ${
              isDarkMode 
                ? 'border-[#333] hover:border-[#F5F5F5] text-[#F5F5F5]/70 hover:text-[#F5F5F5]' 
                : 'border-muted/40 hover:border-black text-[#1A1A1A]/70 hover:text-black'
            }`}
            id="modal-close-btn"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5 animate-none" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-8 space-y-10 flex-1">
          {/* Subtitle */}
          <div>
            <h4 className="font-display text-lg font-medium leading-relaxed italic text-muted">
              "{project.subtitle}"
            </h4>
            <p className="mt-4 text-base leading-relaxed font-light opacity-90">
              {project.description}
            </p>
          </div>

          {/* Tag Grid */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`font-mono text-xs px-3 py-1 border ${
                  isDarkMode 
                    ? 'border-[#222] bg-[#111] text-[#B0B0B0]' 
                    : 'border-muted/30 bg-[#eee]/60 text-[#1A1A1A]'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#B0B0B0]/40 dark:bg-[#222]">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className={`p-5 flex flex-col justify-between ${
                  isDarkMode ? 'bg-[#111]' : 'bg-[#f0f0f0]'
                }`}
              >
                <span className="font-mono text-[10px] text-muted uppercase tracking-wider">{m.label}</span>
                <span className="font-display text-lg font-bold mt-2 tracking-tight">{m.value}</span>
              </div>
            ))}
          </div>

          {/* Interactive Flow Architecture section */}
          {project.architecture && project.architecture.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-muted" />
                <h5 className="font-display text-sm font-semibold uppercase tracking-wider">SYSTEM PIPELINE ARCHITECTURE</h5>
              </div>
              <div className={`p-6 border border-dashed rounded-none ${
                isDarkMode ? 'border-[#333] bg-[#0c0c0c]' : 'border-muted/45 bg-[#fcfcfc]'
              }`}>
                <div className="relative pl-6 border-l border-muted/50 space-y-6">
                  {project.architecture.map((step, index) => (
                    <div key={index} className="relative group">
                      <div className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border flex items-center justify-center text-[10px] font-mono ${
                        isDarkMode ? 'bg-[#000] border-[#555] text-[#ccc]' : 'bg-[#fff] border-[#999] text-[#222]'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="font-sans text-sm font-medium">Step {index + 1}</div>
                      <p className="text-xs text-muted mt-1 leading-normal font-light">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Technical Engineering breakdown */}
          <div className="space-y-4">
            <h5 className="font-display text-sm font-semibold uppercase tracking-wider">PRIMARY CAPABILITIES & FEATURES</h5>
            <ul className="space-y-3">
              {project.details.map((detailsItem, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className={`mt-1.5 w-2 h-2 shrink-0 ${isDarkMode ? 'bg-[#F5F5F5]' : 'bg-[#000000]'}`} />
                  <span className="text-sm font-light leading-relaxed">{detailsItem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer actions */}
        <div className={`p-6 border-t font-mono text-xs flex justify-between items-center ${
          isDarkMode ? 'border-[#1a1a1a] bg-[#0c0c0c]' : 'border-muted/30 bg-[#f1f1f1]'
        }`}>
          <span className="text-muted text-[10px] tracking-widest uppercase">Coded by BMP Developer</span>
          <span>Chennai, India</span>
        </div>
      </motion.div>
    </div>
  );
}
