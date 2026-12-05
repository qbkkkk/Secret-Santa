import React, { useCallback, useEffect, useRef, useState } from 'react';
import './SecretSantaFoxPet.css';

const NOTES = [
  '🎄 Не забудь заповнити вішліст!',
  '🦊 Тсс... Я знаю, хто твій Таємний Санта!',
  '❄️ Зимовий настрій активовано!',
  '🎁 Час обирати найкращий подарунок!',
  '⛄ Допоможеш доліпити сніговика?',
  '✨ INTERDESIGN SECRET SANTA 2026!',
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function FoxModel({ annoyed, running }) {
  return (
    <svg className={`sg-fox-model ${running ? 'is-running' : ''}`} viewBox="0 0 150 116" role="img" aria-label="Руде лисеня">
      <defs>
        <linearGradient id="sgFoxCoat" x1="0" y1="0" x2=".85" y2="1">
          <stop offset="0" stopColor="#ffbd7c" />
          <stop offset=".38" stopColor="#ef8547" />
          <stop offset=".78" stopColor="#d45e2d" />
          <stop offset="1" stopColor="#9f3f25" />
        </linearGradient>
        <linearGradient id="sgFoxShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d96a36" />
          <stop offset="1" stopColor="#9c3d25" />
        </linearGradient>
        <linearGradient id="sgFoxCream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset="1" stopColor="#ead9c4" />
        </linearGradient>
        <filter id="sgFoxShadow" x="-30%" y="-30%" width="160%" height="170%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <ellipse cx="73" cy="106" rx="40" ry="6" fill="#18251f" opacity=".16" filter="url(#sgFoxShadow)" />
      <g className="sg-fox-tail">
        <path d="M42 76 C12 77 7 51 19 37 C33 22 54 43 55 66 C53 76 48 80 42 76Z" fill="url(#sgFoxCoat)" />
        <path d="M18 39 C8 48 13 65 26 69 C30 59 37 55 46 58 C42 46 30 35 18 39Z" fill="url(#sgFoxCream)" />
        <path d="M19 43 Q25 38 32 43" fill="none" stroke="#fff" strokeWidth="2" opacity=".65" strokeLinecap="round" />
      </g>
      <ellipse cx="77" cy="77" rx="35" ry="25" fill="url(#sgFoxCoat)" />
      <path d="M82 59 C103 61 113 80 101 98 C88 104 73 94 72 78 C73 68 77 62 82 59Z" fill="url(#sgFoxCream)" />
      <path d="M77 67 Q91 68 97 83 Q91 94 81 91 Q73 82 77 67Z" fill="#fffdf8" />
      <g className="sg-fox-legs">
        <g className="sg-fox-leg sg-leg-a"><path d="M53 86 L50 103 Q51 109 61 108 L65 104 L63 84Z" fill="url(#sgFoxShade)" /><path d="M50 103 Q57 106 64 102 L65 107 Q59 112 51 109Z" fill="#fff3e4" /></g>
        <g className="sg-fox-leg sg-leg-b"><path d="M74 88 L73 104 Q75 110 84 108 L87 104 L84 85Z" fill="url(#sgFoxCoat)" /><path d="M73 104 Q80 107 87 103 L88 108 Q82 113 74 109Z" fill="#fff3e4" /></g>
        <g className="sg-fox-leg sg-leg-c"><path d="M97 84 L101 103 Q105 109 113 104 L113 99 L106 81Z" fill="url(#sgFoxShade)" /><path d="M101 101 Q107 105 114 99 L116 104 Q110 111 103 108Z" fill="#fff3e4" /></g>
        <g className="sg-fox-leg sg-leg-d"><path d="M112 79 L119 97 Q124 102 130 96 L129 91 L119 74Z" fill="url(#sgFoxCoat)" /><path d="M119 94 Q124 98 130 91 L133 96 Q128 104 121 101Z" fill="#fff3e4" /></g>
      </g>
      <g className="sg-fox-head">
        <path d="M47 53 L43 13 Q43 7 49 12 L69 39Z" fill="url(#sgFoxCoat)" />
        <path d="M49 32 L47 17 L63 40Z" fill="#713c2c" />
        <path d="M82 39 L103 11 Q108 7 108 15 L98 56Z" fill="url(#sgFoxCoat)" />
        <path d="M91 39 L104 17 L99 47Z" fill="#713c2c" />
        <path d="M45 48 C45 21 103 20 108 49 C112 72 96 87 76 87 C55 85 43 69 45 48Z" fill="url(#sgFoxCoat)" />
        <path d="M48 57 Q62 57 76 69 Q91 57 105 57 C101 78 89 86 76 86 C61 85 51 75 48 57Z" fill="url(#sgFoxCream)" />
        <path d="M53 60 Q64 58 73 69 M80 69 Q91 58 101 60" fill="none" stroke="#fff" strokeWidth="2" opacity=".7" strokeLinecap="round" />
        {annoyed ? (
          <g stroke="#48291f" strokeWidth="2.8" strokeLinecap="round">
            <path d="M60 48 L70 52 M91 52 L101 47" />
            <ellipse cx="66" cy="55" rx="3" ry="3.8" fill="#48291f" stroke="none" />
            <ellipse cx="95" cy="55" rx="3" ry="3.8" fill="#48291f" stroke="none" />
          </g>
        ) : (
          <g className="sg-fox-eyes">
            <ellipse cx="66" cy="53" rx="3.1" ry="4.2" fill="#38251f" />
            <ellipse cx="95" cy="53" rx="3.1" ry="4.2" fill="#38251f" />
            <circle cx="67" cy="51.5" r="1.2" fill="#fff" />
            <circle cx="96" cy="51.5" r="1.2" fill="#fff" />
          </g>
        )}
        <ellipse cx="80" cy="69" rx="4" ry="2.8" fill="#442a23" />
        <path d="M75 75 Q80 79 85 75" fill="none" stroke="#a65d4a" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M56 43 Q63 39 70 43 M89 43 Q96 39 103 43" fill="none" stroke="#ffc28f" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function CornerSnowman({ stage, onClick }) {
  return (
    <button className="sg-corner-snowman" onClick={onClick} type="button" aria-label="Доліпити сніговика" title="Доліпити сніговика">
      <svg viewBox="0 0 120 150" aria-hidden="true">
        <defs>
          <radialGradient id="sgSnow" cx=".3" cy=".2" r=".8">
            <stop offset="0" stopColor="#fff" /><stop offset=".7" stopColor="#f2f8f7" /><stop offset="1" stopColor="#c5d8d7" />
          </radialGradient>
        </defs>
        <ellipse cx="60" cy="139" rx="48" ry="9" fill="#dce9e8" opacity=".75" />
        {stage >= 1 && <g className="sg-snow-part sg-snow-base"><circle cx="60" cy="112" r="29" fill="url(#sgSnow)" stroke="#c7d9d8" strokeWidth="1.4" /><path d="M42 97 Q54 86 68 91" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g>}
        {stage >= 2 && <g className="sg-snow-part sg-snow-middle"><circle cx="60" cy="69" r="22" fill="url(#sgSnow)" stroke="#c7d9d8" strokeWidth="1.4" /><circle cx="60" cy="65" r="2.3" fill="#58625d" /><circle cx="60" cy="76" r="2.3" fill="#58625d" /><path d="M41 66 L22 56 M26 58 L22 49 M79 66 L98 55 M94 58 L98 49" stroke="#8a6245" strokeWidth="3" strokeLinecap="round" /></g>}
        {stage >= 3 && <g className="sg-snow-part sg-snow-head"><circle cx="60" cy="32" r="17" fill="url(#sgSnow)" stroke="#c7d9d8" strokeWidth="1.4" /><circle cx="54" cy="29" r="2" fill="#43504a" /><circle cx="66" cy="29" r="2" fill="#43504a" /><path d="M60 32 L46 36 L60 39Z" fill="#e77d3d" /><path d="M54 42 Q60 46 66 42" fill="none" stroke="#ad776b" strokeWidth="1.5" strokeLinecap="round" /></g>}
        {stage >= 4 && <g className="sg-snow-accessories"><path d="M42 49 Q60 56 78 49" fill="none" stroke="#b6423b" strokeWidth="7" strokeLinecap="round" /><path d="M71 51 L74 67" stroke="#b6423b" strokeWidth="6" strokeLinecap="round" /><path d="M44 16 L54 4 L72 16Z" fill="#b6423b" /><path d="M42 16 Q60 20 77 16" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><circle cx="54" cy="11" r="2.2" fill="#fff" /></g>}
      </svg>
      {stage < 4 && <span className="sg-snowman-sparkle">✦</span>}
    </button>
  );
}

export default function SecretSantaFoxPet() {
  const [position, setPosition] = useState({ x: 130, y: 230 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [action, setAction] = useState('WANDER');
  const [moving, setMoving] = useState(true);
  const [pawPrints, setPawPrints] = useState([]);
  const [notes, setNotes] = useState([]);
  const [stolenCursor, setStolenCursor] = useState(null);
  const [snowmanStage, setSnowmanStage] = useState(1);
  const [pokeCount, setPokeCount] = useState(0);
  const [speech, setSpeech] = useState('');

  const posRef = useRef({ x: 130, y: 230 });
  const targetRef = useRef({ x: 420, y: 300 });
  const mouseRef = useRef({ x: 420, y: 300 });
  const actionRef = useRef('WANDER');
  const stageRef = useRef(1);
  const notesRef = useRef([]);
  const noteIdRef = useRef(1);
  const stepRef = useRef(0);
  const lastRenderRef = useRef(0);
  const speechTimerRef = useRef(null);
  const pokeRef = useRef(0);
  const setActionSafe = useCallback((next) => {
    actionRef.current = next;
    setAction(next);
  }, []);
  const say = useCallback((message, duration = 1700) => {
    setSpeech(message);
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
    speechTimerRef.current = window.setTimeout(() => setSpeech(''), duration);
  }, []);
  const randomTarget = useCallback(() => {
    const margin = 95;
    targetRef.current = {
      x: margin + Math.random() * Math.max(80, window.innerWidth - margin * 2),
      y: margin + Math.random() * Math.max(80, window.innerHeight - margin * 2),
    };
  }, []);

  useEffect(() => {
    const move = (event) => { mouseRef.current = { x: event.clientX, y: event.clientY }; };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const current = actionRef.current;
      if (['ANNOYED', 'STEAL_CURSOR', 'DRAG_NOTE', 'FETCH_NOTE', 'CHASE_CURSOR'].includes(current)) return;
      const roll = Math.random();
      if (roll < .24 && window.innerWidth > 700) {
        setActionSafe('CHASE_CURSOR');
        say('👀 О, курсорчик!');
      } else if (roll < .49 && notesRef.current.length < 3) {
        setActionSafe('FETCH_NOTE');
        targetRef.current = { x: -70, y: clamp(posRef.current.y, 110, window.innerHeight - 130) };
      } else if (roll < .76 && stageRef.current < 4) {
        setActionSafe('BUILD_SNOWMAN');
        targetRef.current = { x: window.innerWidth - 90, y: window.innerHeight - 90 };
      } else {
        setActionSafe('WANDER');
        randomTarget();
      }
    }, 7200);
    return () => window.clearInterval(timer);
  }, [randomTarget, say, setActionSafe]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let lastPrint = 0;
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, .045);
      last = now;
      const current = actionRef.current;
      if (current === 'CHASE_CURSOR') targetRef.current = { ...mouseRef.current };
      const pos = posRef.current;
      const target = targetRef.current;
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const distance = Math.hypot(dx, dy);
      const speed = current === 'CHASE_CURSOR' ? 205 : current === 'STEAL_CURSOR' || current === 'ANNOYED' ? 255 : current === 'DRAG_NOTE' ? 92 : 122;

      if (distance > 9) {
        const vx = dx / distance * speed * dt;
        const vy = dy / distance * speed * dt;
        posRef.current = { x: pos.x + vx, y: pos.y + vy };
        stepRef.current += Math.hypot(vx, vy);
        if (stepRef.current > 38 && now - lastPrint > 180) {
          stepRef.current = 0;
          lastPrint = now;
          const print = { id: now + Math.random(), x: posRef.current.x, y: posRef.current.y + 26, angle: Math.atan2(dy, dx) * 180 / Math.PI };
          setPawPrints((prev) => [...prev.slice(-21), print]);
        }
      } else {
        setMoving(false);
        if (current === 'CHASE_CURSOR') {
          setActionSafe('STEAL_CURSOR');
          say('🐾 Мій курсор!');
          targetRef.current = { x: pos.x > window.innerWidth / 2 ? 110 : window.innerWidth - 110, y: clamp(pos.y + (Math.random() * 150 - 75), 100, window.innerHeight - 100) };
        } else if (current === 'STEAL_CURSOR') {
          setStolenCursor(null);
          setActionSafe('WANDER');
          randomTarget();
        } else if (current === 'FETCH_NOTE') {
          const id = noteIdRef.current++;
          const note = { id, x: -190, y: clamp(pos.y - 24, 12, window.innerHeight - 140), text: NOTES[Math.floor(Math.random() * NOTES.length)], rotation: Math.random() * 8 - 4 };
          const next = [...notesRef.current, note].slice(-3);
          notesRef.current = next;
          setNotes(next);
          setActionSafe('DRAG_NOTE');
          targetRef.current = { x: Math.min(330, window.innerWidth * .44), y: pos.y };
        } else if (current === 'DRAG_NOTE') {
          setActionSafe('WANDER');
          randomTarget();
        } else if (current === 'BUILD_SNOWMAN') {
          const nextStage = Math.min(4, stageRef.current + 1);
          stageRef.current = nextStage;
          setSnowmanStage(nextStage);
          say(nextStage === 4 ? '⛄ Красень вийшов!' : '❄️ Ще одна сніжка!');
          setActionSafe('WANDER');
          randomTarget();
        } else if (current === 'ANNOYED') {
          setActionSafe('WANDER');
          randomTarget();
        } else if (current === 'WANDER') {
          randomTarget();
        }
      }

      if (now - lastRenderRef.current > 32) {
        lastRenderRef.current = now;
        setPosition({ ...posRef.current });
        if (Math.abs(dx) > 1.5 && distance > 9) setFacingLeft(dx < 0);
        setMoving(distance > 9);
        if (current === 'STEAL_CURSOR' && distance > 9) {
          setStolenCursor({ x: posRef.current.x + (dx < 0 ? -34 : 34), y: posRef.current.y - 10 });
        }
        if (current === 'DRAG_NOTE' && distance > 9) {
          const note = notesRef.current[notesRef.current.length - 1];
          if (note) {
            const moved = notesRef.current.map((item) => item.id === note.id ? { ...item, x: posRef.current.x - 115, y: posRef.current.y - 28 } : item);
            notesRef.current = moved;
            setNotes(moved);
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [randomTarget, say, setActionSafe]);

  useEffect(() => {
    const onResize = () => {
      const p = posRef.current;
      posRef.current = { x: clamp(p.x, 45, window.innerWidth - 45), y: clamp(p.y, 90, window.innerHeight - 75) };
      targetRef.current = { x: clamp(targetRef.current.x, -90, window.innerWidth + 90), y: clamp(targetRef.current.y, 80, window.innerHeight - 70) };
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => () => {
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
  }, []);

  const handleFoxClick = (event) => {
    event.stopPropagation();
    const next = pokeRef.current + 1;
    pokeRef.current = next;
    setPokeCount(next);
    if (next >= 3) {
      pokeRef.current = 0;
      setPokeCount(0);
      setStolenCursor(null);
      setActionSafe('ANNOYED');
      say('😤 Фрр! Не заважай готувати свято!', 2200);
      const p = posRef.current;
      targetRef.current = { x: p.x < window.innerWidth / 2 ? window.innerWidth + 110 : -110, y: clamp(p.y + (Math.random() * 180 - 90), 100, window.innerHeight - 100) };
      return;
    }
    say(next === 1 ? '🦊 Тяф!' : '🎄 З прийдешнім!');
  };

  const handleSnowmanClick = () => {
    const next = Math.min(4, stageRef.current + 1);
    stageRef.current = next;
    setSnowmanStage(next);
    say(next === 4 ? '⛄ Готово!' : '✨ Доліплюємо!');
  };

  const closeNote = (id) => {
    const next = notesRef.current.filter((note) => note.id !== id);
    notesRef.current = next;
    setNotes(next);
  };

  return (
    <div className="sg-fox-overlay">
      {pawPrints.map((print) => (
        <span key={print.id} className="sg-paw-print" style={{ left: print.x, top: print.y, transform: `translate(-50%,-50%) rotate(${print.angle}deg)` }} aria-hidden="true">
          <svg viewBox="0 0 24 24"><ellipse cx="12" cy="15" rx="5" ry="4.5" fill="#a9c2c7" /><circle cx="6" cy="8" r="2.1" fill="#a9c2c7" /><circle cx="11" cy="5.5" r="2.1" fill="#a9c2c7" /><circle cx="16" cy="8" r="2.1" fill="#a9c2c7" /></svg>
        </span>
      ))}
      {notes.map((note) => (
        <aside key={note.id} className="sg-fox-note" style={{ left: Math.max(12, note.x), top: note.y, transform: `rotate(${note.rotation}deg)` }}>
          <div className="sg-fox-note-header"><span>SECRET SANTA NOTE</span><button type="button" onClick={() => closeNote(note.id)} aria-label="Закрити записку">×</button></div>
          <p>{note.text}</p>
        </aside>
      ))}
      {stolenCursor && <span className="sg-stolen-cursor" style={{ left: stolenCursor.x, top: stolenCursor.y }} aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M5 2.5V21l5.2-5.1 3.5 6 3-1.7-3.6-5.9h7Z" fill="#fff" stroke="#273b35" strokeWidth="1.6" strokeLinejoin="round" /></svg>
      </span>}
      <CornerSnowman stage={snowmanStage} onClick={handleSnowmanClick} />
      <button
        type="button"
        className={`sg-fox-actor ${moving ? 'is-running' : 'is-idle'} ${action === 'ANNOYED' ? 'is-annoyed' : ''}`}
        style={{ left: position.x, top: position.y, transform: `translate(-50%,-50%) scaleX(${facingLeft ? -1 : 1})` }}
        onClick={handleFoxClick}
        aria-label="Лисеня, натисни для реакції"
      >
        {speech && <span className="sg-fox-speech" style={{ transform: `translateX(-50%) scaleX(${facingLeft ? -1 : 1})` }}>{speech}</span>}
        <FoxModel annoyed={action === 'ANNOYED'} running={moving} />
      </button>
    </div>
  );
}
