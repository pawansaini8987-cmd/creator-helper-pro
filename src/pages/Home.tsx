import React from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  Clapperboard,
  Sparkles,
  Palette,
  Wand2,
  Film,
  AudioLines,
  Rocket,
  MonitorSmartphone,
  Cpu,
  Layers,
  Gauge,
  Play,
  ArrowRight,
  Check,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface HomeProps {
  onSelectTab: (tab: string) => void;
}

const corePillars = [
  {
    title: 'Professional Timeline Editing',
    icon: Clapperboard,
    points: ['Multi-layer timeline + magnetic snapping', 'Frame-by-frame edits with keyframes', 'Unlimited video/audio tracks + proxy workflow'],
  },
  {
    title: 'DaVinci-Style Color Lab',
    icon: Palette,
    points: ['HDR wheels, RGB curves, RAW support', 'LUT import + cinematic presets', 'AI auto color and skin tone protection'],
  },
  {
    title: 'Premiere + After Effects Fusion',
    icon: Wand2,
    points: ['Motion templates + dynamic editing/VFX link', '3D camera, masking, rotoscoping, tracking', 'Cinematic transitions, zooms, and green screen'],
  },
];

const aiTools = [
  'AI auto subtitles (multi-language)',
  'AI voice enhancement + denoise',
  'AI beat sync + auto cut silence',
  'AI script-based scene editing',
  'AI thumbnail generator',
  'AI background remover + upscaler',
  'AI face beautify + cinematic auto edit',
  'AI reels/shorts generator',
];

const shortForm = ['TikTok / Reels / Shorts smart presets', 'Auto vertical resize + safe-zone guides', 'Viral transitions + trending effects packs', 'One-click captions + social export optimization'];

const stack = {
  frontend: ['React + Next.js UI layer', 'Tailwind CSS + glassmorphism design', 'Framer Motion cinematic interactions', 'Electron desktop shell'],
  backend: ['Node.js media pipeline', 'FFmpeg transcoding + encoding', 'WebGPU/WebGL real-time render engine', 'Cloud save + background rendering'],
  ai: ['OpenAI APIs orchestration', 'Whisper subtitle intelligence', 'Stable Video Diffusion creative generation', 'TensorFlow/PyTorch custom model support'],
};

const Home: React.FC<HomeProps> = ({ onSelectTab }) => {
  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#090b15] via-[#101529] to-[#1a0f2c] p-6 shadow-[0_0_80px_rgba(0,194,255,0.18)]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,0,138,0.24),transparent_40%),radial-gradient(circle_at_20%_80%,rgba(0,194,255,0.2),transparent_42%)]" />
        <div className="relative z-10">
          <p className="text-[11px] uppercase tracking-[0.25em] text-cyan-200/70 font-semibold mb-2">Creator Helper Pro // Quantum Cut Studio</p>
          <h1 className="text-3xl font-black leading-tight text-white">
            Futuristic <span className="text-cyan-300">AI Video Editing</span>
            <br />Platform for Pro Creators
          </h1>
          <p className="mt-4 text-sm text-white/75 max-w-xl leading-relaxed">
            A cinematic powerhouse blending DaVinci Resolve color precision, Premiere Pro workflow, After Effects VFX depth,
            and CapCut-level speed into one unified AI-first experience.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {['8K Ready', 'GPU Real-time FX', 'Cloud Projects', 'AI Copilot'].map((chip) => (
              <span key={chip} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/85">
                {chip}
              </span>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => onSelectTab('tools')}
              className="rounded-full bg-cyan-400/90 text-[#04131f] font-bold text-sm px-5 py-2.5 flex items-center gap-2 hover:bg-cyan-300 transition"
            >
              Launch AI Tools
              <ArrowRight size={16} />
            </button>
            <button className="rounded-full border border-fuchsia-400/40 text-fuchsia-200 bg-fuchsia-500/10 font-bold text-sm px-5 py-2.5 flex items-center gap-2">
              <Play size={14} />
              Demo Timeline
            </button>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-3">
        {corePillars.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="glass-card rounded-2xl p-4 border-white/15"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/15 text-cyan-300 flex items-center justify-center">
                <pillar.icon size={18} />
              </div>
              <h3 className="font-bold text-white">{pillar.title}</h3>
            </div>
            <ul className="space-y-2">
              {pillar.points.map((p) => (
                <li key={p} className="text-sm text-white/70 flex items-start gap-2">
                  <Check size={14} className="text-fuchsia-300 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </section>

      <section className="glass-card rounded-3xl p-5 border-fuchsia-400/20">
        <div className="flex items-center gap-2 mb-4">
          <Brain size={18} className="text-fuchsia-300" />
          <h3 className="text-lg font-bold text-white">AI Automation Engine</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {aiTools.map((tool) => (
            <div key={tool} className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-sm text-white/75">
              {tool}
            </div>
          ))}
        </div>
      </section>

      <section className="grid sm:grid-cols-2 gap-3">
        <div className="glass-card rounded-2xl p-4">
          <h3 className="font-bold text-white flex items-center gap-2 mb-3"><MonitorSmartphone size={16} className="text-cyan-300" /> Short Form Toolkit</h3>
          <ul className="space-y-2">
            {shortForm.map((item) => (
              <li key={item} className="text-sm text-white/70">• {item}</li>
            ))}
          </ul>
        </div>
        <div className="glass-card rounded-2xl p-4">
          <h3 className="font-bold text-white flex items-center gap-2 mb-3"><Sparkles size={16} className="text-fuchsia-300" /> VFX + Effects Engine</h3>
          <p className="text-sm text-white/70 leading-relaxed">
            Real-time particles, fire/smoke/lightning, anime/cyberpunk neon looks, hologram overlays, velocity transitions,
            camera shake presets, smooth slow motion and cinematic zooms powered by GPU rendering.
          </p>
        </div>
      </section>

      <section className="glass-card rounded-3xl p-5">
        <h3 className="font-bold text-white flex items-center gap-2 mb-4"><Cpu size={16} className="text-cyan-300" /> Technology Stack Blueprint</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[{title:'Frontend',items:stack.frontend,icon:Layers},{title:'Backend',items:stack.backend,icon:Gauge},{title:'AI Stack',items:stack.ai,icon:Rocket}].map((col) => (
            <div key={col.title} className="rounded-2xl bg-white/5 border border-white/10 p-3">
              <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2"><col.icon size={14} className="text-fuchsia-300" /> {col.title}</h4>
              <ul className="space-y-1.5">
                {col.items.map((i) => <li key={i} className="text-xs text-white/70">- {i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-fuchsia-500/10 p-5">
        <h3 className="text-lg font-black text-white flex items-center gap-2"><Film size={18} className="text-cyan-300" /> Export + Audio Mastering</h3>
        <p className="text-sm text-white/75 mt-2">
          Export MP4, MOV, MKV, GIF, transparent background videos, and one-click optimized delivery for YouTube, TikTok,
          and Instagram Reels. Includes multi-track mixer, AI voice cleaner, EQ, reverb, compression and Dolby-like enhancement.
        </p>
        <div className={cn('mt-4 text-xs text-cyan-100/80 flex items-center gap-2')}>
          <AudioLines size={14} />
          Built for creators, YouTubers, filmmakers, and AI content studios.
        </div>
      </section>
    </div>
  );
};

export default Home;
