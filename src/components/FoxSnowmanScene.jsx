import React, { useCallback, useEffect, useRef, useState } from 'react';
import './FoxSnowmanScene.css';

const REACTIONS = ['wave', 'wink', 'tail'];

export default function FoxSnowmanScene() {
  const [stage, setStage] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [reaction, setReaction] = useState('');
  const [reactionIndex, setReactionIndex] = useState(0);
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const interact = useCallback(() => {
    if (isRolling) return;

    if (stage < 3) {
      setIsRolling(true);
      setReaction('');
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        setStage((current) => current + 1);
        setIsRolling(false);
        timerRef.current = null;
      }, 900);
      return;
    }

    if (stage === 3) {
      setStage(4);
      setReaction('celebrate');
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        setReaction('');
        timerRef.current = null;
      }, 1500);
      return;
    }

    const nextReaction = REACTIONS[reactionIndex % REACTIONS.length];
    setReactionIndex((current) => current + 1);
    setReaction(nextReaction);
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      setReaction('');
      timerRef.current = null;
    }, 1100);
  }, [stage, isRolling, reactionIndex, clearTimer]);

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      interact();
    }
  };

  const label = stage < 3
    ? 'Натисніть на лисеня, щоб допомогти йому зліпити сніговика'
    : stage === 3
      ? 'Натисніть на лисеня, щоб прикрасити сніговика'
      : 'Сніговик готовий. Натисніть на лисеня, щоб побачити його реакцію';

  const rollY = stage === 0 ? -15 : stage === 1 ? -55 : -90;
  const rollScale = stage === 0 ? 2.8 : stage === 1 ? 2.2 : 1.65;
  const rollYMid = rollY * 0.72;
  const rollScaleMid = 1 + (rollScale - 1) * 0.82;

  return (
    <section className="id-fox-scene" aria-label="Інтерактивна зимова сцена">
      <svg
        className="id-fox-scene__art"
        viewBox="0 0 640 190"
        role="img"
        aria-labelledby="id-fox-scene-title"
        preserveAspectRatio="xMidYMax meet"
      >
        <title id="id-fox-scene-title">Руде лисеня будує сніговика</title>
        <defs>
          <linearGradient id="id-fox-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e8f4ef" stopOpacity=".16" />
            <stop offset="1" stopColor="#dcebe5" stopOpacity=".055" />
          </linearGradient>
          <linearGradient id="id-fox-fur" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f29a57" />
            <stop offset="1" stopColor="#c95e2d" />
          </linearGradient>
          <linearGradient id="id-fox-ball" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".98" />
            <stop offset="1" stopColor="#dcebe8" stopOpacity=".88" />
          </linearGradient>
        </defs>

        {/* Тонкий сніговий покрив, що зливається з темним фоном */}
        <path
          d="M0 158 Q92 145 178 157 T350 155 T520 153 T640 157 L640 190 L0 190Z"
          fill="url(#id-fox-snow)"
        />
        <path
          d="M0 159 Q92 146 178 158 T350 156 T520 154 T640 158"
          fill="none"
          stroke="#e8f4ef"
          strokeOpacity=".18"
          strokeWidth="1.5"
        />
        <g className="id-fox-scene__snow-specks" fill="#f4fbf8">
          <circle cx="70" cy="166" r="1.3" opacity=".48" />
          <circle cx="126" cy="157" r="1" opacity=".4" />
          <circle cx="190" cy="174" r="1.4" opacity=".35" />
          <circle cx="548" cy="165" r="1.2" opacity=".45" />
          <circle cx="590" cy="155" r="1" opacity=".35" />
        </g>

        {/* Сніговик: кулі з'являються послідовно */}
        <g className="id-fox-scene__snowman">
          {stage >= 1 && (
            <g className="id-fox-scene__ball-pop">
              <circle cx="462" cy="145" r="29" fill="url(#id-fox-ball)" />
              <path d="M444 135 Q452 121 468 124" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}
          {stage >= 2 && (
            <g className="id-fox-scene__ball-pop">
              <circle cx="462" cy="104" r="23" fill="url(#id-fox-ball)" />
              <path d="M448 96 Q455 85 467 87" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="462" cy="111" r="1.8" fill="#64756f" opacity=".75" />
            </g>
          )}
          {stage >= 3 && (
            <g className="id-fox-scene__ball-pop">
              <circle cx="462" cy="70" r="17" fill="url(#id-fox-ball)" />
              <path d="M452 64 Q458 54 467 57" fill="none" stroke="#fff" strokeOpacity=".78" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          )}
          {stage >= 4 && (
            <g className="id-fox-scene__details">
              <path d="M440 103 L418 91 M425 95 L421 87 M425 95 L416 98" fill="none" stroke="#8b6546" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M484 103 L505 91 M498 95 L502 87 M498 95 L507 98" fill="none" stroke="#8b6546" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M445 91 Q462 98 479 91" fill="none" stroke="#c65b43" strokeWidth="5" strokeLinecap="round" />
              <path d="M474 93 L477 108" fill="none" stroke="#c65b43" strokeWidth="4" strokeLinecap="round" />
              <circle cx="456" cy="67" r="1.8" fill="#43534d" />
              <circle cx="468" cy="67" r="1.8" fill="#43534d" />
              <path d="M462 71 L450 74 L462 76Z" fill="#e58a43" />
              <path d="M456 80 Q462 84 468 80" fill="none" stroke="#b56d61" strokeWidth="1.3" strokeLinecap="round" />
            </g>
          )}
          {reaction === 'wink' && stage >= 4 && (
            <path d="M465 67 Q468 64 471 67" fill="none" stroke="#43534d" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </g>

        {/* Снігова куля, яку лисеня котить до сніговика */}
        {stage < 3 && (
          <g
            className={`id-fox-scene__rolling-ball ${isRolling ? 'is-rolling' : ''}`}
            style={{ '--roll-y': `${rollY}px`, '--roll-scale': rollScale, '--roll-y-mid': `${rollYMid}px`, '--roll-scale-mid': rollScaleMid }}
          >
            <circle cx="340" cy="160" r="10" fill="url(#id-fox-ball)" />
            <path d="M334 155 Q338 150 343 153" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {/* Лисеня — єдина інтерактивна зона сцени */}
        <g
          className={[
            'id-fox-scene__fox',
            isRolling ? 'is-pushing' : '',
            reaction === 'celebrate' ? 'is-celebrating' : '',
            reaction === 'wave' ? 'is-waving' : '',
            reaction === 'tail' ? 'is-tail-wagging' : ''
          ].filter(Boolean).join(' ')}
          role="button"
          tabIndex="0"
          aria-label={label}
          aria-pressed={stage === 4}
          onClick={interact}
          onKeyDown={handleKeyDown}
        >
          {/* Хвіст */}
          <g className="id-fox-scene__tail">
            <path d="M245 151 C216 148 207 126 223 116 C239 106 257 124 260 145Z" fill="url(#id-fox-fur)" />
            <path d="M223 116 C213 121 212 134 220 140 C226 132 235 131 241 135 C240 125 233 118 223 116Z" fill="#fff8ed" />
          </g>

          {/* Тулуб і лапки */}
          <ellipse cx="278" cy="151" rx="29" ry="23" fill="url(#id-fox-fur)" />
          <path d="M280 137 Q297 140 299 160 Q289 174 277 164 Q273 151 280 137Z" fill="#fff2e3" />
          <path d="M258 163 Q257 174 267 174 L272 174 L272 157Z" fill="#c95e2d" />
          <path d="M282 164 Q282 175 292 175 L297 175 L294 157Z" fill="#c95e2d" />
          <path d="M258 171 Q264 174 270 171 M283 172 Q289 175 295 172" fill="none" stroke="#fff2e3" strokeWidth="2.5" strokeLinecap="round" />

          {/* Голова та вушка */}
          <g className="id-fox-scene__head">
            <path d="M253 112 L249 84 Q249 80 254 83 L272 101Z" fill="#d96d37" />
            <path d="M255 101 L253 88 L266 102Z" fill="#6f3c2c" />
            <path d="M280 101 L296 83 Q300 80 300 86 L294 113Z" fill="#d96d37" />
            <path d="M285 102 L297 88 L291 106Z" fill="#6f3c2c" />
            <path d="M250 117 Q251 96 276 96 Q301 96 303 117 Q302 139 277 143 Q253 140 250 117Z" fill="url(#id-fox-fur)" />
            <path d="M251 120 Q263 119 277 130 Q290 119 302 120 Q299 139 277 143 Q255 140 251 120Z" fill="#fff4e8" />
            <ellipse cx="277" cy="132" rx="3.2" ry="2.2" fill="#583426" />
            <g className="id-fox-scene__eyes">
              <ellipse cx="265" cy="116" rx="2.6" ry="3.2" fill="#39251e" />
              <ellipse cx="289" cy="116" rx="2.6" ry="3.2" fill="#39251e" />
              <circle cx="266" cy="115" r=".8" fill="#fff" />
              <circle cx="290" cy="115" r=".8" fill="#fff" />
            </g>
          </g>

          {/* Лапка для штовхання / привітання */}
          <g className="id-fox-scene__paw">
            <path d="M296 151 Q309 153 313 164" fill="none" stroke="#d96d37" strokeWidth="8" strokeLinecap="round" />
            <path d="M309 163 Q315 168 311 173" fill="none" stroke="#fff2e3" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>

        {/* Маленькі сліди на снігу */}
        <g fill="#f4fbf8" opacity=".5">
          <ellipse cx="220" cy="174" rx="2.2" ry="1.1" transform="rotate(-24 220 174)" />
          <ellipse cx="210" cy="177" rx="2.2" ry="1.1" transform="rotate(-24 210 177)" />
        </g>
      </svg>
      <p className="id-fox-scene__hint" aria-live="polite">
        {stage < 4 ? 'Допоможи лисеняті зліпити сніговика' : 'Сніговик готовий! Зі святами ✨'}
      </p>
    </section>
  );
}
