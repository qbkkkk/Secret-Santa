import React, { useState, useRef, useMemo, useEffect, Suspense } from 'react';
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

const PARTICIPANT_SYMBOLS = {
  'Ірина': 'gold_star',
  'Тетяна': 'red_flower',
  'Людмила': 'christmas_tree',
  'Володимир': 'reindeer',
  'Лілія': 'snowflake',
  'Діана': 'moon_stars',
  'Даша': 'gift_box',
  'Валерія': 'jingle_bell',
  'Максим': 'gingerbread',
  'Наталка': 'bauble',
  'Світлана': 'fireworks',
  'Валентина': 'golden_flower'
};

const GIFT_IDEAS = [
  "Подарунковий сертифікат у книгарню",
  "Термочашка або термос",
  "Настільна гра для компанії",
  "Плед для затишних вечорів",
  "Ароматична свічка",
  "Набір якісного чаю",
  "Набір кави або какао",
  "Горнятко з цікавим дизайном",
  "Пляшка для води",
  "Павербанк",
  "Бездротова зарядка",
  "Підставка для телефона",
  "Органайзер для робочого столу",
  "Настільна лампа",
  "Блокнот або планер",
  "Красивий набір ручок",
  "Книга улюбленого жанру",
  "Пазл або головоломка",
  "Міні-конструктор",
  "Набір для творчості",
  "Скетчбук і маркери",
  "Настільний календар",
  "М'які домашні шкарпетки",
  "Теплі рукавички",
  "Шарф або баф",
  "Компактна парасоля",
  "Косметичка або несесер",
  "Дорожній органайзер",
  "Еко-торба для покупок",
  "Стильний брелок",
  "Картхолдер",
  "Гаманець",
  "Обкладинка для документів",
  "Набір доглядової косметики",
  "Крем для рук і бальзам для губ",
  "Маска для сну",
  "Набір для ванни",
  "Масажер для шиї або рук",
  "Аромадифузор для дому",
  "Декоративна подушка",
  "Невелика кімнатна рослина",
  "Набір спецій",
  "Цікавий соус або гастронабір",
  "Шоколадний набір",
  "Набір меду або джему",
  "Печиво з передбаченнями",
  "Подарункова коробка солодощів",
  "Френч-прес або заварник",
  "Форма для випічки",
  "Кухонний таймер",
  "Контейнер для ланчу",
  "Міні-колонка Bluetooth",
  "Навушники",
  "Килимок для миші",
  "Підставка для ноутбука",
  "USB-хаб",
  "Кабель або набір перехідників",
  "Набір для догляду за взуттям",
  "Квиток у кіно або театр",
  "Сертифікат на каву та десерт",
  "Похід у боулінг або на майстер-клас",
  "Набір для пікніка",
  "Фотоальбом або рамка для фото",
  "Набір ялинкових прикрас",
  "Святкова гірлянда",
  "Міні-проєктор зоряного неба",
  "Кишенькова настільна гра",
  "Підписка на сервіс або застосунок"
];

function SnowParticles({ count = 260, reducedMotion = false }) {
  const pointsRef = useRef();
  const cursorRef = useRef({ x: 0, y: 0, active: false });

  const { positions, speeds, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const velocity = new Float32Array(count * 2);

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 10;
      pos[i3 + 1] = Math.random() * 8 - 2;
      pos[i3 + 2] = (Math.random() - 0.5) * 8;
      spd[i] = 0.25 + Math.random() * 0.55;
    }

    return { positions: pos, speeds: spd, velocities: velocity };
  }, [count]);

  useEffect(() => {
    const handlePointerMove = (event) => {
      cursorRef.current.x = (event.clientX / window.innerWidth - 0.5) * 10;
      cursorRef.current.y = (0.5 - event.clientY / window.innerHeight) * 5;
      cursorRef.current.active = true;
    };

    const handlePointerLeave = () => {
      cursorRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;

    const attr = pointsRef.current.geometry.attributes.position;
    const t = state.clock.getElapsedTime();
    const cursor = cursorRef.current;
    const radius = 1.35;
    const damping = Math.pow(0.9, delta * 60);

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const i2 = i * 2;

      if (cursor.active) {
        const dx = attr.array[i3] - cursor.x;
        const dy = attr.array[i3 + 1] - cursor.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0.001 && distance < radius) {
          const force = (1 - distance / radius) * delta * 5;
          velocities[i2] += (dx / distance) * force;
          velocities[i2 + 1] += (dy / distance) * force;
        }
      }

      velocities[i2] *= damping;
      velocities[i2 + 1] *= damping;
      attr.array[i3] += velocities[i2] * delta;
      attr.array[i3 + 1] -= speeds[i] * delta * 1.4;
      attr.array[i3 + 1] += velocities[i2 + 1] * delta;
      attr.array[i3] += Math.sin(t * 0.6 + i) * delta * 0.12;

      if (attr.array[i3 + 1] < -3.5) {
        attr.array[i3 + 1] = 4.5;
        attr.array[i3] = (Math.random() - 0.5) * 10;
        velocities[i2] = 0;
        velocities[i2 + 1] = 0;
      }
    }

    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#fef9c3"
        size={0.055}
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  );
}

