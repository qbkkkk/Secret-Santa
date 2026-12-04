import React, { useState, useEffect, useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import {
  Sparkles as SparklesIcon,
  Gift,
  Search,
  Plus,
  Trash2,
  ExternalLink,
  Volume2,
  VolumeX,
  Music,
  ChevronLeft,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const SYMBOLS_DATA = [
  { id: 'gold_star', name: 'Золота зірка', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]">
      <polygon points="50,5 64,36 98,36 70,57 81,91 50,70 19,91 30,57 2,36 36,36" fill="currentColor" stroke="#fef3c7" strokeWidth="2"/>
    </svg>
  )},
  { id: 'red_flower', name: 'Червона квітка', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]">
      <circle cx="50" cy="50" r="14" fill="#fbbf24"/>
      <path d="M50 20 C40 5, 20 20, 36 36 C20 40, 5 60, 20 76 C36 70, 40 90, 50 80 C60 90, 64 70, 80 76 C95 60, 80 40, 64 36 C80 20, 60 5, 50 20 Z" fill="currentColor" opacity="0.9"/>
    </svg>
  )},
  { id: 'christmas_tree', name: 'Новорічна ялинка', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]">
      <polygon points="50,10 20,45 35,45 15,75 40,75 40,90 60,90 60,75 85,75 65,45 80,45" fill="currentColor"/>
      <circle cx="50" cy="10" r="4" fill="#fbbf24"/>
    </svg>
  )},
  { id: 'reindeer', name: 'Олень', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-amber-200 drop-shadow-[0_0_8px_rgba(253,230,138,0.5)]">
      <path d="M30 20 Q40 10 35 35 T50 40 Q60 10 70 20 T65 35 Q80 45 65 60 T50 90 Q35 75 35 60 T20 45 Z" fill="currentColor"/>
      <circle cx="50" cy="55" r="5" fill="#ef4444"/>
    </svg>
  )},
  { id: 'snowflake', name: 'Сніжинка', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-sky-200 drop-shadow-[0_0_8px_rgba(186,230,253,0.7)]">
      <path d="M50 5 V95 M5 50 H95 M18 18 L82 82 M18 82 L82 18" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
      <circle cx="50" cy="50" r="10" fill="currentColor"/>
    </svg>
  )},
  { id: 'moon_stars', name: 'Місяць із зірками', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-amber-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.6)]">
      <path d="M60 15 A35 35 0 1 0 85 70 A40 40 0 1 1 60 15 Z" fill="currentColor"/>
      <polygon points="25,20 28,28 36,28 30,33 32,41 25,36 18,41 20,33 14,28 22,28" fill="#fef3c7"/>
    </svg>
  )},
  { id: 'gift_box', name: 'Подарунок', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-rose-400 drop-shadow-[0_0_8px_rgba(251,113,133,0.6)]">
      <rect x="20" y="40" width="60" height="50" rx="4" fill="currentColor"/>
      <rect x="15" y="28" width="70" height="15" rx="3" fill="#fb7185"/>
      <path d="M50 28 V90 M20 62 H80" stroke="#fef3c7" strokeWidth="8"/>
      <path d="M35 15 C20 15 25 28 50 28 C75 28 80 15 65 15 Q50 15 50 28 Z" fill="#fef3c7"/>
    </svg>
  )},
  { id: 'jingle_bell', name: 'Дзвіночок', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.7)]">
      <path d="M50 15 C30 15 25 45 20 65 H80 C75 45 70 15 50 15 Z" fill="currentColor"/>
      <circle cx="50" cy="75" r="10" fill="#d97706"/>
      <rect x="15" y="65" width="70" height="8" rx="4" fill="#fef08a"/>
    </svg>
  )},
  { id: 'gingerbread', name: 'Пряник', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-amber-700 drop-shadow-[0_0_8px_rgba(180,83,9,0.5)]">
      <circle cx="50" cy="30" r="18" fill="currentColor"/>
      <path d="M35 45 H65 V70 L78 90 H60 L50 75 L40 90 H22 L35 70 Z" fill="currentColor"/>
      <circle cx="44" cy="26" r="3" fill="#fff"/>
      <circle cx="56" cy="26" r="3" fill="#fff"/>
      <path d="M45 34 Q50 38 55 34" stroke="#ef4444" strokeWidth="2" fill="none"/>
    </svg>
  )},
  { id: 'bauble', name: 'Новорічна кулька', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-red-600 drop-shadow-[0_0_8px_rgba(220,38,38,0.7)]">
      <rect x="44" y="10" width="12" height="10" fill="#d97706" rx="2"/>
      <circle cx="50" cy="58" r="36" fill="currentColor"/>
      <path d="M20 50 Q50 70 80 50" stroke="#fef3c7" strokeWidth="4" fill="none"/>
    </svg>
  )},
  { id: 'fireworks', name: 'Феєрверк', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-purple-400 drop-shadow-[0_0_8px_rgba(192,132,252,0.7)]">
      <path d="M50 10 V90 M10 50 H90 M22 22 L78 78 M22 78 L78 22" stroke="currentColor" strokeWidth="4" strokeDasharray="6 4"/>
      <circle cx="50" cy="50" r="8" fill="#f43f5e"/>
    </svg>
  )},
  { id: 'golden_flower', name: 'Золота квітка', svg: (
    <svg viewBox="0 0 100 100" className="w-12 h-12 text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]">
      <circle cx="50" cy="50" r="12" fill="#78350f"/>
      <path d="M50 10 C42 30 42 30 20 20 C30 42 30 42 10 50 C30 58 30 58 20 80 C42 70 42 70 50 90 C58 70 58 70 80 80 C70 58 70 58 90 50 C70 42 70 42 80 20 C58 30 58 30 50 10 Z" fill="currentColor"/>
    </svg>
  )}
];

