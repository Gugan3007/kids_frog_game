import React, { useState, useEffect, useRef } from 'react';

const HungryFroggy = () => {
  // Game State
  const [target, setTarget] = useState({ a: 0, b: 0, ans: 0 });
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  
  // Animation States
  const [donutY, setDonutY] = useState(0); // 0% (top) to 100% (floor)
  const [frogState, setFrogState] = useState('idle'); // idle, tongue, eating, splat
  const [sprinkles, setSprinkles] = useState([]); // Confetti for success

  // Game Loop Speed (Gets faster as score increases)
  const speed = Math.max(30, 100 - score * 2);

  useEffect(() => {
    spawnDonut();
  }, []);

  // Falling Logic
  useEffect(() => {
    if (frogState === 'eating' || frogState === 'splat') return;

    const loop = setInterval(() => {
      setDonutY((y) => {
        if (y >= 90) {
          triggerSplat(); // Donut hit the floor!
          return 90;
        }
        return y + 0.5;
      });
    }, speed);

    return () => clearInterval(loop);
  }, [frogState, speed]);

  const spawnDonut = () => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    setTarget({ a, b, ans: a + b });
    setDonutY(-10); // Start slightly above screen
    setInput('');
    setFrogState('idle');
  };

  const triggerSplat = () => {
    setFrogState('splat');
    setTimeout(spawnDonut, 2000); // Wait a bit then restart
  };

  const checkAnswer = (e) => {
    const val = e.target.value;
    setInput(val);

    if (parseInt(val) === target.ans) {
      // SUCCESS SEQUENCE
      setFrogState('tongue'); // 1. Shoot tongue
      
      setTimeout(() => {
        setFrogState('eating'); // 2. Retract & Chew
        setScore(s => s + 1);
        createSprinkles(); // 3. Confetti
        
        setTimeout(spawnDonut, 1000); // 4. Next Donut
      }, 300); // Wait for tongue to reach donut
    }
  };

  const createSprinkles = () => {
    const newSprinkles = Array.from({ length: 10 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100 - 50,
      color: ['bg-pink-400', 'bg-yellow-400', 'bg-blue-400'][Math.floor(Math.random() * 3)]
    }));
    setSprinkles(newSprinkles);
  };

  return (
    <div className="h-screen w-full bg-sky-200 overflow-hidden flex flex-col items-center justify-end relative font-sans">
      
      {/* --- CLOUDS & DECORATION --- */}
      <div className="absolute top-10 left-10 text-white/60 text-9xl animate-pulse">☁️</div>
      <div className="absolute top-20 right-20 text-white/60 text-8xl animate-pulse delay-700">☁️</div>
      
      {/* --- SCOREBOARD --- */}
      <div className="absolute top-6 flex gap-4 z-50">
        <div className="bg-white/90 px-6 py-2 rounded-full border-4 border-pink-300 text-pink-500 font-black text-2xl shadow-lg">
          🍩 YUMS: {score}
        </div>
      </div>

      {/* --- GAME AREA --- */}
      <div className="relative w-full max-w-xl h-full flex justify-center">
        
        {/* 1. THE FALLING DONUT */}
        {frogState !== 'eating' && (
          <div 
            className={`absolute z-20 transition-all duration-[50ms] ease-linear flex flex-col items-center
              ${frogState === 'splat' ? 'scale-[1.5, 0.5] opacity-80' : 'animate-spin-slow'}`}
            style={{ top: `${donutY}%` }}
          >
            <div className="relative text-8xl drop-shadow-xl">
              {frogState === 'splat' ? '💥' : '🍩'}
              {/* Math Problem on Donut */}
              {frogState !== 'splat' && (
                <span className="absolute inset-0 flex items-center justify-center text-white font-black text-3xl drop-shadow-md">
                  {target.a}+{target.b}
                </span>
              )}
            </div>
          </div>
        )}

        {/* 2. THE FROG'S TONGUE */}
        <div 
          className={`absolute bottom-32 w-6 bg-pink-400 rounded-full origin-bottom transition-all duration-300 z-10
            ${frogState === 'tongue' ? 'h-[80%]' : 'h-0'}`}
        >
          {/* Tongue Tip */}
          <div className="w-8 h-8 bg-pink-500 rounded-full absolute -top-4 -left-1"></div>
        </div>

        {/* 3. SUCCESS SPRINKLES */}
        <div className="absolute bottom-60">
          {frogState === 'eating' && sprinkles.map(s => (
            <div 
              key={s.id} 
              className={`absolute w-3 h-3 rounded-full ${s.color} animate-confetti`}
              style={{ '--tx': `${s.x}px` }}
            />
          ))}
          {frogState === 'eating' && (
            <div className="absolute -top-20 -left-10 text-4xl font-black text-yellow-500 animate-bounce">YUM!</div>
          )}
        </div>

        {/* 4. THE FROG */}
        <div className="absolute bottom-0 z-30 flex flex-col items-center">
          {/* Face */}
          <div className={`text-[150px] leading-none transition-transform duration-300
            ${frogState === 'tongue' ? '-scale-y-100 translate-y-10' : ''}
            ${frogState === 'eating' ? 'scale-110' : ''}
            ${frogState === 'splat' ? 'grayscale opacity-80' : ''}
          `}>
            {frogState === 'splat' ? '😵' : frogState === 'eating' ? '😋' : '🐸'}
          </div>
          
          {/* Input Box (Looks like a Lilypad) */}
          <div className="relative -mt-4 mb-8">
            <div className="absolute inset-0 bg-green-500 rounded-full scale-110 blur-sm"></div>
            <input 
              type="number"
              value={input}
              onChange={checkAnswer}
              autoFocus
              className="relative w-40 h-20 bg-green-400 text-white placeholder-green-200 text-center font-black text-5xl rounded-full border-4 border-green-300 outline-none focus:ring-4 ring-yellow-300 shadow-xl"
              placeholder="?"
            />
          </div>
        </div>

        {/* 5. FLOOR (Grass) */}
        <div className="absolute bottom-0 w-[200%] h-12 bg-green-500 rounded-t-[100%]"></div>
      </div>

    </div>
  );
};

export default HungryFroggy;