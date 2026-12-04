import React, { useCallback, useEffect, useRef, useState } from 'react';
import './FoxSnowmanScene.css';

const FOX_REACTIONS = ['wave', 'curious', 'tail', 'peek'];

export default function FoxSnowmanScene() {
  const [started, setStarted] = useState(false);
  const [stage, setStage] = useState(0);
  const [isBuilding, setIsBuilding] = useState(false);
  const [foxReaction, setFoxReaction] = useState('');
  const [reactionIndex, setReactionIndex] = useState(0);
  const [snowmanFallen, setSnowmanFallen] = useState(false);
  const [foxEscaped, setFoxEscaped] = useState(false);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const later = useCallback((callback, delay) => {
    const timer = window.setTimeout(callback, delay);
    timersRef.current.push(timer);
    return timer;
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Після першого натискання лисеня самостійно завершує всю роботу.
  useEffect(() => {
    if (!started) return undefined;

    setIsBuilding(true);
    setFoxReaction('working');

    const steps = [
      { stage: 1, delay: 1050 },
      { stage: 2, delay: 1250 },
      { stage: 3, delay: 1250 },
      { stage: 4, delay: 1250 }
    ];

    let elapsed = 0;
    steps.forEach(({ stage: nextStage, delay }) => {
      elapsed += delay;
      later(() => {
        setStage(nextStage);
        setFoxReaction(nextStage === 4 ? 'celebrate' : 'working');
      }, elapsed);
    });

    later(() => {
      setIsBuilding(false);
      setFoxReaction('');
    }, elapsed + 1500);

    return clearTimers;
  }, [started, later, clearTimers]);

  const startOrReact = useCallback(() => {
    if (foxEscaped || snowmanFallen) return;
    if (!started) {
      setStarted(true);
      return;
    }
    if (isBuilding) return;

    const next = FOX_REACTIONS[reactionIndex % FOX_REACTIONS.length];
    setReactionIndex((value) => value + 1);
    setFoxReaction(next);
    clearTimers();
    later(() => setFoxReaction(''), 950);
  }, [foxEscaped, snowmanFallen, started, isBuilding, reactionIndex, clearTimers, later]);

  const knockSnowman = useCallback((event) => {
    event.stopPropagation();
    if (stage < 4 || snowmanFallen || foxEscaped) return;

    setSnowmanFallen(true);
    setFoxReaction('offended');
    clearTimers();
    later(() => {
      setFoxReaction('running');
      later(() => {
        setFoxEscaped(true);
        setFoxReaction('');
      }, 1050);
    }, 850);
  }, [stage, snowmanFallen, foxEscaped, clearTimers, later]);

  const handleKeyDown = (event, action) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action(event);
    }
  };

  const hint = foxEscaped
    ? 'Здається, лисеня образилось… Онови сторінку, щоб побачити його знову'
    : snowmanFallen
      ? 'Ой! Сніговик упав…'
      : !started
        ? 'Натисни на лисеня, щоб почати зимову історію'
        : isBuilding
          ? 'Лисеня саме будує сніговика…'
          : stage < 4
            ? 'Ще трішки — сніговик майже готовий'
            : 'Сніговик готовий. Спробуй натиснути на нього…';

  return (
    <section className="id-fox-scene" aria-label="Зимова історія з рудим лисеням">
      <svg
        className="id-fox-scene__art"
        viewBox="0 0 1200 235"
        role="group"
        aria-labelledby="id-fox-scene-title"
        preserveAspectRatio="xMidYMax slice"
      >
        <title id="id-fox-scene-title">Руде лисеня будує сніговика</title>
        <defs>
          <linearGradient id="id-fox-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e8f4ef" stopOpacity=".17" />
            <stop offset="1" stopColor="#dcebe5" stopOpacity=".075" />
          </linearGradient>
          <linearGradient id="id-fox-fur" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f5a365" />
            <stop offset="1" stopColor="#c95e2d" />
          </linearGradient>
          <linearGradient id="id-fox-ball" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".99" />
            <stop offset="1" stopColor="#dcebe8" stopOpacity=".9" />
          </linearGradient>
        </defs>

        {/* Снігова галявина на всю ширину вікна */}
        <path
          d="M0 202 Q95 188 190 200 T390 199 T590 201 T790 196 T990 200 T1200 196 L1200 235 L0 235Z"
          fill="url(#id-fox-snow)"
        />
        <path
          d="M0 203 Q95 189 190 201 T390 200 T590 202 T790 197 T990 201 T1200 197"
          fill="none"
          stroke="#e8f4ef"
          strokeOpacity=".2"
          strokeWidth="1.5"
        />
        <g className="id-fox-scene__snow-specks" fill="#f4fbf8">
          <circle cx="45" cy="211" r="1.4" opacity=".45" />
          <circle cx="115" cy="199" r="1" opacity=".38" />
          <circle cx="190" cy="219" r="1.4" opacity=".35" />
          <circle cx="330" cy="209" r="1" opacity=".42" />
          <circle cx="880" cy="214" r="1.4" opacity=".4" />
          <circle cx="1010" cy="202" r="1" opacity=".4" />
          <circle cx="1135" cy="217" r="1.3" opacity=".38" />
        </g>

        {/* Персонажі розташовані по центру широкої снігової галявини */}
        <g transform="translate(250 45)">
          {/* Сніговик — окрема інтерактивна зона */}
          <g
            className={`id-fox-scene__snowman ${snowmanFallen ? 'is-fallen' : ''} ${stage < 4 ? 'is-unfinished' : 'is-ready'}`}
            role={stage >= 4 && !snowmanFallen ? 'button' : undefined}
            tabIndex={stage >= 4 && !snowmanFallen ? 0 : undefined}
            aria-label={stage >= 4 ? 'Натисни, щоб перекинути сніговика' : undefined}
            onClick={knockSnowman}
            onKeyDown={(event) => handleKeyDown(event, knockSnowman)}
          >
            {stage >= 1 && (
              <g className="id-fox-scene__ball-pop">
                <circle cx="462" cy="145" r="29" fill="url(#id-fox-ball)" />
                <path d="M444 135 Q452 121 468 124" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}
            {stage >= 2 && (
              <g className="id-fox-scene__ball-pop">
                <circle cx="462" cy="104" r="23" fill="url(#id-fox-ball)" />
                <path d="M448 96 Q455 85 467 87" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            )}
            {stage >= 3 && (
              <g className="id-fox-scene__ball-pop">
                <circle cx="462" cy="70" r="17" fill="url(#id-fox-ball)" />
                <path d="M452 64 Q458 54 467 57" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.5" strokeLinecap="round" />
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
            {snowmanFallen && (
              <g className="id-fox-scene__snow-pieces">
                <circle cx="525" cy="164" r="5" fill="#f4fbf8" opacity=".8" />
                <circle cx="545" cy="170" r="3" fill="#f4fbf8" opacity=".65" />
                <circle cx="505" cy="172" r="4" fill="#f4fbf8" opacity=".7" />
              </g>
            )}
          </g>

          {/* Снігова куля, яку лисеня котить під час будівництва */}
          {stage < 3 && started && (
            <g key={stage} className={`id-fox-scene__rolling-ball id-fox-scene__rolling-ball--stage-${stage} ${isBuilding ? 'is-rolling' : ''}`}>
              <circle cx="340" cy="160" r="10" fill="url(#id-fox-ball)" />
              <path d="M334 155 Q338 150 343 153" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          )}

          {/* Лисеня */}
          {!foxEscaped && (
            <g
              className={[
                'id-fox-scene__fox',
                !started ? 'is-waiting' : '',
                isBuilding ? 'is-working' : '',
                foxReaction ? `is-${foxReaction}` : '',
                foxEscaped ? 'is-running' : ''
              ].filter(Boolean).join(' ')}
              role="button"
              tabIndex="0"
              aria-label={!started ? 'Натисни, щоб лисеня почало будувати сніговика' : 'Натисни на лисеня для взаємодії'}
              onClick={startOrReact}
              onKeyDown={(event) => handleKeyDown(event, startOrReact)}
            >
              <g className="id-fox-scene__tail">
                <path d="M245 151 C216 148 207 126 223 116 C239 106 257 124 260 145Z" fill="url(#id-fox-fur)" />
                <path d="M223 116 C213 121 212 134 220 140 C226 132 235 131 241 135 C240 125 233 118 223 116Z" fill="#fff8ed" />
              </g>

              <ellipse cx="278" cy="151" rx="29" ry="23" fill="url(#id-fox-fur)" />
              <path d="M280 137 Q297 140 299 160 Q289 174 277 164 Q273 151 280 137Z" fill="#fff2e3" />
              <path d="M258 163 Q257 174 267 174 L272 174 L272 157Z" fill="#c95e2d" />
              <path d="M282 164 Q282 175 292 175 L297 175 L294 157Z" fill="#c95e2d" />
              <path d="M258 171 Q264 174 270 171 M283 172 Q289 175 295 172" fill="none" stroke="#fff2e3" strokeWidth="2.5" strokeLinecap="round" />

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
                {foxReaction === 'offended' && (
                  <path d="M263 108 Q267 105 271 108 M283 108 Q287 105 291 108" fill="none" stroke="#583426" strokeWidth="1.7" strokeLinecap="round" />
                )}
              </g>

              <g className="id-fox-scene__paw">
                <path d="M296 151 Q309 153 313 164" fill="none" stroke="#d96d37" strokeWidth="8" strokeLinecap="round" />
                <path d="M309 163 Q315 168 311 173" fill="none" stroke="#fff2e3" strokeWidth="5" strokeLinecap="round" />
              </g>
              {foxReaction === 'offended' && (
                <g className="id-fox-scene__anger">
                  <path d="M305 91 l8 -8 M313 91 l-8 -8" stroke="#f4c47d" strokeWidth="2" strokeLinecap="round" />
                  <path d="M318 80 Q323 73 328 80" fill="none" stroke="#f4c47d" strokeWidth="1.5" strokeLinecap="round" />
                </g>
              )}
            </g>
          )}
        </g>
      </svg>

      <p className="id-fox-scene__hint" aria-live="polite">{hint}</p>
    </section>
  );
}
