import { useState, useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration } from '../utils/audio';
import { wonderNarration, wonderDiscoverNarration } from '../utils/narration';

const WONDER_QUESTIONS = [
  {
    question: "Liam has 12 gold coins and 3 treasure chests. Can he share them equally?",
    subtext: "When every chest gets the same amount, we call it equal sharing!",
    emoji: "🪙",
    bgEmojis: ["🪙", "🏴‍☠️", "✨", "🔑"],
  },
  {
    question: "Sophia wants to feed 15 carrots to 5 hungry rabbits. How many carrots does each rabbit get?",
    subtext: "Sharing food fairly means making equal groups!",
    emoji: "🥕",
    bgEmojis: ["🥕", "🐰", "✨", "🥬"],
  },
  {
    question: "Emma has 8 balloons to decorate 4 tables. Can she share them equally?",
    subtext: "Sharing balloons equally means every table gets the same number!",
    emoji: "🎈",
    bgEmojis: ["🎈", "🎂", "✨", "🎁"],
  },
  {
    question: "John wants to put 10 magic crystals into 2 bags. How many crystals in each bag?",
    subtext: "Putting items into bags equally is the beginning of division!",
    emoji: "💎",
    bgEmojis: ["💎", "🎒", "✨", "⚡"],
  },
  {
    question: "Can we share 6 fish equally between 2 hungry seals?",
    subtext: "Fair sharing means everyone gets the exact same amount!",
    emoji: "🐟",
    bgEmojis: ["🐟", "🌊", "✨", "🧊"],
  },
];

export default function WonderPhase({ onComplete, audioEnabled }) {
  const wonder = WONDER_QUESTIONS[0];
  const [stage, setStage] = useState(0);
  const [particles, setParticles] = useState([]);
  const [isDiscovering, setIsDiscovering] = useState(false);
  const narrationRef = useRef(null);
  const discoverTimerRef = useRef(null);

  useEffect(() => {
    const p = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: wonder.bgEmojis[i % wonder.bgEmojis.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 12,
      size: 1.2 + Math.random() * 1.5,
    }));
    setParticles(p);
  }, [wonder]);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 300);
    const t2 = setTimeout(() => setStage(2), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    if (!audioEnabled) return;
    const timer = setTimeout(() => {
      narrationRef.current = narrate(
        wonderNarration(wonder.question, wonder.subtext),
        true
      );
    }, 300);
    return () => {
      clearTimeout(timer);
      narrationRef.current?.cancel();
    };
  }, [wonder.question, wonder.subtext, audioEnabled]);

  useEffect(() => {
    return () => {
      if (discoverTimerRef.current) clearTimeout(discoverTimerRef.current);
    };
  }, []);

  const handleDiscover = useCallback(() => {
    if (isDiscovering) return;
    setIsDiscovering(true);
    narrationRef.current?.cancel();
    stopNarration();

    let completed = false;
    const finish = () => {
      if (completed) return;
      completed = true;
      if (discoverTimerRef.current) {
        clearTimeout(discoverTimerRef.current);
        discoverTimerRef.current = null;
      }
      onComplete();
    };

    if (audioEnabled) {
      const n = narrate(wonderDiscoverNarration(), true);
      n.promise.then(finish);
      discoverTimerRef.current = setTimeout(finish, 5000);
    } else {
      discoverTimerRef.current = setTimeout(finish, 600);
    }
  }, [isDiscovering, onComplete, audioEnabled]);

  return (
    <div className="wonder-phase">
      <div className="wonder-particles">
        {particles.map(p => (
          <span key={p.id} className="wonder-particle" style={{
            left: `${p.x}%`, top: `${p.y}%`,
            animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`,
          }}>{p.emoji}</span>
        ))}
      </div>
      <div className="wonder-content">
        <div className={`wonder-qmark ${stage >= 1 ? 'revealed' : ''}`}>
          <span className="wonder-qmark-icon">?</span>
          <div className="wonder-qmark-glow" />
        </div>
        <div className={`wonder-mascot ${stage >= 1 ? 'visible' : ''}`}>
          <div className="mascot thinking">🤖</div>
          <div className="speech-bubble wonder-bubble">Hmm... I wonder... 🤔</div>
        </div>
        <div className={`wonder-question-card ${stage >= 1 ? 'visible' : ''}`}>
          <div className="wonder-emoji">{wonder.emoji}</div>
          <h2 className="wonder-question-text">{wonder.question}</h2>
          <p className="wonder-subtext">{wonder.subtext}</p>
        </div>
        <button className={`btn btn-wonder ${stage >= 2 ? 'visible' : ''}`} onClick={handleDiscover} disabled={isDiscovering} id="discover-btn">
          <span className="wonder-btn-sparkle">✨</span>
          Let's Discover!
          <span className="wonder-btn-sparkle">✨</span>
        </button>
      </div>
    </div>
  );
}
