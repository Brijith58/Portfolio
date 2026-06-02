import React, { useState, useRef, useEffect } from 'react';
import { Terminal, CornerDownLeft, Shield, Check, Info, FileText, Cpu, Mail } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

export default function BmpShell({ isDarkMode }: { isDarkMode: boolean }) {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'BMP-Shell [Version 1.02-stable]', type: 'system' },
    { text: 'Initial connection: guest@rajalakshmi.edu.in from client-gateway.', type: 'system' },
    { text: 'Type "help" to view options or click any preset command card below.', type: 'system' },
    { text: '', type: 'output' }
  ]);
  const [cmdInput, setCmdInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of console
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const presetCommands = [
    { cmd: 'help', label: 'help', desc: 'Display Guide' },
    { cmd: 'cat skills.txt', label: 'skills.txt', desc: 'Technical Stack' },
    { cmd: 'run check-cgpa', label: 'check-cgpa', desc: 'Academic Record' },
    { cmd: 'sudo contact', label: 'sudo contact', desc: 'Sudo Channels' },
    { cmd: 'ls projects/', label: 'projects/', desc: 'Project Inventory' }
  ];

  const handleCommandRun = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    // Append user input line
    const newLines: TerminalLine[] = [
      { text: `guest@bmp-terminal:~$ ${trimmed}`, type: 'input' }
    ];

    const args = trimmed.split(' ');
    const primary = args[0].toLowerCase();
    const arg1 = args[1] ? args[1].toLowerCase() : '';

    if (primary === 'help') {
      newLines.push(
        { text: '==================================================', type: 'system' },
        { text: 'BMP-Shell Resumè Terminal Prompt - Help Command Guide', type: 'success' },
        { text: '==================================================', type: 'system' },
        { text: '  help                        Display this usage details grid', type: 'output' },
        { text: '  clear                       Clear the shell log buffer completely', type: 'output' },
        { text: '  ls                          List directory contents & text assets', type: 'output' },
        { text: '  ls projects/                Inspect specific deployable software models', type: 'output' },
        { text: '  cat skills.txt              Output complete engineering technologies directory', type: 'output' },
        { text: '  cat about.txt               Print professional bio / mission parameters', type: 'output' },
        { text: '  cat education.md            List colleges and academic stages', type: 'output' },
        { text: '  cat contact.txt             Show standard direct links', type: 'output' },
        { text: '  run check-cgpa              Request live score from Rajalakshmi DB server', type: 'output' },
        { text: '  sudo contact                Escalate administrative keys to private lines', type: 'output' },
        { text: '  cat projects/cicd-pipeline.cfg       Check DevOps automation parameters', type: 'output' },
        { text: '  cat projects/crop-disease.model      Investigate CNN model parameters', type: 'output' },
        { text: '  cat projects/diabetic-retinopathy.densenet     Analyze DenseNet parameters', type: 'output' },
        { text: '==================================================', type: 'system' }
      );
    } else if (primary === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    } else if (primary === 'ls') {
      if (arg1 === '') {
        newLines.push(
          { text: 'total 32', type: 'system' },
          { text: 'drwxr-xr-x  1 guest  staff   4096 Jun 02 17:15  projects/', type: 'success' },
          { text: '-rw-r--r--  1 guest  staff    786 Jun 02 17:15  about.txt', type: 'output' },
          { text: '-rw-r--r--  1 guest  staff    512 Jun 02 17:15  contact.txt', type: 'output' },
          { text: '-rw-r--r--  1 guest  staff    256 Jun 02 17:15  education.md', type: 'output' },
          { text: '-rw-r--r--  1 guest  staff   1024 Jun 02 17:15  skills.txt', type: 'output' },
          { text: '-rwxr-xr-x  1 guest  staff   2048 Jun 02 17:15  check-cgpa*', type: 'success' }
        );
      } else if (arg1 === 'projects' || arg1 === 'projects/') {
        newLines.push(
          { text: 'total 12', type: 'system' },
          { text: '-rw-r--r--  1 guest  staff   480 Jun 02 17:15  cicd-pipeline.cfg', type: 'output' },
          { text: '-rw-r--r--  1 guest  staff   520 Jun 02 17:15  crop-disease.model', type: 'output' },
          { text: '-rw-r--r--  1 guest  staff   610 Jun 02 17:15  diabetic-retinopathy.densenet', type: 'output' }
        );
      } else {
        newLines.push({ text: `ls: cannot access '${args[1]}': No such file or file node.`, type: 'error' });
      }
    } else if (primary === 'cat') {
      const target = args[1] ? args[1].toLowerCase() : '';
      if (!target) {
        newLines.push({ text: 'cat: missing filename. Usage: cat [filename]', type: 'error' });
      } else if (target === 'skills.txt') {
        newLines.push(
          { text: '==================================================', type: 'system' },
          { text: ' BMP SYSTEM CORE - VERIFIED ENGINEERING STACK', type: 'success' },
          { text: '==================================================', type: 'system' },
          { text: '[ LANGUAGES ]', type: 'system' },
          { text: '  - Java (Standard Edition OOP Logic)', type: 'output' },
          { text: '  - Python (TensorFlow, REST, PyScience)', type: 'output' },
          { text: '  - JavaScript (ES6, React, Node.js)', type: 'output' },
          { text: '  - SQL & DB management (Query formulation)', type: 'output' },
          { text: '  - Dart (Flutter Mobile deployment)', type: 'output' },
          { text: '', type: 'output' },
          { text: '[ FRAMEWORKS & UI ]', type: 'system' },
          { text: '  - React, Tailwind CSS CSS, HTML/CSS', type: 'output' },
          { text: '  - Node.js, Express, Flask REST API', type: 'output' },
          { text: '', type: 'output' },
          { text: '[ DEV-OPS & PUBLIC CLOUD ]', type: 'system' },
          { text: '  - Azure Virtual Machines Provisioning', type: 'output' },
          { text: '  - Jenkins Orcheration, Docker Containers', type: 'output' },
          { text: '  - Git, Automation Scripting, Docker Hub', type: 'output' },
          { text: '', type: 'output' },
          { text: '[ ARTIFICIAL INTELLIGENCE ]', type: 'system' },
          { text: '  - CNN architectures, MobileNetV2, DenseNet121', type: 'output' },
          { text: '  - Image pre-processing via Computer Vision OpenCV', type: 'output' },
          { text: '==================================================', type: 'system' }
        );
      } else if (target === 'about.txt') {
        newLines.push(
          { text: '==================================================', type: 'system' },
          { text: 'BIOGRAPHY MATRIX // BRIJITH MANIKANDAN P', type: 'success' },
          { text: '==================================================', type: 'system' },
          { text: 'Driven Computer Science Engineering student (2027 batch) with skills in software development, machine learning, cloud computing, and DevOps. Hands-on experience in building AI-based applications, automated CI/CD pipelines, and responsive web solutions using modern technologies. Strong foundation in programming, problem solving, networking, and cloud technologies with the ability to adapt extremely quickly to production-ready enterprise environments.', type: 'output' }
        );
      } else if (target === 'contact.txt') {
        newLines.push(
          { text: '==================================================', type: 'system' },
          { text: 'BMP NETWORK LAYER ADDRS', type: 'success' },
          { text: '==================================================', type: 'system' },
          { text: '  - EMAIL:    brijith54@gmail.com', type: 'output' },
          { text: '  - MOBILE:   +91 638-193-1228', type: 'output' },
          { text: '  - CHANNELS: GitHub (https://github.com/Brijith58), LinkedIn (https://www.linkedin.com/in/brijith-manikandan-p-82a980310)', type: 'output' },
          { text: '  - LOCATION: Chennai, Tamil Nadu, India', type: 'output' }
        );
      } else if (target === 'education.md') {
        newLines.push(
          { text: '==================================================', type: 'system' },
          { text: 'ACADEMIC PATHWAY LEDGER', type: 'success' },
          { text: '==================================================', type: 'system' },
          { text: '▶ Rajalakshmi Engineering College, Chennai (2023 - 2027)', type: 'system' },
          { text: '  - Degree: B.E. Computer Science & Engineering (Autonomous Index)', type: 'output' },
          { text: '  - Cumulative GPA: 7.86 / 10.00', type: 'success' },
          { text: '', type: 'output' },
          { text: '▶ Velumanickam Matriculation Higher Secondary School (2023)', type: 'system' },
          { text: '  - Senior Secondary (XII) – Science Curriculum', type: 'output' },
          { text: '  - Performance: 89.83% score', type: 'output' }
        );
      } else if (target === 'projects/cicd-pipeline.cfg' || target === 'cicd-pipeline.cfg') {
        newLines.push(
          { text: '==================================================', type: 'system' },
          { text: 'FILE: /projects/cicd-pipeline.cfg', type: 'success' },
          { text: '==================================================', type: 'system' },
          { text: '[pipeline-config]', type: 'system' },
          { text: 'pipeline_engine      = Jenkins Automator Server', type: 'output' },
          { text: 'container_host       = Docker Daemon', type: 'output' },
          { text: 'target_orchestration = Microsoft Azure Virtual Machine', type: 'output' },
          { text: 'git_webhook_trigger  = SECURE_TRUE', type: 'success' },
          { text: 'build_actions        = testing, image-compiling, hub-uploading, pulling, and running', type: 'output' },
          { text: 'node_integrity       = Operational', type: 'success' }
        );
      } else if (target === 'projects/crop-disease.model' || target === 'crop-disease.model') {
        newLines.push(
          { text: '==================================================', type: 'system' },
          { text: 'FILE: /projects/crop-disease.model', type: 'success' },
          { text: '==================================================', type: 'system' },
          { text: '[neural-parameters]', type: 'system' },
          { text: 'architecture     = MobileNetV2 Fine-Tuned (Top-30 Unfrozen)', type: 'output' },
          { text: 'dataset_volume   = 4,122 Validation Leaf Photos', type: 'output' },
          { text: 'validation_limit = 96.5% categorical accuracy', type: 'success' },
          { text: 'speed_latency    = <50ms REST API CPU calculations', type: 'output' },
          { text: 'target_classes   = 15 distinct agricultural species condition', type: 'output' }
        );
      } else if (target === 'projects/diabetic-retinopathy.densenet' || target === 'diabetic-retinopathy.densenet') {
        newLines.push(
          { text: '==================================================', type: 'system' },
          { text: 'FILE: /projects/diabetic-retinopathy.densenet', type: 'success' },
          { text: '==================================================', type: 'system' },
          { text: '[model-structure]', type: 'system' },
          { text: 'architecture = DenseNet121 Diagnostic Transfer Framework', type: 'output' },
          { text: 'kappa_score  = 0.9214 Quadratic Kappa validation index', type: 'success' },
          { text: 'multi_source = APTOS, EyePACS, DRIVE, Messidor repositories', type: 'output' },
          { text: 'outlier_loop = Active Human Intruder Security Database', type: 'success' }
        );
      } else {
        newLines.push({ text: `cat: ${args[1]}: File matching criteria not found in scope.`, type: 'error' });
      }
    } else if (primary === 'run' || primary === './check-cgpa' || primary === 'check-cgpa') {
      const executable = (primary === 'run') ? arg1 : primary;
      if (executable === 'check-cgpa') {
        newLines.push(
          { text: '[INIT] Contacting autonomous ledger APIs at rajalakshmi.edu.in...', type: 'system' },
          { text: '[SYNC] Fetching encrypted audit transcript logs of Student 230701058...', type: 'system' },
          { text: '[DECRYPT] Parsing official CGPA indices: STATUS SUCCESS...', type: 'success' },
          { text: '--------------------------------------------------', type: 'system' },
          { text: ' ▶ STUDENT:       BRIJITH MANIKANDAN P', type: 'output' },
          { text: ' ▶ REG_NO:        230701058', type: 'output' },
          { text: ' ▶ INSTITUTION:   Rajalakshmi Engineering College (Autonomous)', type: 'output' },
          { text: ' ▶ CURRENT CGPA:  7.86 / 10.00', type: 'success' },
          { text: ' ▶ STATUS:        First Class Standing', type: 'success' },
          { text: '--------------------------------------------------', type: 'system' }
        );
      } else {
        newLines.push({ text: `run: program '${args[1] || ''}' not found. Did you mean 'check-cgpa'?`, type: 'error' });
      }
    } else if (primary === 'sudo') {
      const rest = args.slice(1).join(' ').toLowerCase();
      if (rest === 'contact') {
        newLines.push(
          { text: '[SUDO] Resolving administrative privilege guidelines...', type: 'system' },
          { text: 'guest IS IN THE SUDOERS FILE. THIS INCIDENT WILL NOT BE REPORTED.', type: 'system' },
          { text: '[TUNNEL] ACCESS ELEVATED. INITIALIZING DIRECT GATEWAY PROTOCOLS...', type: 'success' },
          { text: '--------------------------------------------------', type: 'system' },
          { text: '  BRIJITH SECURE CHANNELS OVERRIDE:', type: 'success' },
          { text: '  - SECURE PHONE:    +91 6381931228', type: 'output' },
          { text: '  - PRIVATE MAIL:    brijith54@gmail.com', type: 'output' },
          { text: '  - OFFICE ADDRESS:  Rajalakshmi Engineering College, Chennai', type: 'output' },
          { text: '--------------------------------------------------', type: 'system' }
        );
      } else {
        newLines.push({ text: 'sudo: password is not required. Only "sudo contact" is escalatable.', type: 'error' });
      }
    } else {
      newLines.push({ text: `bmp-shell: command not found: '${trimmed}'. Type 'help' for options.`, type: 'error' });
    }

    setHistory(prev => [...prev, ...newLines]);
    setCommandHistory(prev => [trimmed, ...prev]);
    setHistoryIndex(-1);
    setCmdInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommandRun(cmdInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex < commandHistory.length) {
        setHistoryIndex(nextIndex);
        setCmdInput(commandHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = historyIndex - 1;
      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setCmdInput(commandHistory[nextIndex]);
      } else {
        setHistoryIndex(-1);
        setCmdInput('');
      }
    }
  };

  return (
    <div className={`border font-mono text-xs overflow-hidden transition-colors duration-300 ${
      isDarkMode 
        ? 'border-neutral-800 bg-[#080808]/90 text-emerald-400' 
        : 'border-neutral-300 bg-[#f9fafb] text-neutral-800 shadow-sm'
    }`} id="bmp-terminal-shell">
      {/* Terminal Titlebar */}
      <div className={`flex items-center justify-between px-4 py-2.5 border-b text-[10px] select-none transition-colors duration-300 ${
        isDarkMode 
          ? 'border-neutral-900 bg-[#161616] text-neutral-400' 
          : 'border-neutral-250 bg-neutral-200 text-neutral-600'
      }`}>
        <div className="flex items-center gap-1.5 font-bold tracking-tight">
          <Terminal className={`w-3.5 h-3.5 animate-pulse ${isDarkMode ? 'text-emerald-500' : 'text-emerald-600'}`} />
          <span>BMP SECURE TERM: guest@rajalakshmi</span>
        </div>
        <div className="flex gap-1.5">
          <span className={`w-2.5 h-2.5 rounded-full border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-300 border-neutral-400'}`} />
          <span className={`w-2.5 h-2.5 rounded-full border ${isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-300 border-neutral-400'}`} />
          <span className={`w-2.5 h-2.5 rounded-full border ${isDarkMode ? 'bg-neutral-700 border-neutral-600' : 'bg-neutral-400 border-neutral-500'}`} />
        </div>
      </div>

      {/* Terminal logs panel */}
      <div 
        ref={scrollRef}
        className={`p-4 h-[240px] overflow-y-auto space-y-1.5 leading-relaxed scrollbar-thin text-[11px] transition-colors duration-300 ${
          isDarkMode ? 'bg-[#060606]' : 'bg-white'
        }`}
      >
        {history.map((line, idx) => {
          let textStyle = isDarkMode ? 'text-green-500/95' : 'text-emerald-700 font-medium';
          if (line.type === 'error') {
            textStyle = 'text-rose-500 font-semibold';
          } else if (line.type === 'success') {
            textStyle = isDarkMode ? 'text-sky-450 font-bold' : 'text-sky-600 font-bold';
          } else if (line.type === 'system') {
            textStyle = isDarkMode ? 'text-amber-500/90' : 'text-amber-600 font-semibold';
          } else if (line.type === 'input') {
            textStyle = isDarkMode ? 'text-white font-semibold' : 'text-neutral-900 font-semibold';
          }
          
          return (
            <div key={idx} className={`${textStyle} whitespace-pre-wrap leading-relaxed`}>
              {line.text}
            </div>
          );
        })}
      </div>

      {/* Input area */}
      <div 
        className={`flex items-center gap-2 border-t px-4 py-2 transition-colors duration-300 ${
          isDarkMode ? 'border-neutral-900 bg-[#0c0c0c]' : 'border-neutral-200 bg-neutral-50'
        }`} 
        onClick={() => inputRef.current?.focus()}
      >
        <span className={`font-bold tracking-tight select-none shrink-0 text-[11px] ${
          isDarkMode ? 'text-amber-500' : 'text-amber-600'
        }`}>
          guest@bmp-terminal:~$
        </span>
        <input
          ref={inputRef}
          type="text"
          value={cmdInput}
          onChange={(e) => setCmdInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type here..."
          className={`flex-1 bg-transparent focus:outline-none border-none outline-none text-[11px] ${
            isDarkMode ? 'text-white placeholder-neutral-700' : 'text-neutral-850 placeholder-neutral-400'
          }`}
        />
        <button 
          onClick={() => handleCommandRun(cmdInput)}
          className={`transition-colors p-1 cursor-pointer shrink-0 ${
            isDarkMode ? 'text-neutral-500 hover:text-[#F5F5F5]' : 'text-neutral-400 hover:text-neutral-800'
          }`}
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Interactive Command Suggestion Pills */}
      <div className={`px-4 py-3 border-t transition-colors duration-300 ${
        isDarkMode ? 'bg-[#111] border-neutral-900' : 'bg-neutral-100 border-neutral-200'
      }`}>
        <div className={`text-[10px] uppercase font-bold tracking-wider mb-2 select-none ${
          isDarkMode ? 'text-neutral-500' : 'text-neutral-500'
        }`}>
          Click to quick dispatch:
        </div>
        <div className="flex flex-wrap gap-2">
          {presetCommands.map((preset) => (
            <button
              key={preset.cmd}
              onClick={() => handleCommandRun(preset.cmd)}
              className={`px-2 py-1.5 border rounded-none transition-all text-[10px] font-mono cursor-pointer text-left flex flex-col justify-between ${
                isDarkMode 
                  ? 'border-neutral-800 bg-[#0f0f0f] hover:bg-neutral-800 hover:border-neutral-500 text-slate-300 hover:text-emerald-400' 
                  : 'border-neutral-250 bg-white hover:bg-neutral-50 hover:border-neutral-400 text-neutral-600 hover:text-emerald-700'
              }`}
              style={{ minWidth: '100px' }}
            >
              <span className={`font-bold ${isDarkMode ? 'text-emerald-500' : 'text-emerald-600'}`}>{preset.label}</span>
              <span className={`text-[8px] mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-neutral-400'}`}>{preset.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
