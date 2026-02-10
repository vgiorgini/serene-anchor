import React, { useState, useEffect, useRef } from 'react';
import { Flame } from 'lucide-react';
import { updateStats } from '../services/gamification';

export const Journal: React.FC = () => {
  const [text, setText] = useState('');
  const [isBurning, setIsBurning] = useState(false);
  const [isAshes, setIsAshes] = useState(false);
  
  // Audio Context Ref
  const audioCtxRef = useRef<AudioContext | null>(null);
  const fireSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const crackleIntervalRef = useRef<number | null>(null);
  
  // Particles for the "Aftermath" (Ashes screen)
  const [finalAshParticles, setFinalAshParticles] = useState<Array<{id: number, tx: string, rot: string, size: number, delay: string}>>([]);
  
  // Particles for the "Active Burning" phase
  const [embers, setEmbers] = useState<Array<{id: number, left: string, delay: string, duration: string, size: number}>>([]);
  const [smoke, setSmoke] = useState<Array<{id: number, left: string, delay: string, duration: string, size: number}>>([]);

  // --- Audio Synthesis Helpers ---
  
  const initAudio = () => {
    if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const playIgniteSound = (ctx: AudioContext) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // White noise buffer for whoosh
      const bufferSize = ctx.sampleRate * 0.5;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      // Filter sweep (Lowpass opening up)
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(100, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(3000, ctx.currentTime + 0.2);
      
      // Volume envelope
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      noise.start();
      noise.stop(ctx.currentTime + 0.5);
  };

  const startFireSound = (ctx: AudioContext) => {
      // 1. Rumble (Brown Noise Approximation using Lowpass Filtered Noise)
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
      }

      const rumbleSource = ctx.createBufferSource();
      rumbleSource.buffer = buffer;
      rumbleSource.loop = true;

      const rumbleFilter = ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.value = 150; // Deep rumble

      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0, ctx.currentTime);
      rumbleGain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 1); // Fade in

      rumbleSource.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      rumbleGain.connect(ctx.destination);
      rumbleSource.start();
      
      fireSourceRef.current = rumbleSource;

      // 2. Random Crackles
      const playCrackle = () => {
          if (!isBurning) return;
          const crackleOsc = ctx.createOscillator();
          const crackleGain = ctx.createGain();
          const crackleFilter = ctx.createBiquadFilter();
          
          crackleOsc.type = 'sawtooth';
          crackleOsc.frequency.value = 100 + Math.random() * 200;

          crackleFilter.type = 'highpass';
          crackleFilter.frequency.value = 1000;

          crackleGain.gain.setValueAtTime(0.1, ctx.currentTime);
          crackleGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);

          crackleOsc.connect(crackleFilter);
          crackleFilter.connect(crackleGain);
          crackleGain.connect(ctx.destination);
          
          crackleOsc.start();
          crackleOsc.stop(ctx.currentTime + 0.05);
      };

      // Set interval for random crackles
      crackleIntervalRef.current = window.setInterval(() => {
          if (Math.random() > 0.6) playCrackle();
      }, 100);
  };

  const stopFireSound = () => {
      if (fireSourceRef.current) {
          try {
            fireSourceRef.current.stop();
          } catch(e) {}
          fireSourceRef.current = null;
      }
      if (crackleIntervalRef.current) {
          clearInterval(crackleIntervalRef.current);
          crackleIntervalRef.current = null;
      }
  };

  // Cleanup audio on unmount
  useEffect(() => {
      return () => stopFireSound();
  }, []);

  // --- Particle Generation ---
  useEffect(() => {
    if (isAshes) {
      const particles = Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        tx: `${Math.random() * 300 - 150}px`, // Wider spread
        rot: `${Math.random() * 720 - 360}deg`, 
        size: Math.random() * 6 + 2, 
        delay: `${Math.random() * 1.2}s`
      }));
      setFinalAshParticles(particles);
    }
  }, [isAshes]);

  useEffect(() => {
    if (isBurning) {
        // Create embers
        const emberCount = 40;
        const newEmbers = Array.from({ length: emberCount }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 1.5}s`,
            duration: `${1 + Math.random()}s`,
            size: Math.random() * 4 + 2
        }));
        setEmbers(newEmbers);

        // Create smoke
        const smokeCount = 20;
        const newSmoke = Array.from({ length: smokeCount }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 2}s`,
            duration: `${2 + Math.random()}s`,
            size: Math.random() * 30 + 15
        }));
        setSmoke(newSmoke);

        const hapticInterval = setInterval(() => {
            if (navigator.vibrate) navigator.vibrate(10);
        }, 150);

        return () => clearInterval(hapticInterval);
    }
  }, [isBurning]);

  const handleBurn = () => {
    if (!text.trim()) return;
    
    // Update Gamification
    updateStats({ points: 50, sessions: 1 });

    // Audio
    const ctx = initAudio();
    playIgniteSound(ctx);
    startFireSound(ctx);

    if (navigator.vibrate) navigator.vibrate([50, 50, 50]);

    setIsBurning(true);
    
    setTimeout(() => {
      setIsAshes(true);
      setText('');
      setIsBurning(false);
      stopFireSound();
      
      if (navigator.vibrate) navigator.vibrate(100);
    }, 2500); 
  };

  if (isAshes) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-6 text-center animate-[fadeIn_0.5s_ease-out]">
            {/* Ash Cloud Container */}
            <div className="relative w-full max-w-[300px] h-64 mb-6 flex items-end justify-center perspective-[1000px]">
                {finalAshParticles.map((p) => (
                    <div 
                        key={p.id}
                        className="absolute bg-slate-500/60 rounded-full blur-[1px]"
                        style={{
                            width: p.size,
                            height: p.size,
                            bottom: '10px',
                            '--tx': p.tx,
                            '--rot': p.rot,
                            animation: `ashFloat 3.5s ease-out forwards ${p.delay}`
                        } as React.CSSProperties}
                    />
                ))}
                
                {/* Central debris piles - fading out */}
                <div className="w-24 h-4 bg-slate-400/50 rounded-full absolute bottom-4 blur-sm animate-[fade-out_2s_ease-out_forwards_0.5s]" />
                <div className="w-16 h-3 bg-slate-500/40 rounded-full absolute bottom-8 blur-sm animate-[fade-out_1.5s_ease-out_forwards_0.8s]" />
            </div>

            <h2 className="text-3xl font-bold text-slate-700 mb-2 animate-in slide-in-from-bottom-2 duration-700">Released.</h2>
            <p className="text-slate-500 animate-in slide-in-from-bottom-4 duration-700 delay-100 max-w-xs mx-auto text-lg">
                Your worry has turned to ash. <br/> It cannot hurt you now.
            </p>
            <p className="text-emerald-500 font-bold mt-2 animate-in slide-in-from-bottom-5 duration-700 delay-200">+50 Points</p>
            
            <button 
                onClick={() => setIsAshes(false)}
                className="mt-10 px-8 py-4 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-full font-bold text-lg transition-all animate-in fade-in duration-1000 delay-500 shadow-sm active:scale-95"
            >
                Start Fresh
            </button>
        </div>
      )
  }

  return (
    <div className="flex flex-col h-full p-6 max-w-lg mx-auto w-full overflow-y-auto overflow-x-hidden relative">
      <h2 className="text-2xl font-bold text-slate-700 mb-2 animate-[fadeIn_0.5s_ease-out]">Worry Dump</h2>
      <p className="text-slate-500 mb-6 text-sm animate-[fadeIn_0.6s_ease-out]">
        Write it down. Then, we will burn it together. Watch it disappear.
      </p>

      {/* Paper Container */}
      <div className="relative flex-1 mb-4 w-full min-h-[300px] z-10 perspective-[1000px]">
        {/* Fire/Particle Overlay */}
        {isBurning && (
             <div className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-t from-orange-600/40 via-transparent to-transparent animate-pulse" />
                 {smoke.map((p) => (
                    <div 
                        key={`smoke-${p.id}`}
                        className="absolute bg-slate-800 rounded-full blur-md opacity-0"
                        style={{
                            left: p.left,
                            bottom: '-20px',
                            width: p.size,
                            height: p.size,
                            animation: `ashFloat ${p.duration} ease-out forwards ${p.delay}`,
                            '--tx': `${Math.random() * 60 - 30}px`,
                            '--rot': '0deg'
                        } as React.CSSProperties}
                    />
                 ))}
                 {embers.map((p) => (
                    <div 
                        key={`ember-${p.id}`}
                        className="absolute bg-gradient-to-t from-yellow-300 to-red-500 w-1 h-1 rounded-full shadow-[0_0_4px_#f97316]"
                        style={{
                            left: p.left,
                            bottom: '0',
                            width: p.size,
                            height: p.size,
                            opacity: 0,
                            animation: `sparkFloat ${p.duration} ease-out infinite ${p.delay}`
                        } as React.CSSProperties}
                    />
                 ))}
                 <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 flex items-end justify-center">
                    <div className="text-orange-500/90 animate-[fireFlicker_0.2s_infinite_alternate] transform origin-bottom scale-[4] blur-[3px] absolute bottom-0">
                        <Flame size={120} fill="#f97316" stroke="none" />
                    </div>
                    <div className="text-red-600/80 animate-[fireFlicker_0.3s_infinite_alternate_reverse] transform origin-bottom scale-[3.5] blur-[2px] absolute bottom-2">
                        <Flame size={110} fill="#dc2626" stroke="none" />
                    </div>
                    <div className="text-yellow-400/90 animate-[fireFlicker_0.25s_infinite_linear] transform origin-bottom scale-[2.5] blur-[1px] absolute bottom-4">
                        <Flame size={90} fill="#facc15" stroke="none" />
                    </div>
                    <div className="text-white/90 animate-[fireFlicker_0.15s_infinite_alternate] transform origin-bottom scale-[1.5] absolute bottom-6">
                        <Flame size={60} fill="white" stroke="none" />
                    </div>
                 </div>
             </div>
        )}

        <textarea
          className={`w-full h-full bg-[#fffcf0] p-6 rounded-2xl shadow-md border border-stone-200 focus:ring-2 focus:ring-orange-200 focus:outline-none resize-none text-slate-700 placeholder:text-slate-300 font-handwriting text-xl leading-[2.5rem] transition-all duration-[2500ms] ${isBurning ? 'animate-[burnPaper_2.5s_forwards] mix-blend-multiply' : 'animate-[slideUp_0.4s_ease-out_0.1s_both]'}`}
          placeholder="I am worried about..."
          style={{ 
            backgroundImage: 'linear-gradient(transparent calc(100% - 1px), #d6d3d1 calc(100% - 1px))', 
            backgroundSize: '100% 2.5rem', 
            backgroundPosition: '0 12px',
            backgroundAttachment: 'local'
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isBurning}
        />
      </div>

      <div className="flex items-center gap-4 animate-[slideUp_0.4s_ease-out_0.2s_both] shrink-0 z-20">
        <button
            onClick={handleBurn}
            disabled={!text.trim() || isBurning}
            className={`flex-1 py-4 rounded-xl font-bold text-lg shadow-md transition-all flex items-center justify-center gap-2 ${
            text.trim() && !isBurning
                ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-orange-200 transform hover:scale-[1.02] active:scale-95'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
        >
            <Flame size={24} className={isBurning ? 'animate-bounce' : ''} />
            {isBurning ? 'Incinerate Worry' : 'Burn This Worry'}
        </button>
      </div>

      <div className="absolute bottom-28 right-4 z-30 animate-[fadeIn_1s_ease-out_0.5s_both] pointer-events-none">
         <div className="w-36 h-36 rounded-full border-4 border-white/80 shadow-2xl overflow-hidden relative bg-slate-200">
             <video 
                src="https://res.cloudinary.com/df8ozhldl/video/upload/v1770691170/Firefly_Animate_her_tapping_her_fingers_together_mischievously._960832_iqmhjs.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover scale-125 translate-y-3" 
             />
             <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] pointer-events-none"></div>
         </div>
      </div>

    </div>
  );
};