function AnimatedChristmasTree() {
  const treeRef = useRef();
  const garlandMaterials = useRef([]);
  const layerRefs = useRef([]);
  const bulbRefs = useRef([]);
  const ornamentRefs = useRef([]);
  const starRef = useRef();

  const layers = useMemo(() => [
    { y: -0.55, radius: 1.28, height: 1.28, color: "#075b3b", rotation: 0.12 },
    { y: 0.12, radius: 1.04, height: 1.22, color: "#0b7549", rotation: 0.38 },
    { y: 0.78, radius: 0.78, height: 1.12, color: "#087044", rotation: 0.08 },
    { y: 1.38, radius: 0.54, height: 0.98, color: "#15945c", rotation: 0.42 },
    { y: 1.9, radius: 0.31, height: 0.82, color: "#0b603e", rotation: 0.16 }
  ], []);

  const garland = useMemo(() => Array.from({ length: 72 }, (_, index) => {
    const progress = index / 71;
    const angle = progress * Math.PI * 2 * 4.8;
    const y = -1.05 + progress * 3.35;
    const radius = 1.12 - progress * 0.88;
    return {
      position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
      phase: index * 0.47
    };
  }), []);

  const ornaments = useMemo(() => Array.from({ length: 30 }, (_, index) => {
    const progress = (index + 0.5) / 30;
    const angle = index * 2.399;
    const y = -0.82 + progress * 2.75;
    const radius = 1.04 - progress * 0.78;
    return {
      position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
      color: index % 3 === 0 ? "#f0c66e" : index % 3 === 1 ? "#fff4d6" : "#b8e3c7"
    };
  }), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const easeOut = (value) => {
      const progress = Math.max(0, Math.min(1, value));
      return 1 - Math.pow(1 - progress, 3);
    };

    if (treeRef.current) {
      treeRef.current.rotation.y = t * 0.2;
      treeRef.current.position.y = Math.sin(t * 0.42) * 0.055 - 0.82;
    }

    layerRefs.current.forEach((node, index) => {
      if (!node) return;
      const progress = easeOut((t - index * 0.24) / 0.58);
      node.scale.set(1, Math.max(0.001, progress), 1);
      node.position.y = layers[index].y - (layers[index].height * 0.5) * (1 - progress);
    });

    ornamentRefs.current.forEach((node, index) => {
      if (!node) return;
      const progress = easeOut((t - 1.68 - index * 0.027) / 0.42);
      node.scale.setScalar(Math.max(0.001, progress));
    });

    bulbRefs.current.forEach((node, index) => {
      if (!node) return;
      const progress = easeOut((t - 1.72 - index * 0.0115) / 0.34);
      node.scale.setScalar(Math.max(0.001, progress));
    });

    if (starRef.current) {
      const progress = easeOut((t - 2.25) / 0.55);
      starRef.current.scale.setScalar(Math.max(0.001, progress));
    }

    garlandMaterials.current.forEach((material, index) => {
      if (material) {
        material.emissiveIntensity = 0.35 + (Math.sin(t * 3 + (garland[index]?.phase || 0)) + 1) * 0.95;
      }
    });
  });

  return (
    <group ref={treeRef} position={[0, -0.82, 0]}>
      <mesh position={[0, -1.18, 0]}>
        <cylinderGeometry args={[0.075, 0.13, 1.15, 7]} />
        <meshStandardMaterial color="#704a2b" flatShading roughness={1} />
      </mesh>

      {layers.map((layer, index) => (
        <group
          key={index}
          ref={(node) => {
            if (node) {
              layerRefs.current[index] = node;
              node.scale.set(1, 0.001, 1);
              node.position.y = layer.y - layer.height * 0.5;
            }
          }}
          position={[0, layer.y, 0]}
          rotation={[0, layer.rotation, 0]}
        >
          <mesh>
            <coneGeometry args={[layer.radius, layer.height, 7, 1]} />
            <meshStandardMaterial
              color={layer.color}
              flatShading
              roughness={0.92}
              metalness={0.02}
              emissive={layer.color}
              emissiveIntensity={0.12}
            />
          </mesh>
          <mesh position={[0, -layer.height * 0.22, 0]} scale={[1.025, 0.94, 1.025]}>
            <coneGeometry args={[layer.radius, layer.height, 7, 1]} />
            <meshBasicMaterial color="#b9975c" wireframe transparent opacity={0.24} />
          </mesh>
        </group>
      ))}

      {garland.map((bulb, index) => (
        <mesh
          key={index}
          ref={(node) => {
            if (node) {
              bulbRefs.current[index] = node;
              node.scale.setScalar(0.001);
            }
          }}
          position={bulb.position}
        >
          <sphereGeometry args={[0.031, 8, 6]} />
          <meshStandardMaterial
            ref={(material) => { if (material) garlandMaterials.current[index] = material; }}
            color={
              index % 6 === 1 || index % 6 === 5 ? "#ff4058" :
              index % 6 === 2 || index % 6 === 4 ? "#438cff" :
              index % 6 === 0 ? "#fff1c9" : "#d8bd83"
            }
            emissive={
              index % 6 === 1 || index % 6 === 5 ? "#ff1738" :
              index % 6 === 2 || index % 6 === 4 ? "#2875ff" : "#f4d89b"
            }
            emissiveIntensity={0.8}
            roughness={0.35}
            flatShading
          />
        </mesh>
      ))}

      {ornaments.map((ornament, index) => (
        <mesh
          key={index}
          ref={(node) => {
            if (node) {
              ornamentRefs.current[index] = node;
              node.scale.setScalar(0.001);
            }
          }}
          position={ornament.position}
        >
          <octahedronGeometry args={[0.075, 0]} />
          <meshStandardMaterial
            color={ornament.color}
            emissive={ornament.color}
            emissiveIntensity={0.42}
            metalness={0.32}
            roughness={0.42}
            flatShading
          />
        </mesh>
      ))}

      <group
        ref={(node) => {
          if (node) {
            starRef.current = node;
            node.scale.setScalar(0.001);
          }
        }}
        position={[0, 2.43, 0]}
      >
        <mesh>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#f3d28a" emissive="#d4a64e" emissiveIntensity={1.5} flatShading />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]} scale={[1.7, 1.7, 1.7]}>
          <octahedronGeometry args={[0.12, 0]} />
          <meshBasicMaterial color="#fff4d8" wireframe />
        </mesh>
        <pointLight color="#f5dfb1" intensity={2.2} distance={4} />
      </group>

      <Sparkles count={88} scale={[3.8, 4.8, 3.8]} size={2.5} speed={0.32} color="#f5ead3" />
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
  const [isMusicEnabled, setIsMusicEnabled] = useState(false);
  const [showMusicHint, setShowMusicHint] = useState(true);
  const audioRef = useRef(null);
  const [giftIdeaIndex, setGiftIdeaIndex] = useState(() => Math.floor(Math.random() * GIFT_IDEAS.length));

  const shuffledNames = useMemo(() => [...PARTICIPANTS].sort(() => Math.random() - 0.5), [activeModal]);
  const shuffledSymbols = useMemo(() => [...SYMBOLS_DATA].sort(() => Math.random() - 0.5), [findStep]);

  const toggleMusic = () => {
    setShowMusicHint(false);
    playSoundEffect('click');

    const audio = audioRef.current;
    if (!audio) return;

    if (isMusicEnabled) {
      audio.pause();
      setIsMusicEnabled(false);
      return;
    }

    audio.volume = 0.65;
    audio.play()
      .then(() => setIsMusicEnabled(true))
      .catch(() => setIsMusicEnabled(false));
  };

  const refreshGiftIdea = () => {
    setGiftIdeaIndex((current) => {
      if (GIFT_IDEAS.length < 2) return current;
      let next = current;
      while (next === current) next = Math.floor(Math.random() * GIFT_IDEAS.length);
      return next;
    });
  };

  const useGiftIdea = () => {
    setNewItemText(GIFT_IDEAS[giftIdeaIndex]);
    playSoundEffect('click');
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
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      setWishlistItems([]);
      setErrorMessage('Спільне сховище не налаштоване. Зверніться до організатора — не додавайте побажання, доки синхронізацію не відновлено.');
      setIsLoading(false);
      return;
    }
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/wishlists?select=items&participant_name=eq.${encodeURIComponent(name)}&limit=1`, {
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${SUPABASE_ANON_KEY}` },
        cache: 'no-store'
      });
      if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
      const data = await res.json();
      if (data?.length) {
        setWishlistItems(data[0].items || []);
      } else {
        // One-time recovery: migrate this device's old local wishlist only when cloud has no row.
        const local = localStorage.getItem(`wishlist_${name}`);
        const localItems = local ? JSON.parse(local) : [];
        if (Array.isArray(localItems) && localItems.length) {
          const migration = await fetch(`${SUPABASE_URL}/rest/v1/wishlists?on_conflict=participant_name`, {
            method: 'POST',
            headers: {
              'apikey': SUPABASE_ANON_KEY,
              'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
              'Content-Type': 'application/json',
              'Prefer': 'resolution=merge-duplicates,return=minimal'
            },
            body: JSON.stringify({ participant_name: name, items: localItems, updated_at: new Date().toISOString() })
          });
          if (!migration.ok) throw new Error(`Wishlist migration ${migration.status}: ${await migration.text()}`);
          setWishlistItems(localItems);
        } else {
          setWishlistItems([]);
        }
      }
      return true;
    } catch (err) {
      console.error('Wishlist load error:', err);
      setWishlistItems([]);
      setErrorMessage('Не вдалося завантажити спільний вішліст. Перевірте з’єднання та спробуйте ще раз.');
      return false;
    } finally { setIsLoading(false); }
  };

  const saveWishlist = async (updatedItems) => {
    setErrorMessage('');
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      setErrorMessage('Вішліст не збережено: спільне сховище не налаштоване. Зверніться до організатора.');
      return false;
    }
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/wishlists?on_conflict=participant_name`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify({ participant_name: selectedName, items: updatedItems, updated_at: new Date().toISOString() })
      });
      if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
      setWishlistItems(updatedItems);
      return true;
    } catch (err) {
      console.error('Wishlist save error:', err);
      setErrorMessage('Не вдалося зберегти вішліст у спільній базі. Зміни не збережені — перевірте інтернет і повторіть спробу.');
      return false;
    }
  };
  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemText.trim() || isLoading) return;
    playSoundEffect('click');
    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text: newItemText.trim(),
      link: newItemLink.trim(),
      priority: newItemPriority
    };
    const updated = [...wishlistItems, newItem];
    const saved = await saveWishlist(updated);
    if (saved) { setNewItemText(''); setNewItemLink(''); }
  };

  const handleRemoveItem = async (id) => {
    if (isLoading) return;
    playSoundEffect('click');
    const updated = wishlistItems.filter(item => item.id !== id);
    await saveWishlist(updated);
  };
  const handleVerifySymbol = async (symbolId) => {
    setSelectedSymbolId(symbolId);
    setIsLoading(true);
    setErrorMessage('');
    setShowErrorAnimation(false);

    if (PARTICIPANT_SYMBOLS[selectedName] !== symbolId) {
      playSoundEffect('error');
      setShowErrorAnimation(true);
      setErrorMessage('Невірний символ! Перевірте символ на вашому квитку.');
      setIsLoading(false);
      return;
    }

    const loaded = await fetchWishlist(selectedName);
    if (loaded) {
      playSoundEffect('success');
      setFindStep(3);
    } else {
      playSoundEffect('error');
      setShowErrorAnimation(true);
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
    <div className="secret-santa-app relative min-h-screen bg-[#04110c] text-amber-50 font-sans overflow-x-hidden selection:bg-amber-500/30">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#fef08a" />
          <directionalLight position={[-5, 5, 5]} intensity={0.8} color="#10b981" />
          <Suspense fallback={null}>
            <SnowParticles count={520} />
            <AnimatedChristmasTree />
          </Suspense>
        </Canvas>
        <div className="absolute inset-0 bg-gradient-to-t from-[#06140e]/95 via-[#06140e]/15 to-[#06140e]/80" />
      </div>
      <header className="relative z-10 container mx-auto px-4 py-5 md:py-6 flex items-center justify-between border-b border-amber-300/10 backdrop-blur-xl bg-[#04110c]/55">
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

        <div className="relative flex items-center gap-3 bg-emerald-950/70 border border-amber-400/25 rounded-full px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <Music className="w-4 h-4 text-amber-300" />
          <span className="hidden sm:inline text-xs text-emerald-100 font-medium">Last Christmas</span>
          <button
            onClick={toggleMusic}
            className="relative z-10 text-amber-300 hover:text-white transition transform hover:scale-110"
            title={isMusicEnabled ? "Вимкнути звук" : "Увімкнути звук"}
            aria-label={isMusicEnabled ? "Вимкнути музику" : "Увімкнути музику"}
          >
            {isMusicEnabled ? <Volume2 className="w-5 h-5 text-amber-300 animate-pulse" /> : <VolumeX className="w-5 h-5 text-emerald-300" />}
          </button>
          {showMusicHint && (
            <div
              role="status"
              className="absolute right-0 top-full z-30 mt-3 w-56 rounded-xl border border-amber-300/45 bg-[#09251a]/95 px-3 py-2.5 text-center text-xs font-medium leading-relaxed text-amber-100 shadow-[0_10px_35px_rgba(0,0,0,0.5)] backdrop-blur-xl animate-fade-in"
            >
              <span className="absolute -top-1.5 right-3 h-3 w-3 rotate-45 border-l border-t border-amber-300/45 bg-[#09251a]" />
              <span className="relative">Натисни на іконку, щоб увімкнути звук 🎵</span>
            </div>
          )}
        </div>
        <audio
          ref={audioRef}
          src={`${import.meta.env.BASE_URL}music/wham-last-christmas.mp3`}
          loop
          preload="metadata"
          aria-hidden="true"
        />
      </header>

      <main className="hero-main relative z-10 container mx-auto px-4 py-12 md:py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-amber-500/30 text-amber-300 text-xs tracking-wider uppercase mb-6 shadow-inner backdrop-blur-md">
          <SparklesIcon className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          Магічний простір подарунків
        </div>

        <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-slate-100 max-w-4xl drop-shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
          Таємний Санта <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent">Interdesign</span>
        </h1>

        <p className="hero-description mt-4 inline-block text-base md:text-lg text-emerald-50 max-w-2xl font-medium leading-relaxed px-3 py-2 rounded-xl bg-[#03130d]/45 shadow-[0_2px_14px_rgba(0,0,0,0.35)] backdrop-blur-[2px]">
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

      <section className="how-it-works relative z-10 mx-auto w-full max-w-6xl px-4 pb-20" aria-labelledby="how-it-works-title">
        <div className="section-heading mx-auto mb-8 max-w-2xl text-center">
          <span className="section-eyebrow">Три прості кроки</span>
          <h2 id="how-it-works-title" className="mt-3 font-serif text-3xl font-bold text-amber-100 sm:text-4xl">Як працює Таємний Санта?</h2>
          <p className="mt-3 text-sm leading-relaxed text-emerald-100/65 sm:text-base">Усе вже готово для маленького святкового сюрпризу.</p>
        </div>
        <div className="steps-grid grid grid-cols-1 gap-4 md:grid-cols-3">
          <article className="step-card"><span className="step-number">01</span><div className="step-icon"><Gift className="h-6 w-6" /></div><h3>Створи вішліст</h3><p>Обери своє ім’я та додай подарунки, які хотів би отримати.</p></article>
          <article className="step-card"><span className="step-number">02</span><div className="step-icon"><Search className="h-6 w-6" /></div><h3>Знайди колегу</h3><p>Обери ім’я людини, для якої готуєш новорічний подарунок.</p></article>
          <article className="step-card"><span className="step-number">03</span><div className="step-icon"><SparklesIcon className="h-6 w-6" /></div><h3>Відкрий бажання</h3><p>Підтверди символ зі свого квитка та переглянь побажання.</p></article>
        </div>
      </section>

      {activeModal === 'create' && (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center overflow-y-auto overscroll-contain p-2 sm:p-4 bg-black/70 backdrop-blur-md animate-fade-in">
          <div className="modal-glass relative my-auto w-full max-w-2xl bg-[#071a13]/95 border border-amber-300/25 rounded-3xl p-4 sm:p-6 md:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.6)] text-left max-h-[calc(100dvh-1rem)] sm:max-h-[90vh] overflow-y-auto overscroll-contain flex flex-col">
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
                      <span className="participant-symbol">{SYMBOLS_DATA.find((symbol) => symbol.id === PARTICIPANT_SYMBOLS[name])?.svg}</span>
                      <span>{name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col min-h-0">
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

                {errorMessage && (
                  <div role="alert" className="mb-4 rounded-xl border border-rose-700/60 bg-rose-950/50 p-3 text-sm text-rose-200">
                    {errorMessage}
                  </div>
                )}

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

                <div className="mb-5 rounded-2xl border border-amber-400/25 bg-gradient-to-br from-amber-400/[0.10] via-emerald-950/80 to-emerald-950/60 p-4 shadow-[0_10px_35px_rgba(0,0,0,0.18)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-amber-200">
                      <SparklesIcon className="h-4 w-4" />
                      <span className="text-xs font-bold uppercase tracking-[0.16em]">Ідея для подарунка</span>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-emerald-300/60">Спільна добірка</span>
                  </div>
                  <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={useGiftIdea}
                      className="flex-1 rounded-xl border border-amber-300/20 bg-black/15 px-4 py-3 text-left text-sm font-medium text-amber-50 transition hover:border-amber-300/60 hover:bg-amber-300/10"
                      title="Натисніть, щоб вставити ідею в поле вішліста"
                    >
                      <span className="mr-2 text-amber-300">✦</span>{GIFT_IDEAS[giftIdeaIndex]}
                      <span className="mt-1 block text-[11px] font-normal text-emerald-200/55">Натисніть, щоб вставити в поле. Ідея не збережеться автоматично.</span>
                    </button>
                    <button
                      type="button"
                      onClick={refreshGiftIdea}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-600/60 px-4 py-3 text-xs font-semibold text-emerald-100 transition hover:border-amber-300/60 hover:bg-emerald-800/50"
                    >
                      <SparklesIcon className="h-4 w-4 text-amber-300" /> Оновити ідею
                    </button>
                  </div>
                  <p className="mt-2 text-[10px] text-emerald-200/45">У добірці {GIFT_IDEAS.length} різних варіантів для натхнення.</p>
                </div>

                <div className="flex-1 min-h-[120px] overflow-y-auto overscroll-contain pr-1 space-y-3">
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
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center overflow-y-auto overscroll-contain p-2 sm:p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="relative my-auto w-full max-w-2xl bg-[#091f17]/95 border border-amber-500/30 rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl text-left max-h-[calc(100dvh-1rem)] sm:max-h-[90vh] overflow-y-auto overscroll-contain flex flex-col">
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
              <div className="flex flex-col min-h-0 wishlist-reveal">
                <div className="gift-reveal-banner"><span className="gift-reveal-glow"><Gift className="h-7 w-7" /></span><div><span className="section-eyebrow">Маленька святкова таємниця</span><p>Бажання вже відкриті ✨</p></div></div>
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

                <div className="flex-1 min-h-[120px] overflow-y-auto overscroll-contain pr-1 space-y-3">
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