const PARTICIPANTS = [
  'Ірина', 'Тетяна', 'Людмила', 'Володимир', 'Лілія', 'Діана',
  'Даша', 'Валерія', 'Максим', 'Наталка', 'Світлана', 'Валентина'
];

function AnimatedChristmasTree() {
  const treeRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (treeRef.current) {
      treeRef.current.rotation.y = Math.sin(t * 0.2) * 0.15;
      treeRef.current.position.y = Math.sin(t * 0.5) * 0.1 - 1.2;
    }
  });

  const ornaments = useMemo(() => {
    const items = [];
    const colors = ['#ef4444', '#fbbf24', '#e11d48', '#f59e0b', '#ffffff'];
    for (let i = 0; i < 45; i++) {
      const y = (Math.random() * 3.5) - 1.5;
      const radius = (2 - (y + 1.5) * 0.45) * 0.85;
      const angle = Math.random() * Math.PI * 2;
      items.push({
        position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 0.08 + Math.random() * 0.06
      });
    }
    return items;
  }, []);

  return (
    <group ref={treeRef} position={[0, -1.2, 0]}>
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.2, 0.3, 1.2, 16]} />
        <meshStandardMaterial color="#2d1810" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <coneGeometry args={[2.2, 1.6, 32]} />
        <meshStandardMaterial color="#064e3b" roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <coneGeometry args={[1.7, 1.4, 32]} />
        <meshStandardMaterial color="#047857" roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <coneGeometry args={[1.2, 1.2, 32]} />
        <meshStandardMaterial color="#059669" roughness={0.3} metalness={0.1} />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <coneGeometry args={[0.7, 1.0, 32]} />
        <meshStandardMaterial color="#10b981" roughness={0.3} metalness={0.1} />
      </mesh>
      <group position={[0, 3.05, 0]}>
        <mesh>
          <octahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={2} />
        </mesh>
        <pointLight color="#fbbf24" intensity={3} distance={5} />
      </group>
      {ornaments.map((item, idx) => (
        <mesh key={idx} position={item.position}>
          <sphereGeometry args={[item.size, 16, 16]} />
          <meshStandardMaterial
            color={item.color}
            roughness={0.2}
            metalness={0.8}
            emissive={item.color}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
      <Sparkles count={60} scale={4} size={3} speed={0.4} color="#fef08a" />
    </group>
  );
}

export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [findStep, setFindStep] = useState(1);
  const [selectedName, setSelectedName] = useState('');
  const [selectedSymbolId, setSelectedSymbolId] = useState('');
  const [wishlistItems, setWishlistItems] = useState([]);
  const [newItemText, setNewItemText] = useState('');
  const [newItemLink, setNewItemLink] = useState('');
  const [newItemPriority, setNewItemPriority] = useState('medium');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showErrorAnimation, setShowErrorAnimation] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [audioVolume, setAudioVolume] = useState(0.4);
  const audioRef = useRef(null);

  const shuffledNames = useMemo(() => [...PARTICIPANTS].sort(() => Math.random() - 0.5), [activeModal]);
  const shuffledSymbols = useMemo(() => [...SYMBOLS_DATA].sort(() => Math.random() - 0.5), [findStep]);

  useEffect(() => {
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/11/22/audio_febc508520.mp3?filename=christmas-magic-127177.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = audioVolume;
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlayingMusic) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlayingMusic(!isPlayingMusic);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setAudioVolume(val);
    if (audioRef.current) audioRef.current.volume = val;
  };

  const playSoundEffect = (type) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'click') {
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } else if (type === 'success') {
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.setValueAtTime(110, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {}
  };

  const fetchWishlist = async (name) => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      if (!SUPABASE_URL) {
        const local = localStorage.getItem(`wishlist_${name}`);
        setWishlistItems(local ? JSON.parse(local) : []);
        setIsLoading(false);
        return;
      }

      const res = await fetch(`${SUPABASE_URL}/rest/v1/wishlists?participant_name=eq.${encodeURIComponent(name)}`, {
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
        }
      });
      const data = await res.json();
      if (data && data.length > 0) {
        setWishlistItems(data[0].items || []);
      } else {
        setWishlistItems([]);
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Помилка завантаження даних.');
    } finally {
      setIsLoading(false);
    }
  };

  const saveWishlist = async (updatedItems) => {
    setWishlistItems(updatedItems);
    if (!SUPABASE_URL) {
      localStorage.setItem(`wishlist_${selectedName}`, JSON.stringify(updatedItems));
      return;
    }

    try {
      await fetch(`${SUPABASE_URL}/rest/v1/wishlists`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify({
          participant_name: selectedName,
          items: updatedItems,
          updated_at: new Date().toISOString()
        })
      });
    } catch (err) {
      console.error('Save error:', err);
    }
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    playSoundEffect('click');
    const newItem = {
      id: Date.now().toString(),
      text: newItemText.trim(),
      link: newItemLink.trim(),
      priority: newItemPriority
    };
    const updated = [...wishlistItems, newItem];
    saveWishlist(updated);
    setNewItemText('');
    setNewItemLink('');
  };

  const handleRemoveItem = (id) => {
    playSoundEffect('click');
    const updated = wishlistItems.filter(item => item.id !== id);
    saveWishlist(updated);
  };

  const handleVerifySymbol = async (symbolId) => {
    setSelectedSymbolId(symbolId);
    setIsLoading(true);
    setErrorMessage('');
    setShowErrorAnimation(false);

    try {
      if (!SUPABASE_URL) {
        const localValidationMap = {
          'Ірина': 'gold_star', 'Тетяна': 'red_flower', 'Людмила': 'christmas_tree',
          'Володимир': 'reindeer', 'Лілія': 'snowflake', 'Діана': 'moon_stars',
          'Даша': 'gift_box', 'Валерія': 'jingle_bell', 'Максим': 'gingerbread',
          'Наталка': 'bauble', 'Світлана': 'fireworks', 'Валентина': 'golden_flower'
        };

        if (localValidationMap[selectedName] === symbolId) {
          playSoundEffect('success');
          await fetchWishlist(selectedName);
          setFindStep(3);
        } else {
          playSoundEffect('error');
          setShowErrorAnimation(true);
          setErrorMessage('Символ не відповідає обраному учасникові!');
        }
        setIsLoading(false);
        return;
      }

      const res = await fetch(`${SUPABASE_URL}/functions/v1/verify-symbol`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({ name: selectedName, symbolId })
      });

      const data = await res.json();
      if (data.success) {
        playSoundEffect('success');
        setWishlistItems(data.wishlist || []);
        setFindStep(3);
      } else {
        playSoundEffect('error');
        setShowErrorAnimation(true);
        setErrorMessage('Невірний символ! Перевірте символ на вашому квитку.');
      }
    } catch (err) {
      playSoundEffect('error');
      setShowErrorAnimation(true);
      setErrorMessage('Помилка сервера під час перевірки.');
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    playSoundEffect('click');
    setActiveModal(null);
    setFindStep(1);
    setSelectedName('');
    setSelectedSymbolId('');
    setErrorMessage('');
    setShowErrorAnimation(false);
  };

  return (
    <div className="relative min-h-screen bg-[#06140e] text-amber-50 font-sans overflow-x-hidden selection:bg-amber-500/30">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#fef08a" />
          <directionalLight position={[-5, 5, 5]} intensity={0.8} color="#10b981" />
          <Suspense fallback={null}>
            <AnimatedChristmasTree />
          </Suspense>
        </Canvas>
        <div className="absolute inset-0 bg-gradient-to-t from-[#06140e] via-transparent to-[#06140e]/80" />
      </div>

      <header className="relative z-10 container mx-auto px-4 py-6 flex items-center justify-between border-b border-emerald-900/40 backdrop-blur-md bg-[#06140e]/40">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <svg className="w-8 h-8 text-amber-400" viewBox="0 0 40 40" fill="currentColor">
              <path d="M20 0 L40 20 L20 40 L0 20 Z" opacity="0.3"/>
              <path d="M20 5 L35 20 L20 35 L5 20 Z" />
            </svg>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-widest text-lg leading-none bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent">
                INTERDESIGN
              </span>
              <span className="text-[10px] tracking-[0.2em] text-emerald-400 uppercase font-medium">
                Secret Santa 2026
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-emerald-950/60 border border-emerald-800/50 rounded-full px-4 py-1.5 shadow-lg backdrop-blur-md">
          <button
            onClick={toggleMusic}
            className="text-amber-300 hover:text-amber-100 transition transform hover:scale-110"
            title={isPlayingMusic ? "Вимкнути музику" : "Увімкнути Wham! - Last Christmas"}
          >
            {isPlayingMusic ? <Volume2 className="w-5 h-5 text-amber-400 animate-pulse" /> : <VolumeX className="w-5 h-5 text-emerald-600" />}
          </button>
          <div className="hidden sm:flex items-center gap-2">
            <Music className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs text-emerald-200 font-medium">Wham! - Last Christmas</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={audioVolume}
              onChange={handleVolumeChange}
              className="w-16 h-1 accent-amber-400 bg-emerald-900 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-12 md:py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-amber-500/30 text-amber-300 text-xs tracking-wider uppercase mb-6 shadow-inner backdrop-blur-md">
          <SparklesIcon className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          Магічний простір подарунків
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-slate-100 max-w-4xl drop-shadow-md">
          Таємний Санта <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent">Interdesign</span>
        </h1>

        <p className="mt-4 text-base md:text-lg text-emerald-200/80 max-w-2xl font-light">
          Паперове жеребкування вже відбулося. Залиште свої новорічні бажання або таємно дізнайтеся, що хоче отримати ваш колега!
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-5 w-full max-w-md justify-center">
          <button
            onClick={() => { playSoundEffect('click'); setActiveModal('create'); }}
            className="group relative px-8 py-4 rounded-xl font-medium text-emerald-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 shadow-[0_0_25px_rgba(251,191,36,0.4)] hover:shadow-[0_0_35px_rgba(251,191,36,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <Gift className="w-5 h-5 text-emerald-950" />
            <span className="relative font-semibold text-base">Створити свій вішліст</span>
          </button>

          <button
            onClick={() => { playSoundEffect('click'); setActiveModal('find'); setFindStep(1); }}
            className="group px-8 py-4 rounded-xl font-medium text-amber-200 bg-emerald-950/80 border border-emerald-700/60 hover:border-amber-400/60 shadow-lg hover:bg-emerald-900/60 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-3"
          >
            <Search className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="text-base font-semibold">Знайти вішліст</span>
          </button>
        </div>
      </main>

      {activeModal === 'create' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#091f17]/95 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-2xl text-left max-h-[90vh] flex flex-col">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 text-emerald-400 hover:text-amber-300 rounded-lg hover:bg-emerald-900/40 transition"
            >
              <X className="w-6 h-6" />
            </button>

            {!selectedName ? (
              <div>
                <h2 className="text-2xl font-serif font-bold text-amber-300 mb-2">Оберіть своє ім’я</h2>
                <p className="text-sm text-emerald-300/70 mb-6">Виберіть себе зі списку учасників для редагування списку побажань.</p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {shuffledNames.map((name) => (
                    <button
                      key={name}
                      onClick={async () => {
                        playSoundEffect('click');
                        setSelectedName(name);
                        await fetchWishlist(name);
                      }}
                      className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800/60 hover:border-amber-400 text-amber-100 font-medium text-center hover:bg-emerald-900/70 transition transform hover:-translate-y-0.5"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full overflow-hidden">
                <div className="flex items-center justify-between border-b border-emerald-800/60 pb-4 mb-4">
                  <div>
                    <span className="text-xs text-amber-400 uppercase tracking-widest font-semibold">Вішліст учасника</span>
                    <h2 className="text-2xl font-serif font-bold text-amber-100">{selectedName}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedName('')}
                    className="text-xs text-emerald-400 hover:text-amber-300 underline"
                  >
                    Змінити ім’я
                  </button>
                </div>

                <form onSubmit={handleAddItem} className="flex flex-col gap-3 mb-6 bg-emerald-950/50 p-4 rounded-xl border border-emerald-800/40">
                  <input
                    type="text"
                    placeholder="Що б ви хотіли отримати? (наприклад: Книга, Настільна гра)"
                    value={newItemText}
                    onChange={(e) => setNewItemText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-emerald-900/40 border border-emerald-700/50 text-amber-100 placeholder-emerald-500/70 focus:outline-none focus:border-amber-400"
                    required
                  />
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="url"
                      placeholder="Посилання на товар (необов’язково)"
                      value={newItemLink}
                      onChange={(e) => setNewItemLink(e.target.value)}
                      className="flex-1 px-4 py-2 rounded-lg bg-emerald-900/40 border border-emerald-700/50 text-amber-100 placeholder-emerald-500/70 text-sm focus:outline-none focus:border-amber-400"
                    />
                    <select
                      value={newItemPriority}
                      onChange={(e) => setNewItemPriority(e.target.value)}
                      className="px-3 py-2 rounded-lg bg-emerald-900/60 border border-emerald-700/50 text-amber-200 text-sm focus:outline-none"
                    >
                      <option value="high">🔥 Дуже хочу</option>
                      <option value="medium">✨ Буду рад(а)</option>
                      <option value="low">💡 Як варіант</option>
                    </select>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-sm flex items-center justify-center gap-1.5 transition shadow"
                    >
                      <Plus className="w-4 h-4" /> Додати
                    </button>
                  </div>
                </form>

                <div className="flex-1 overflow-y-auto pr-1 space-y-3">
                  {isLoading ? (
                    <div className="flex items-center justify-center py-10 text-emerald-400 gap-2">
                      <Loader2 className="w-6 h-6 animate-spin" /> Завантаження бажань...
                    </div>
                  ) : wishlistItems.length === 0 ? (
                    <div className="text-center py-8 text-emerald-400/60 text-sm border border-dashed border-emerald-800/40 rounded-xl">
                      Ваш список поки порожній. Додайте перше бажання вище!
                    </div>
                  ) : (
                    wishlistItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 rounded-xl bg-emerald-950/80 border border-emerald-800/60 hover:border-emerald-700 transition">
                        <div className="flex flex-col gap-1 pr-4">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-amber-100">{item.text}</span>
                            {item.priority === 'high' && <span className="text-xs px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">🔥 Дуже хочу</span>}
                          </div>
                          {item.link && (
                            <a href={item.link} target="_blank" rel="noreferrer" className="text-xs text-amber-400 hover:underline flex items-center gap-1">
                              Переглянути посилання <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-2 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded-lg transition"
                          title="Видалити"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeModal === 'find' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#091f17]/95 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-2xl text-left max-h-[90vh] flex flex-col">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 text-emerald-400 hover:text-amber-300 rounded-lg hover:bg-emerald-900/40 transition"
            >
              <X className="w-6 h-6" />
            </button>

            {findStep === 1 && (
              <div>
                <div className="mb-6">
                  <span className="text-xs font-semibold text-amber-400 tracking-widest uppercase">Крок 1 з 2</span>
                  <h2 className="text-2xl font-serif font-bold text-amber-100">Кому ви готуєте подарунок?</h2>
                  <p className="text-sm text-emerald-300/70 mt-1">Оберіть ім’я колеги зі списку.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {shuffledNames.map((name) => (
                    <button
                      key={name}
                      onClick={() => {
                        playSoundEffect('click');
                        setSelectedName(name);
                        setFindStep(2);
                      }}
                      className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800/60 hover:border-amber-400 text-amber-100 font-medium text-center hover:bg-emerald-900/70 transition transform hover:-translate-y-0.5"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {findStep === 2 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={() => setFindStep(1)}
                    className="flex items-center gap-1 text-xs text-emerald-400 hover:text-amber-300"
                  >
                    <ChevronLeft className="w-4 h-4" /> Назад до вибору імені
                  </button>
                  <span className="text-xs font-semibold text-amber-400 tracking-widest uppercase">Крок 2 з 2</span>
                </div>

                <div className="mb-6">
                  <h2 className="text-2xl font-serif font-bold text-amber-100">Вкажіть символ із квитка</h2>
                  <p className="text-sm text-emerald-300/70 mt-1">
                    Оберіть графічний символ, що зображений на паперовому квитку <strong className="text-amber-300">{selectedName}</strong>.
                  </p>
                </div>

                {errorMessage && (
                  <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 ${showErrorAnimation ? 'bg-rose-950/80 border-rose-600 text-rose-200 animate-bounce' : 'bg-rose-950/40 border-rose-800 text-rose-300'}`}>
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    <span className="text-sm">{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                  {shuffledSymbols.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleVerifySymbol(item.id)}
                      disabled={isLoading}
                      className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800/60 hover:border-amber-400 flex flex-col items-center justify-center gap-2 hover:bg-emerald-900/80 transition transform hover:scale-105 group"
                    >
                      <div className="group-hover:scale-110 transition-transform">
                        {item.svg}
                      </div>
                      <span className="text-[11px] text-emerald-200/80 font-medium text-center">{item.name}</span>
                    </button>
                  ))}
                </div>

                {isLoading && (
                  <div className="mt-4 text-center text-sm text-amber-300 flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Перевірка символу...
                  </div>
                )}
              </div>
            )}

            {findStep === 3 && (
              <div className="flex flex-col h-full overflow-hidden">
                <div className="flex items-center justify-between border-b border-emerald-800/60 pb-4 mb-4">
                  <div>
                    <span className="text-xs text-amber-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Символ підтверджено
                    </span>
                    <h2 className="text-2xl font-serif font-bold text-amber-100">Вішліст: {selectedName}</h2>
                  </div>
                  <button
                    onClick={() => setFindStep(1)}
                    className="text-xs text-emerald-400 hover:text-amber-300 underline"
                  >
                    Шукати іншого
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto pr-1 space-y-3">
                  {wishlistItems.length === 0 ? (
                    <div className="text-center py-12 text-emerald-300/70 border border-dashed border-emerald-800/40 rounded-xl">
                      Учасник <strong className="text-amber-300">{selectedName}</strong> ще не додав(ла) побажань до свого списку.
                    </div>
                  ) : (
                    wishlistItems.map((item) => (
                      <div key={item.id} className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-amber-100 text-lg">{item.text}</span>
                          {item.priority === 'high' && <span className="text-xs px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-medium">🔥 Дуже хоче</span>}
                        </div>
                        {item.link && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-amber-400 hover:underline pt-1"
                          >
                            Відкрити посилання на подарунок <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="relative z-10 border-t border-emerald-900/40 py-8 text-center text-xs text-emerald-400/60 backdrop-blur-md bg-[#06140e]/60">
        <p>© 2026 INTERDESIGN. Усі права захищено. Магічного Нового Року!</p>
      </footer>
    </div>
  );
}
