import React, { useState, useCallback, useEffect, useRef } from 'react';
import { narrate, stopNarration, sounds } from '../utils/audio';
import { celebrate, cheer, say } from '../utils/audio';
import EqualGroupDiagram from './EqualGroupDiagram';
import { simulateStation1Intro, simulateStation2Intro, simulateStation3Intro } from '../utils/narration';

const STATIONS = [
  { id: 0, title: 'Share Equally', subtitle: 'Concrete Sharing', icon: '🪙' },
  { id: 1, title: 'Spot Equal Sharing', subtitle: 'Pictorial Recognition', icon: '👁️' },
  { id: 2, title: 'Division Sentence', subtitle: 'Abstract Math', icon: '📝' },
];

const S1_ROUNDS = [
  { total: 6, groupsCount: 2, name: 'chests', emoji: '🪙', containerName: 'Chest' },
  { total: 12, groupsCount: 3, name: 'bags', emoji: '💎', containerName: 'Bag' },
  { total: 15, groupsCount: 5, name: 'pools', emoji: '🐟', containerName: 'Pool' },
];

// ═══════════════════════════════════════════════════
// STATION 1: Share Equally (Concrete)
// ═══════════════════════════════════════════════════
function Station1({ audioEnabled, onNext }) {
  const [round, setRound] = useState(0);
  const [groups, setGroups] = useState([]);
  const [pool, setPool] = useState(0);
  const [done, setDone] = useState(false);
  const [errorFeedback, setErrorFeedback] = useState('');
  const narRef = useRef(null);

  const currentRound = S1_ROUNDS[round];

  useEffect(() => {
    if (currentRound) {
      setGroups(Array(currentRound.groupsCount).fill(0));
      setPool(currentRound.total);
      setDone(false);
      setErrorFeedback('');
    }
  }, [round, currentRound]);

  useEffect(() => {
    if (audioEnabled && currentRound) {
      narRef.current = narrate(simulateStation1Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [round, audioEnabled]);

  const handleAddToGroup = (gi) => {
    if (done || pool === 0) return;
    sounds.click();
    
    const newGroups = [...groups];
    newGroups[gi]++;
    setGroups(newGroups);
    
    const newPool = pool - 1;
    setPool(newPool);

    if (newPool === 0) {
      // Check if all groups are equal
      const firstVal = newGroups[0];
      const allEqual = newGroups.every(g => g === firstVal);
      
      if (allEqual) {
        setDone(true);
        sounds.correct();
        narRef.current?.cancel();
        if (audioEnabled) {
          narRef.current = narrate([
            celebrate(`${currentRound.total} shared equally into ${currentRound.groupsCount} groups is ${firstVal} in each!`),
            cheer("Excellent sharing!")
          ], true);
        }
      } else {
        sounds.wrong();
        setErrorFeedback("Oops! The groups are not equal. Tap Reset to try sharing again!");
      }
    }
  };

  const handleReset = () => {
    sounds.click();
    setGroups(Array(currentRound.groupsCount).fill(0));
    setPool(currentRound.total);
    setDone(false);
    setErrorFeedback('');
  };

  if (!currentRound) return null;

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>🪙 Share Equally</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Share <strong style={{ color: 'var(--gold)' }}>{currentRound.total}</strong> {currentRound.emoji} equally into{' '}
        <strong style={{ color: 'var(--coral)' }}>{currentRound.groupsCount}</strong> {currentRound.name}. Tap a box to place one!
      </p>

      {/* Item Pool Container */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '2px dashed rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        padding: '16px 24px',
        margin: '0 auto 24px auto',
        maxWidth: 500,
        minHeight: 80,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        {pool > 0 ? (
          Array(pool).fill(0).map((_, i) => (
            <span key={i} style={{ fontSize: '2rem', animation: 'dotCountUp 0.3s ease' }}>{currentRound.emoji}</span>
          ))
        ) : (
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
            All items shared!
          </span>
        )}
      </div>

      {/* Group Boxes Area */}
      <div className="group-circles-area" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
        {groups.map((count, gi) => (
          <div key={gi}
               className={`group-circle ${done ? 'complete' : pool > 0 ? 'highlight' : 'error'}`}
               onClick={() => handleAddToGroup(gi)}
               style={{
                 width: 110,
                 height: 110,
                 borderRadius: 16,
                 border: '2px solid rgba(255,255,255,0.15)',
                 display: 'flex',
                 flexDirection: 'column',
                 justifyContent: 'space-between',
                 padding: 10,
                 cursor: pool > 0 ? 'pointer' : 'default',
                 background: 'rgba(255,255,255,0.06)'
               }}>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
              {Array(count).fill(0).map((_, i) => (
                <span key={i} style={{ fontSize: '1.2rem', animation: 'dotCountUp 0.3s ease' }}>{currentRound.emoji}</span>
              ))}
            </div>
            <div className="group-circle-counter" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {currentRound.containerName} {gi + 1}: {count}
            </div>
          </div>
        ))}
      </div>

      {errorFeedback && (
        <div style={{ margin: '12px 0', animation: 'bounceIn 0.3s' }}>
          <p style={{ color: 'var(--coral)', fontWeight: 600, fontSize: '0.9rem' }}>{errorFeedback}</p>
          <button className="btn btn-outline btn-sm" onClick={handleReset} style={{ marginTop: 8 }}>
            🔄 Reset & Retry
          </button>
        </div>
      )}

      {done && (
        <div style={{ animation: 'bounceIn 0.5s' }}>
          <div className="group-diagram-label" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--green-light)', margin: '12px 0' }}>
            {currentRound.total} shared equally into {currentRound.groupsCount} groups = {currentRound.total / currentRound.groupsCount} each! 🎉
          </div>
          <div style={{ margin: '16px 0' }}>
            <EqualGroupDiagram numGroups={currentRound.groupsCount} groupSize={currentRound.total / currentRound.groupsCount} objectEmoji={currentRound.emoji} animated={true} size="small" divisionMode={true} />
          </div>
          <button className={`btn ${round < 2 ? 'btn-outline' : 'btn-primary'}`} onClick={() => round < 2 ? setRound(r => r + 1) : onNext()}>
            {round < 2 ? 'Try Another →' : 'Next Station →'}
          </button>
        </div>
      )}
      <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {Math.min(round + 1, 3)} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// STATION 2: Spot Equal Sharing (Pictorial)
// ═══════════════════════════════════════════════════
const S2_ROUNDS = [
  { emoji: '🥕', title: 'Feeding Rabbits', correct: [4, 4, 4], wrong1: [5, 3, 4], wrong2: [4, 5, 3] },
  { emoji: '🧁', title: 'Party Cupcakes', correct: [3, 3, 3, 3], wrong1: [3, 2, 4, 3], wrong2: [4, 3, 3, 2] },
  { emoji: '🐟', title: 'Feeding Seals', correct: [6, 6], wrong1: [5, 7], wrong2: [4, 8] },
];

function Station2({ audioEnabled, onNext }) {
  const [round, setRound] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const narRef = useRef(null);

  const [arrangements, setArrangements] = useState([]);
  const [correctIdx, setCorrectIdx] = useState(0);

  const currentRound = S2_ROUNDS[round];

  useEffect(() => {
    if (currentRound) {
      const equalArr = { groups: currentRound.correct, isEqual: true };
      const unequal1 = { groups: currentRound.wrong1, isEqual: false };
      const unequal2 = { groups: currentRound.wrong2, isEqual: false };
      
      const shuffled = [equalArr, unequal1, unequal2].sort(() => Math.random() - 0.5);
      setArrangements(shuffled);
      setCorrectIdx(shuffled.findIndex(a => a.isEqual));
      setAnswered(false);
      setSelectedIdx(null);
    }
  }, [round, currentRound]);

  useEffect(() => {
    if (audioEnabled && currentRound) {
      narRef.current = narrate(simulateStation2Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [round, audioEnabled]);

  const handleSelect = (idx) => {
    if (answered) return;
    setSelectedIdx(idx);
    setAnswered(true);
    if (idx === correctIdx) {
      sounds.correct();
      narRef.current?.cancel();
      if (audioEnabled) {
        narRef.current = narrate([celebrate("That is the equal group! Every group has the same number.")], true);
      }
    } else {
      sounds.wrong();
    }
  };

  if (!currentRound) return null;

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>👁️ Spot the Equal Sharing</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Which arrangement shows <strong style={{ color: 'var(--gold)' }}>equal sharing</strong> (same number in each)? Tap to choose!
      </p>

      <div className="arrangement-grid" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
        {arrangements.map((arr, idx) => (
          <div key={idx}
               className={`arrangement-card ${answered && idx === correctIdx ? 'correct-reveal' : ''} ${answered && idx === selectedIdx && idx !== correctIdx ? 'wrong-reveal' : ''} ${selectedIdx === idx && !answered ? 'selected' : ''}`}
               onClick={() => handleSelect(idx)}
               style={{
                 padding: 20,
                 background: 'rgba(255,255,255,0.05)',
                 border: '2px solid rgba(255,255,255,0.1)',
                 borderRadius: 16,
                 cursor: answered ? 'default' : 'pointer',
                 minWidth: 150,
                 display: 'flex',
                 flexDirection: 'column',
                 alignItems: 'center',
                 justifyContent: 'center'
               }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
              {arr.groups.map((count, gi) => (
                <div key={gi} style={{ display: 'flex', gap: 4, padding: '4px 8px', background: 'rgba(255,255,255,0.08)', borderRadius: 8 }}>
                  {Array(count).fill(0).map((_, i) => (
                    <span key={i} style={{ fontSize: '1.2rem' }}>{currentRound.emoji}</span>
                  ))}
                </div>
              ))}
            </div>
            {answered && idx === correctIdx && <div style={{ color: 'var(--green-light)', fontSize: '0.85rem', marginTop: 12, fontWeight: 700 }}>✅ Equal Sharing!</div>}
            {answered && idx === selectedIdx && idx !== correctIdx && <div style={{ color: 'var(--coral)', fontSize: '0.85rem', marginTop: 12, fontWeight: 700 }}>❌ Not Equal</div>}
          </div>
        ))}
      </div>

      {answered && (
        <div style={{ marginTop: 20, animation: 'bounceIn 0.5s' }}>
          <button className={`btn ${round < 2 ? 'btn-outline' : 'btn-primary'}`} onClick={() => round < 2 ? setRound(r => r + 1) : onNext()}>
            {round < 2 ? 'Try Another →' : 'Next Station →'}
          </button>
        </div>
      )}
      <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {Math.min(round + 1, 3)} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// STATION 3: Division Sentence (Abstract)
// ═══════════════════════════════════════════════════
const S3_ROUNDS = [
  { total: 6, groups: 2, quotient: 3, emoji: '🪙' },
  { total: 12, groups: 3, quotient: 4, emoji: '💎' },
  { total: 15, groups: 5, quotient: 3, emoji: '🐟' },
];

function Station3({ audioEnabled, onComplete }) {
  const [round, setRound] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [done, setDone] = useState(false);
  const narRef = useRef(null);

  const currentRound = S3_ROUNDS[round];

  useEffect(() => {
    setInputVal('');
    setShowHint(false);
    setDone(false);
  }, [round]);

  useEffect(() => {
    if (audioEnabled && currentRound) {
      narRef.current = narrate(simulateStation3Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [round, audioEnabled]);

  const handleNumClick = (n) => {
    if (done) return;
    const newVal = inputVal + n;
    setInputVal(newVal);
    sounds.click();

    const expected = currentRound.quotient;

    if (parseInt(newVal) === expected) {
      setDone(true);
      sounds.correct();
      narRef.current?.cancel();
      if (audioEnabled) {
        narRef.current = narrate([celebrate(`Correct! ${currentRound.total} divided by ${currentRound.groups} equals ${expected}!`)], true);
      }
    } else if (newVal.length >= String(expected).length) {
      sounds.wrong();
      setTimeout(() => setInputVal(''), 500);
    }
  };

  const handleComplete = () => { narRef.current?.cancel(); stopNarration(); onComplete(); };

  if (!currentRound) return null;

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>📝 Division Sentence</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
        Fill in the missing quotient! Use the number pad.
      </p>

      <div className="sentence-row" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        fontSize: '2.5rem',
        fontWeight: 700,
        margin: '24px 0',
        fontFamily: 'var(--font-display)'
      }}>
        <span className="given-value">{currentRound.total}</span>
        <span className="sentence-operator" style={{ color: 'var(--coral)' }}>÷</span>
        <span className="given-value">{currentRound.groups}</span>
        <span className="sentence-equals">=</span>
        <div className={`blank-input ${done ? 'correct' : inputVal ? 'filled' : ''}`}
             style={{
               width: 70,
               height: 70,
               border: '3px dashed var(--gold)',
               borderRadius: 16,
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               color: done ? 'var(--green-light)' : 'var(--gold)',
               background: done ? 'rgba(76, 175, 80, 0.1)' : 'transparent',
               animation: done ? 'bounce 0.5s ease' : 'none'
             }}>
          {inputVal || (done ? currentRound.quotient : '?')}
        </div>
      </div>

      <button className="btn btn-sm btn-outline" onClick={() => setShowHint(!showHint)} style={{ marginBottom: 24 }}>
        {showHint ? 'Hide Hint' : `Show Hint ${currentRound.emoji}`}
      </button>

      {showHint && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24, animation: 'slideUp 0.3s' }}>
          <EqualGroupDiagram numGroups={currentRound.groups} groupSize={currentRound.quotient} missingSlot="groupSize" objectEmoji={currentRound.emoji} animated={true} size="small" divisionMode={true} />
        </div>
      )}

      {/* Number Pad */}
      {!done && (
        <div className="number-pad" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 10,
          maxWidth: 240,
          margin: '0 auto 20px auto'
        }}>
          {[1,2,3,4,5,6,7,8,9].map(n => (
            <button key={n} className="num-pad-btn" onClick={() => handleNumClick(String(n))}>
              {n}
            </button>
          ))}
          <button className="num-pad-btn" onClick={() => setInputVal('')}>Clear</button>
          <button className="num-pad-btn" onClick={() => handleNumClick('0')}>0</button>
        </div>
      )}

      {done && (
        <div style={{ marginTop: 24, animation: 'bounceIn 0.5s' }}>
          {round < 2 ? (
            <button className="btn btn-outline" onClick={() => setRound(r => r + 1)}>Try Another →</button>
          ) : (
            <button className="btn btn-primary btn-lg" onClick={handleComplete}>🎉 Complete Simulation!</button>
          )}
        </div>
      )}

      <div style={{ marginTop: 24, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {Math.min(round + 1, 3)} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// Main SimulatePhase
// ═══════════════════════════════════════════════════
export default function SimulatePhase({ onComplete, audioEnabled }) {
  const [station, setStation] = useState(0);
  const nextStation = useCallback(() => { if (station < 2) setStation(s => s + 1); }, [station]);

  return (
    <div className="simulate-phase">
      <div className="simulate-header">
        <h3 className="simulate-label">🧪 Simulate</h3>
        <p className="simulate-sublabel">Explore and discover — no wrong answers!</p>
      </div>
      <div className="progress-dots" style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 20 }}>
        {STATIONS.map((s, i) => (
          <div key={i} className="simulate-dot-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div className={`progress-dot ${i === station ? 'active' : i < station ? 'completed' : ''}`}
                 style={{
                   width: 14,
                   height: 14,
                   borderRadius: '50%',
                   background: i === station ? 'var(--gold)' : i < station ? 'var(--green-light)' : 'rgba(255,255,255,0.2)',
                   boxShadow: i === station ? '0 0 10px var(--gold)' : 'none',
                   transition: 'all 0.3s ease'
                 }} />
            <span className="simulate-dot-label" style={{ fontSize: '1.2rem', marginTop: 4 }}>{s.icon}</span>
            <span style={{ fontSize: '0.75rem', color: i === station ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: i === station ? 700 : 400 }}>{s.title}</span>
          </div>
        ))}
      </div>
      <div className="glass-card" style={{ maxWidth: 800, width: '100%', animation: 'slideUp 0.4s ease', margin: '0 auto' }}>
        {station === 0 && <Station1 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 1 && <Station2 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 2 && <Station3 audioEnabled={audioEnabled} onComplete={onComplete} />}
      </div>
    </div>
  );
}
