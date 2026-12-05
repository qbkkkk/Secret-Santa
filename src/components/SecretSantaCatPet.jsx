import React, { useCallback, useEffect, useRef, useState } from 'react';
import './SecretSantaCatPet.css';

const NOTES = [
  '🎄 Не забудь заповнити вішліст!',
  '🐈‍⬛ Мур... Я знаю, хто твій Таємний Санта!',
  '❄️ Зимовий настрій активовано!',
  '🎁 Час обирати найкращий подарунок!',
  '⛄ Допоможеш доліпити сніговика?',
  '✨ INTERDESIGN SECRET SANTA 2026!',
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function CatModel({ lounging, loungePose, annoyed }) {
  if (lounging) {
    return (
      <svg className="sg-cat-model sg-cat-rest-model" viewBox="0 0 120 92" aria-hidden="true">
        <ellipse cx="60" cy="79" rx="47" ry="10" fill="#eef5fb" />
        <ellipse cx="60" cy="81" rx="33" ry="5" fill="#9eafc2" opacity=".18" />
        {loungePose === 'belly' ? (
          <g className="sg-cat-cozy">
            <path d="M31 69 C10 66 12 45 27 44 C37 43 38 58 34 66" fill="none" stroke="#090b10" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="61" cy="67" rx="29" ry="14" fill="#090b10" />
            <ellipse cx="81" cy="75" rx="10" ry="4.5" fill="#090b10" />
            <path d="M45 73 Q51 78 58 73" stroke="#090b10" strokeWidth="7" strokeLinecap="round" />
            <g transform="translate(5 15)">
              <path d="M38 30 L34 7 Q34 4 38 8 L51 21 Z M65 21 L78 7 Q81 5 79 10 L75 31 Z" fill="#090b10" />
              <ellipse cx="57" cy="35" rx="22" ry="17" fill="#090b10" />
              <path d="M47 35 Q51 31 55 35 M62 35 Q66 31 70 35" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M57 40 L54 42 L60 42 Z" fill="#f3a9b4" />
            </g>
          </g>
        ) : (
          <g className="sg-cat-roll">
            <path d="M28 68 C8 63 11 45 25 42" fill="none" stroke="#090b10" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="61" cy="68" rx="27" ry="13" fill="#090b10" />
            <g fill="#090b10">
              <rect x="38" y="45" width="8" height="21" rx="4" transform="rotate(-20 42 55)" />
              <rect x="51" y="42" width="8" height="22" rx="4" transform="rotate(12 55 53)" />
              <rect x="69" y="44" width="8" height="21" rx="4" transform="rotate(-12 73 54)" />
              <rect x="80" y="49" width="8" height="19" rx="4" transform="rotate(22 84 58)" />
            </g>
            <g transform="translate(15 13) rotate(-12 57 35)">
              <path d="M38 30 L34 7 Q34 4 38 8 L51 21 Z M65 21 L78 7 Q81 5 79 10 L75 31 Z" fill="#090b10" />
              <ellipse cx="57" cy="35" rx="22" ry="17" fill="#090b10" />
              <path d="M47 35 Q51 31 55 35 M62 35 Q66 31 70 35" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M57 40 L54 42 L60 42 Z" fill="#f3a9b4" />
            </g>
          </g>
        )}
        <g className="sg-cat-lounge-snow">
          <circle cx="17" cy="28" r="2.2" /><circle cx="101" cy="24" r="2" />
          <path d="M18 17v8m-4-4h8 M100 12v8m-4-4h8" />
          <circle cx="91" cy="48" r="1.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg className="sg-cat-model" viewBox="0 0 120 100" aria-hidden="true">
      <ellipse cx="60" cy="91" rx="28" ry="5" fill="#080a0e" opacity=".17" />
      <g className="sg-cat-tail">
        <path d="M36 66 C16 65 12 47 20 34 C25 26 33 29 29 36 C22 47 28 58 40 58" fill="none" stroke="#090b10" strokeWidth="9" strokeLinecap="round" />
      </g>
      <g className="sg-cat-leg sg-cat-leg-back-far"><path d="M43 68 L41 87 Q41 92 47 92 L51 92 L51 69" fill="#090b10" /></g>
      <g className="sg-cat-leg sg-cat-leg-front-far"><path d="M72 68 L72 88 Q72 92 78 92 L82 92 L81 68" fill="#090b10" /></g>
      <path d="M34 58 C35 44 48 40 66 43 C83 45 91 55 88 68 C84 78 53 79 39 71 Q33 67 34 58Z" fill="#090b10" />
      <g className="sg-cat-leg sg-cat-leg-back-near"><path d="M50 68 L49 88 Q49 93 55 93 L59 93 L59 69" fill="#090b10" /></g>
      <g className="sg-cat-leg sg-cat-leg-front-near"><path d="M78 67 L80 88 Q80 93 86 93 L90 93 L87 66" fill="#090b10" /></g>
      <g className="sg-cat-head">
        <path d="M42 36 L38 8 Q37 4 42 8 L59 26 Z M75 26 L92 8 Q97 4 95 10 L91 38 Z" fill="#090b10" />
        <path d="M39 35 Q40 17 65 17 Q91 17 94 36 Q96 57 67 60 Q39 59 39 35Z" fill="#090b10" />
        {annoyed ? (
          <g>
            <ellipse cx="54" cy="39" rx="5.5" ry="6.5" fill="#fff" /><ellipse cx="79" cy="39" rx="5.5" ry="6.5" fill="#fff" />
            <circle cx="55" cy="40" r="3" fill="#090b10" /><circle cx="78" cy="40" r="3" fill="#090b10" />
            <path d="M48 29 L59 33 M85 29 L74 33" stroke="#090b10" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : (
          <g className="sg-cat-eyes">
            <ellipse cx="54" cy="39" rx="5.5" ry="6.5" fill="#fff" /><ellipse cx="79" cy="39" rx="5.5" ry="6.5" fill="#fff" />
            <ellipse cx="55.5" cy="39.5" rx="3" ry="4.2" fill="#090b10" /><ellipse cx="80.5" cy="39.5" rx="3" ry="4.2" fill="#090b10" />
            <circle cx="56.5" cy="37.5" r="1.2" fill="#fff" /><circle cx="81.5" cy="37.5" r="1.2" fill="#fff" />
          </g>
        )}
        <path d="M65 48 L61 51 L69 51Z" fill="#f2a7b4" />
        <path d="M65 51 Q61 56 57 53 M65 51 Q69 56 73 53" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function CornerSnowman({ stage, onClick }) {
  return (
    <button className="sg-cat-snowman" onClick={onClick} type="button" aria-label="Доліпити сніговика" title="Доліпити сніговика">
      <svg viewBox="0 0 120 150" aria-hidden="true">
        <defs><radialGradient id="sgCatSnow" cx=".3" cy=".2" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".72" stopColor="#edf5fa" /><stop offset="1" stopColor="#c5d8e4" /></radialGradient></defs>
        <ellipse cx="60" cy="139" rx="48" ry="9" fill="#dce9f2" opacity=".75" />
        {stage >= 1 && <g className="sg-cat-snow-part"><circle cx="60" cy="112" r="29" fill="url(#sgCatSnow)" stroke="#c7d9e4" strokeWidth="1.4" /></g>}
        {stage >= 2 && <g className="sg-cat-snow-part"><circle cx="60" cy="69" r="22" fill="url(#sgCatSnow)" stroke="#c7d9e4" strokeWidth="1.4" /><circle cx="60" cy="65" r="2.3" fill="#58625d" /><circle cx="60" cy="76" r="2.3" fill="#58625d" /><path d="M41 66 L22 56 M26 58 L22 49 M79 66 L98 55 M94 58 L98 49" stroke="#8a6245" strokeWidth="3" strokeLinecap="round" /></g>}
        {stage >= 3 && <g className="sg-cat-snow-part"><circle cx="60" cy="32" r="17" fill="url(#sgCatSnow)" stroke="#c7d9e4" strokeWidth="1.4" /><circle cx="54" cy="29" r="2" fill="#43504a" /><circle cx="66" cy="29" r="2" fill="#43504a" /><path d="M60 32 L46 36 L60 39Z" fill="#e77d3d" /></g>}
        {stage >= 4 && <g className="sg-cat-snow-part"><path d="M42 49 Q60 56 78 49" fill="none" stroke="#b6423b" strokeWidth="7" strokeLinecap="round" /><path d="M71 51 L74 67" stroke="#b6423b" strokeWidth="6" strokeLinecap="round" /><path d="M44 16 L54 4 L72 16Z" fill="#b6423b" /><path d="M42 16 Q60 20 77 16" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g>}
      </svg>
      {stage < 4 && <span className="sg-cat-snow-sparkle">✦</span>}
    </button>
  );
}

export default function SecretSantaCatPet() {
  const [position, setPosition] = useState({ x: 130, y: 230 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [action, setAction] = useState('WANDER');
  const [moving, setMoving] = useState(true);
  const [loungePose, setLoungePose] = useState('belly');
  const [pawPrints, setPawPrints] = useState([]);
  const [notes, setNotes] = useState([]);
  const [stolenCursor, setStolenCursor] = useState(null);
  const [snowmanStage, setSnowmanStage] = useState(1);
  const [speech, setSpeech] = useState('');

  const posRef = useRef({ x: 130, y: 230 });
  const targetRef = useRef({ x: 420, y: 300 });
  const mouseRef = useRef({ x: 420, y: 300 });
  const actionRef = useRef('WANDER');
  const stageRef = useRef(1);
  const notesRef = useRef([]);
  const noteIdRef = useRef(1);
  const activeNoteIdRef = useRef(null);
  const stepRef = useRef(0);
  const pokeRef = useRef(0);
  const lastRenderRef = useRef(0);
  const speechTimerRef = useRef(null);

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
    const margin = 90;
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

      if (current === 'LOUNGE') {
        if (Math.random() < .52) {
          setLoungePose((pose) => pose === 'belly' ? 'back' : 'belly');
          say('💤 Мурр...', 2200);
        } else {
          setActionSafe('WANDER');
          setSpeech('');
          randomTarget();
        }
        return;
      }

      const roll = Math.random();
      if (roll < .28) {
        setActionSafe('LOUNGE');
        setMoving(false);
        setLoungePose(Math.random() > .5 ? 'belly' : 'back');
        say('💤 Мурр...', 2400);
      } else if (roll < .48 && window.innerWidth > 640) {
        setActionSafe('CHASE_CURSOR');
        say('👀 О, мишка!', 1500);
      } else if (roll < .70 && notesRef.current.length < 3) {
        setActionSafe('FETCH_NOTE');
        targetRef.current = { x: -75, y: clamp(posRef.current.y, 115, window.innerHeight - 130) };
      } else if (roll < .88 && stageRef.current < 4) {
        setActionSafe('BUILD_SNOWMAN');
        targetRef.current = { x: window.innerWidth - 95, y: window.innerHeight - 95 };
      } else {
        setActionSafe('WANDER');
        randomTarget();
      }
    }, 7000);
    return () => window.clearInterval(timer);
  }, [randomTarget, say, setActionSafe]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let lastPrint = 0;

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      const current = actionRef.current;

      if (current === 'LOUNGE') {
        raf = requestAnimationFrame(tick);
        return;
      }

      if (current === 'CHASE_CURSOR') targetRef.current = { ...mouseRef.current };

      const pos = posRef.current;
      const target = targetRef.current;
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const distance = Math.hypot(dx, dy);
      const speed = current === 'CHASE_CURSOR' ? 108 :
        current === 'STEAL_CURSOR' || current === 'ANNOYED' ? 142 :
        current === 'DRAG_NOTE' ? 56 : 58;

      if (distance > 9) {
        const vx = dx / distance * speed * dt;
        const vy = dy / distance * speed * dt;
        posRef.current = { x: pos.x + vx, y: pos.y + vy };
        stepRef.current += Math.hypot(vx, vy);

        if (stepRef.current > 43 && now - lastPrint > 220) {
          stepRef.current = 0;
          lastPrint = now;
          setPawPrints((prev) => [...prev.slice(-20), {
            id: now + Math.random(),
            x: posRef.current.x,
            y: posRef.current.y + 28,
            angle: Math.atan2(dy, dx) * 180 / Math.PI,
          }]);
        }
      } else {
        setMoving(false);
        if (current === 'CHASE_CURSOR') {
          setActionSafe('STEAL_CURSOR');
          say('🐾 Спіймав!', 1200);
          targetRef.current = {
            x: pos.x > window.innerWidth / 2 ? 105 : window.innerWidth - 105,
            y: clamp(pos.y + (Math.random() * 160 - 80), 100, window.innerHeight - 100),
          };
        } else if (current === 'STEAL_CURSOR') {
          setStolenCursor(null);
          setActionSafe('WANDER');
          randomTarget();
        } else if (current === 'FETCH_NOTE') {
          const id = noteIdRef.current++;
          const note = {
            id, x: -190, y: clamp(pos.y - 24, 12, window.innerHeight - 140),
            text: NOTES[Math.floor(Math.random() * NOTES.length)],
            rotation: Math.random() * 8 - 4,
          };
          const next = [...notesRef.current, note].slice(-3);
          notesRef.current = next;
          activeNoteIdRef.current = id;
          setNotes(next);
          setActionSafe('DRAG_NOTE');
          targetRef.current = { x: Math.min(330, window.innerWidth * .44), y: pos.y };
        } else if (current === 'DRAG_NOTE') {
          activeNoteIdRef.current = null;
          setActionSafe('WANDER');
          randomTarget();
        } else if (current === 'BUILD_SNOWMAN') {
          const next = Math.min(4, stageRef.current + 1);
          stageRef.current = next;
          setSnowmanStage(next);
          say(next === 4 ? '⛄ Готово!' : '❄️ Ще одна сніжка!', 1400);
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
          setStolenCursor({ x: posRef.current.x + (dx < 0 ? -34 : 34), y: posRef.current.y - 12 });
        }
        if (current === 'DRAG_NOTE' && activeNoteIdRef.current !== null && distance > 9) {
          const id = activeNoteIdRef.current;
          const next = notesRef.current.map((note) => note.id === id
            ? { ...note, x: posRef.current.x - 115, y: posRef.current.y - 28 }
            : note);
          notesRef.current = next;
          setNotes(next);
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

  const handleCatClick = (event) => {
    event.stopPropagation();

    if (actionRef.current === 'LOUNGE') {
      setActionSafe('WANDER');
      setMoving(true);
      say('🐈‍⬛ Мрр-мяу!', 1300);
      randomTarget();
      return;
    }

    const next = pokeRef.current + 1;
    pokeRef.current = next;
    if (next >= 3) {
      pokeRef.current = 0;
      setStolenCursor(null);
      setActionSafe('ANNOYED');
      say('😾 Фшш! Не чіпай хвіст!', 1800);
      const p = posRef.current;
      targetRef.current = {
        x: p.x < window.innerWidth / 2 ? window.innerWidth + 120 : -120,
        y: clamp(p.y + (Math.random() * 150 - 75), 100, window.innerHeight - 100),
      };
      return;
    }
    say(next === 1 ? '🐈‍⬛ Мяу!' : '🎄 Мур-мур!', 1300);
  };

  const closeNote = (id) => {
    const next = notesRef.current.filter((note) => note.id !== id);
    notesRef.current = next;
    if (activeNoteIdRef.current === id) activeNoteIdRef.current = null;
    setNotes(next);
  };

  const handleSnowmanClick = () => {
    const next = stageRef.current >= 4 ? 1 : stageRef.current + 1;
    stageRef.current = next;
    setSnowmanStage(next);
  };

  const lounging = action === 'LOUNGE';

  return (
    <div className="sg-cat-overlay">
      {pawPrints.map((print) => (
        <span key={print.id} className="sg-cat-paw" style={{ left: print.x, top: print.y, transform: 'translate(-50%,-50%) rotate(' + print.angle + 'deg)' }} aria-hidden="true">
          <svg viewBox="0 0 24 24"><ellipse cx="12" cy="15" rx="5" ry="4.5" fill="#26313b" /><circle cx="6" cy="8" r="2.1" fill="#26313b" /><circle cx="11" cy="5.5" r="2.1" fill="#26313b" /><circle cx="16" cy="8" r="2.1" fill="#26313b" /></svg>
        </span>
      ))}

      {notes.map((note) => (
        <aside key={note.id} className="sg-cat-note" style={{ left: Math.max(12, note.x), top: note.y, transform: 'rotate(' + note.rotation + 'deg)' }}>
          <div className="sg-cat-note-header">
            <span>SECRET SANTA NOTE</span>
            <button type="button" onClick={() => closeNote(note.id)} aria-label="Закрити записку">×</button>
          </div>
          <p>{note.text}</p>
        </aside>
      ))}

      {stolenCursor && (
        <span className="sg-cat-stolen-cursor" style={{ left: stolenCursor.x, top: stolenCursor.y }} aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M5 2.5V21l5.2-5.1 3.5 6 3-1.7-3.6-5.9h7Z" fill="#fff" stroke="#27313a" strokeWidth="1.6" strokeLinejoin="round" /></svg>
        </span>
      )}

      <CornerSnowman stage={snowmanStage} onClick={handleSnowmanClick} />

      <button
        type="button"
        className={'sg-cat-actor ' + (moving ? 'is-walking' : 'is-idle') + (lounging ? ' is-lounging is-lounging-' + loungePose : '') + (action === 'ANNOYED' ? ' is-annoyed' : '')}
        style={{ left: position.x, top: position.y, transform: 'translate(-50%,-50%) scaleX(' + (facingLeft ? -1 : 1) + ')' }}
        onClick={handleCatClick}
        aria-label="Чорний котик, натисни для реакції"
      >
        {speech && <span className="sg-cat-speech" style={{ transform: 'translateX(-50%) scaleX(' + (facingLeft ? -1 : 1) + ')' }}>{speech}</span>}
        {lounging && <span className="sg-cat-purr">💤 Мурр...</span>}
        <CatModel lounging={lounging} loungePose={loungePose} annoyed={action === 'ANNOYED'} />
      </button>
    </div>
  );
}
