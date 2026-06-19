import { useState, useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration, preloadNarration } from '../utils/audio';
import { getStoryNarration } from '../utils/narration';

const STORY_SLIDES = [
  {
    image: '/images/div1.png',
    title: "The Equal Explorers",
    text: 'Liam, Sophia, Emma, and John arrive on Treasure Island! But oh no, Captain Divido has mixed up all the pirate treasure! To find their way, they must learn how to share the gold coins equally.',
    highlight: 'To find their way, they must learn how to share the gold coins equally.',
    mascotText: "Let's help them share the treasure! 🪙",
  },
  {
    image: '/images/div2.png',
    title: "Sharing the Treasure",
    text: 'Liam has six gold coins. He wants to share them equally between two treasure chests. Each chest gets three coins. When everyone gets the same amount, we call it equal sharing!',
    highlight: 'When everyone gets the same amount, we call it equal sharing!',
    mascotText: "Equal sharing is fair! 🤝",
  },
  {
    image: '/images/div3.png',
    title: "Feeding the Animals",
    text: 'Next, our friends visit the Enchanted Animal Kingdom. Sophia needs to share twenty fish equally among five hungry seals. Each seal gets four fish. Everyone is happy because the sharing is equal!',
    highlight: 'Each seal gets four fish. Everyone is happy because the sharing is equal!',
    mascotText: "Happy animals love equal sharing! 🐟",
  },
  {
    image: '/images/div4.png',
    title: "Emma's Birthday Party",
    text: 'At Birthday City, Emma is packing gift bags. She has nine cupcakes to share among four friends. Each friend gets two cupcakes, but there is one cupcake left over! That is a remainder.',
    highlight: 'Each friend gets two cupcakes, but there is one cupcake left over! That is a remainder.',
    mascotText: "The leftover is the remainder! 🧁",
  },
  {
    image: '/images/div5.png',
    title: "The Crystal Cavern",
    text: 'Deep in the Crystal Cavern, John finds twelve magic crystals. He divides them into groups of three. This makes four groups! In math, we write this as twelve divided by three equals four: twelve divided by three equals four.',
    highlight: 'In math, we write this as twelve divided by three equals four: twelve divided by three equals four.',
    mascotText: "This is a division sentence! ➗",
  },
  {
    image: '/images/div6.png',
    title: "Ready for the Quest!",
    text: 'Now you know what equal sharing is! When we share equally, that is the start of division. Let us practice sharing things equally ourselves!',
    highlight: 'Let us practice sharing things equally ourselves!',
    mascotText: "You will do great! 🚀",
  },
];

export default function StoryPhase({ onComplete, audioEnabled }) {
  const [slide, setSlide] = useState(0);
  const [anim, setAnim] = useState(false);
  const [textVis, setTextVis] = useState(false);
  const [hlVis, setHlVis] = useState(false);
  const narrationRef = useRef(null);
  const s = STORY_SLIDES[slide];
  const isLast = slide === STORY_SLIDES.length - 1;
  const pct = ((slide + 1) / STORY_SLIDES.length) * 100;

  // Preload audio
  useEffect(() => {
    if (audioEnabled) {
      preloadNarration(getStoryNarration(slide));
      if (slide + 1 < STORY_SLIDES.length) {
        preloadNarration(getStoryNarration(slide + 1));
      }
    }
  }, [slide, audioEnabled]);

  useEffect(() => {
    setTextVis(false); setHlVis(false);
    const t1 = setTimeout(() => setTextVis(true), 100);
    const t2 = setTimeout(() => setHlVis(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [slide]);

  useEffect(() => {
    if (textVis && audioEnabled) {
      narrationRef.current?.cancel();
      narrationRef.current = narrate(getStoryNarration(slide), true);
    }
    return () => { narrationRef.current?.cancel(); };
  }, [textVis, slide, audioEnabled]);

  const goNext = useCallback(() => {
    if (anim) return;
    narrationRef.current?.cancel();
    stopNarration();
    setAnim(true);
    setTimeout(() => { isLast ? onComplete() : setSlide(i => i + 1); setAnim(false); }, 400);
  }, [anim, isLast, onComplete]);

  const goPrev = useCallback(() => {
    if (anim || slide === 0) return;
    narrationRef.current?.cancel();
    stopNarration();
    setAnim(true);
    setTimeout(() => { setSlide(i => i - 1); setAnim(false); }, 400);
  }, [anim, slide]);

  return (
    <div className="story-phase">
      <div className="story-progress">
        <div className="story-progress-bar"><div className="story-progress-fill" style={{ width: `${pct}%` }} /></div>
        <span className="story-progress-label">{slide + 1} / {STORY_SLIDES.length}</span>
      </div>
      <div className={`story-card ${anim ? 'flipping' : ''}`}>
        <div className="story-image-section">
          <img src={s.image} alt={s.title} className="story-image" onError={(e) => { e.target.style.display = 'none'; }} />
          <div className="story-image-overlay" />
        </div>
        <div className="story-text-section">
          <h2 className="story-title">{s.title}</h2>
          <p className={`story-text ${textVis ? 'revealed' : ''}`}>{s.text}</p>
          <div className={`story-highlight ${hlVis ? 'visible' : ''}`}>
            <span>✨</span><span className="story-highlight-text">{s.highlight}</span><span>✨</span>
          </div>
          <div className="story-mascot">
            <div className="mascot" style={{ width: 50, height: 50, fontSize: '1.4rem' }}>🤖</div>
            <div className="speech-bubble" style={{ fontSize: '0.8rem', padding: '8px 14px', maxWidth: 180 }}>{s.mascotText}</div>
          </div>
        </div>
      </div>
      <div className="story-nav">
        <button className="btn btn-outline btn-sm" onClick={goPrev} disabled={slide === 0} style={{ opacity: slide === 0 ? 0.3 : 1 }}>← Back</button>
        <div className="story-dots">
          {STORY_SLIDES.map((_, i) => (<div key={i} className={`story-dot ${i === slide ? 'active' : i < slide ? 'completed' : ''}`} />))}
        </div>
        <button className={`btn ${isLast ? 'btn-green' : 'btn-primary'} btn-sm`} onClick={goNext}>
          {isLast ? "🚀 Let's Explore!" : 'Next →'}
        </button>
      </div>
    </div>
  );
}
