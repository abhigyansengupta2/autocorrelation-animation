import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const AutocorrelationAnimation = () => {
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const maxTime = 24; // 24 hours
  
  // Store position history for both persons
  // Person 1 moves slowly and is bigger, Person 2 moves faster
  const [positions1, setPositions1] = useState([{ x: 200, y: 150 }]);
  const [positions2, setPositions2] = useState([{ x: 200, y: 150 }]);
  
  // Calculate correlation based on time - Person 2 decays faster
  const correlation1 = Math.exp(-time / 8); // Slower decay
  const correlation2 = Math.exp(-time / 3); // Faster decay (steeper drop)
  
  useEffect(() => {
    let interval;
    if (isPlaying && time < maxTime) {
      interval = setInterval(() => {
        setTime(t => {
          const newTime = Math.min(t + 0.2, maxTime);
          
          // Update Person 1 position - smaller steps (slower movement)
          setPositions1(prev => {
            const lastPos = prev[prev.length - 1];
            const angle = Math.random() * Math.PI * 2;
            const stepSize = 3.5; // Larger steps to cover more area
            const newX = Math.max(20, Math.min(380, lastPos.x + Math.cos(angle) * stepSize));
            const newY = Math.max(20, Math.min(280, lastPos.y + Math.sin(angle) * stepSize));
            const newPositions = [...prev, { x: newX, y: newY }];
            return newPositions.slice(-120);
          });
          
          // Update Person 2 position - larger steps (faster movement)
          setPositions2(prev => {
            const lastPos = prev[prev.length - 1];
            const angle = Math.random() * Math.PI * 2;
            const stepSize = 8; // Much larger step size - moves faster and covers more area
            const newX = Math.max(20, Math.min(380, lastPos.x + Math.cos(angle) * stepSize));
            const newY = Math.max(20, Math.min(280, lastPos.y + Math.sin(angle) * stepSize));
            const newPositions = [...prev, { x: newX, y: newY }];
            return newPositions.slice(-120);
          });
          
          return newTime;
        });
      }, 100);
    } else if (time >= maxTime) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, time]);
  
  const reset = () => {
    setTime(0);
    setIsPlaying(false);
    setPositions1([{ x: 200, y: 150 }]);
    setPositions2([{ x: 200, y: 150 }]);
  };
  
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };
  
  const currentPos1 = positions1[positions1.length - 1];
  const currentPos2 = positions2[positions2.length - 1];
  const startPos = positions1[0]; // Same start for both
  
  // Calculate actual distances from start
  const distance1 = Math.sqrt(
    Math.pow(currentPos1.x - startPos.x, 2) + 
    Math.pow(currentPos1.y - startPos.y, 2)
  );
  
  const distance2 = Math.sqrt(
    Math.pow(currentPos2.x - startPos.x, 2) + 
    Math.pow(currentPos2.y - startPos.y, 2)
  );
  
  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-b from-blue-50 to-purple-50 rounded-lg shadow-lg">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Two Walkers: Fast vs Slow</h2>
        <p className="text-lg text-gray-600">Watch how faster movement leads to faster loss of correlation!</p>
      </div>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Left panel - Movement visualization */}
        <div className="bg-white rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Both Persons Moving</h3>
          
          <svg width="400" height="300" className="border-2 border-gray-200 rounded bg-gray-50">
            {/* Draw Person 1 path (blue - slower) */}
            {positions1.length > 1 && (
              <path
                d={positions1.map((pos, i) => `${i === 0 ? 'M' : 'L'} ${pos.x} ${pos.y}`).join(' ')}
                stroke="#93c5fd"
                strokeWidth="2"
                fill="none"
                opacity="0.5"
              />
            )}
            
            {/* Draw Person 2 path (orange - faster) */}
            {positions2.length > 1 && (
              <path
                d={positions2.map((pos, i) => `${i === 0 ? 'M' : 'L'} ${pos.x} ${pos.y}`).join(' ')}
                stroke="#fb923c"
                strokeWidth="2"
                fill="none"
                opacity="0.5"
              />
            )}
            
            {/* Starting position marker - same for both */}
            <g>
              <circle cx={startPos.x} cy={startPos.y} r="10" fill="#10b981" opacity="0.3" />
              <circle cx={startPos.x} cy={startPos.y} r="5" fill="#10b981" />
              <text x={startPos.x} y={startPos.y - 18} fontSize="12" fill="#10b981" fontWeight="bold" textAnchor="middle">
                START
              </text>
            </g>
            
            {/* Connection line from start to Person 1 */}
            <line 
              x1={startPos.x} 
              y1={startPos.y} 
              x2={currentPos1.x} 
              y2={currentPos1.y}
              stroke="#3b82f6"
              strokeWidth="1"
              strokeDasharray="5,5"
              opacity="0.4"
            />
            
            {/* Connection line from start to Person 2 */}
            <line 
              x1={startPos.x} 
              y1={startPos.y} 
              x2={currentPos2.x} 
              y2={currentPos2.y}
              stroke="#f97316"
              strokeWidth="1"
              strokeDasharray="5,5"
              opacity="0.4"
            />
            
            {/* Person 1 - slower walker (blue) - BIGGER SIZE */}
            <g>
              <circle cx={currentPos1.x} cy={currentPos1.y - 15} r="10" fill="#3b82f6" />
              <ellipse cx={currentPos1.x} cy={currentPos1.y} rx="8" ry="12" fill="#3b82f6" />
              <ellipse cx={currentPos1.x} cy={currentPos1.y + 14} rx="9" ry="3" fill="#000" opacity="0.2" />
              <text x={currentPos1.x} y={currentPos1.y + 30} fontSize="11" fill="#3b82f6" fontWeight="bold" textAnchor="middle">
                P1
              </text>
            </g>
            
            {/* Person 2 - faster walker (orange) */}
            <g>
              <circle cx={currentPos2.x} cy={currentPos2.y - 12} r="7" fill="#f97316" />
              <ellipse cx={currentPos2.x} cy={currentPos2.y} rx="5" ry="8" fill="#f97316" />
              <ellipse cx={currentPos2.x} cy={currentPos2.y + 10} rx="6" ry="2" fill="#000" opacity="0.2" />
              <text x={currentPos2.x} y={currentPos2.y + 25} fontSize="10" fill="#f97316" fontWeight="bold" textAnchor="middle">
                P2
              </text>
            </g>
          </svg>
          
          <div className="mt-4 space-y-2">
            <div className="bg-gray-50 p-3 rounded">
              <div className="text-sm text-gray-600">Time Passed</div>
              <div className="text-2xl font-bold text-gray-800">{time.toFixed(1)} hours</div>
            </div>
            <div className="bg-blue-50 p-3 rounded">
              <div className="text-sm text-gray-600">Person 1 Distance (Slow Walker)</div>
              <div className="text-xl font-bold text-blue-600">{distance1.toFixed(0)} steps away</div>
            </div>
            <div className="bg-orange-50 p-3 rounded">
              <div className="text-sm text-gray-600">Person 2 Distance (Fast Walker)</div>
              <div className="text-xl font-bold text-orange-600">{distance2.toFixed(0)} steps away</div>
            </div>
          </div>
        </div>
        
        {/* Right panel - Correlation graph comparison */}
        <div className="bg-white rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Autocorrelation Comparison</h3>
          
          <svg width="400" height="300" className="border-2 border-gray-200 rounded bg-gray-50">
            {/* Draw axes */}
            <line x1="60" y1="260" x2="380" y2="260" stroke="#000" strokeWidth="2" />
            <line x1="60" y1="20" x2="60" y2="260" stroke="#000" strokeWidth="2" />
            
            {/* Y-axis labels */}
            <text x="40" y="25" fontSize="12" textAnchor="end" fontWeight="bold">100%</text>
            <text x="40" y="265" fontSize="12" textAnchor="end" fontWeight="bold">0%</text>
            <text x="15" y="150" fontSize="13" fontWeight="bold" textAnchor="middle" transform="rotate(-90 15 150)">
              Correlation
            </text>
            
            {/* X-axis labels */}
            <text x="60" y="280" fontSize="12" textAnchor="middle">0</text>
            <text x="220" y="280" fontSize="12" textAnchor="middle">12</text>
            <text x="380" y="280" fontSize="12" textAnchor="middle">24</text>
            <text x="220" y="295" fontSize="13" fontWeight="bold" textAnchor="middle">
              Time (hours)
            </text>
            
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map(fraction => (
              <line
                key={fraction}
                x1="60"
                y1={260 - fraction * 240}
                x2="380"
                y2={260 - fraction * 240}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            ))}
            
            {/* Draw Person 1 correlation curve (blue - slower decay) */}
            <path
              d={Array.from({ length: 100 }, (_, i) => {
                const t = (i / 99) * maxTime;
                const corr = Math.exp(-t / 8);
                const x = 60 + (t / maxTime) * 320;
                const y = 260 - corr * 240;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
            />
            
            {/* Draw Person 2 correlation curve (orange - faster decay, steeper) */}
            <path
              d={Array.from({ length: 100 }, (_, i) => {
                const t = (i / 99) * maxTime;
                const corr = Math.exp(-t / 3);
                const x = 60 + (t / maxTime) * 320;
                const y = 260 - corr * 240;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#f97316"
              strokeWidth="3"
              fill="none"
            />
            
            {/* Current point on Person 1 curve */}
            <circle
              cx={60 + (time / maxTime) * 320}
              cy={260 - correlation1 * 240}
              r="6"
              fill="#3b82f6"
              stroke="#fff"
              strokeWidth="2"
            />
            
            {/* Current point on Person 2 curve */}
            <circle
              cx={60 + (time / maxTime) * 320}
              cy={260 - correlation2 * 240}
              r="6"
              fill="#f97316"
              stroke="#fff"
              strokeWidth="2"
            />
            
            {/* Legend */}
            <g transform="translate(240, 40)">
              <line x1="0" y1="0" x2="30" y2="0" stroke="#3b82f6" strokeWidth="3" />
              <text x="35" y="5" fontSize="11" fill="#3b82f6" fontWeight="bold">Person 1 (Slow)</text>
              
              <line x1="0" y1="20" x2="30" y2="20" stroke="#f97316" strokeWidth="3" />
              <text x="35" y="25" fontSize="11" fill="#f97316" fontWeight="bold">Person 2 (Fast)</text>
            </g>
          </svg>
          
          <div className="mt-4 space-y-2">
            <div className="bg-blue-50 p-3 rounded">
              <div className="text-sm text-gray-600">Person 1 Correlation</div>
              <div className="text-xl font-bold text-blue-600">{(correlation1 * 100).toFixed(1)}%</div>
            </div>
            <div className="bg-orange-50 p-3 rounded">
              <div className="text-sm text-gray-600">Person 2 Correlation</div>
              <div className="text-xl font-bold text-orange-600">{(correlation2 * 100).toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Controls */}
      <div className="flex justify-center gap-4 my-6">
        <button
          onClick={togglePlay}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          <RotateCcw size={20} />
          Reset
        </button>
      </div>
      
      {/* Detailed comparative explanation */}
      <div className="bg-white rounded-lg p-6 space-y-4">
        <h3 className="text-xl font-bold text-gray-800">Comparative Analysis: Why Speed Matters for Autocorrelation</h3>
        
        <p className="text-gray-700 leading-relaxed">
          This animation reveals one of the most important principles in understanding autocorrelation. Both persons start at exactly the same green dot at time zero, but they move at different speeds. Person One, shown in blue, takes small careful steps. Person Two, shown in orange, takes much larger steps and moves about two and a half times faster than Person One. At the beginning, both are perfectly correlated with their starting position because neither has moved yet. Both correlation values sit at one hundred percent.
        </p>
        
        <p className="text-gray-700 leading-relaxed">
          As you press play and watch time unfold, something fascinating happens. The orange walker, Person Two, rapidly wanders away from the starting point. Their path becomes a wide, sprawling orange trail that covers much more ground. Meanwhile, the blue walker, Person One, stays relatively closer to the starting area. Their blue trail is more compact and confined. After just a few hours, you can already see Person Two has traveled much farther than Person One, even though they have experienced the same amount of time.
        </p>
        
        <p className="text-gray-700 leading-relaxed">
          Now look at the graph on the right side, and you will see why this speed difference is so important for autocorrelation. The orange curve representing Person Two drops much more steeply than the blue curve representing Person One. This steeper drop is the visual signature of faster decorrelation. By the time just six or seven hours have passed, Person Two's correlation has already fallen below fifty percent, meaning their starting position has lost most of its predictive power about where they are now. But Person One's correlation is still above seventy percent at this same moment, because they have not wandered as far.
        </p>
        
        <p className="text-gray-700 leading-relaxed">
          The key insight here is that the rate at which you lose correlation depends directly on how fast you are moving through space. If you move slowly, you stay near your starting point longer, and your correlation decays gradually over a longer time scale. If you move quickly, you rapidly explore new territory far from where you began, and your correlation with the starting position plummets much faster. The mathematical relationship is beautifully simple. The faster walker decorrelates more steeply because they are accumulating distance from the origin at a faster rate.
        </p>
        
        <p className="text-gray-700 leading-relaxed">
          By the time twenty-four hours have elapsed, both walkers have substantially decorrelated from their starting positions, but Person Two reached this state of near-zero correlation much earlier in the journey. Their orange curve has been hugging the bottom of the graph for many hours already, while Person One's blue curve only gradually approached zero. This difference in the steepness of the decay curves is what scientists call having different correlation times or different relaxation times.
        </p>
        
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
          <p className="text-gray-700 leading-relaxed">
            <span className="font-semibold">Everyday analogy for kids:</span> Imagine two children leaving a playground. One child walks slowly and stays on the sidewalk near the playground. If you close your eyes for five minutes and then try to guess where the slow walker is, you will probably guess correctly because they have not gone far. But the other child runs quickly and takes a bus across town. If you close your eyes for the same five minutes, you have almost no idea where the fast child is now because they could be anywhere. The fast child's position has decorrelated from the playground much more quickly than the slow child's position, even though the same amount of time passed for both of them.
          </p>
        </div>
        
        <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
          <p className="text-gray-700 leading-relaxed">
            <span className="font-semibold">Scientific significance:</span> In molecular systems, different types of motion have vastly different speeds, and therefore vastly different autocorrelation decay rates. A small molecule in water might decorrelate from its initial position in picoseconds because it moves very quickly through random thermal collisions. A large protein molecule in the same water decorrelates much more slowly because its greater mass means it moves more sluggishly. A polymer chain decorrelates even more slowly because it is entangled with other chains. By measuring these different autocorrelation decay curves experimentally, scientists can distinguish between different types of molecular motion and learn about the physical properties of materials like viscosity, diffusion coefficients, and relaxation times.
          </p>
        </div>
        
        <div className="bg-purple-50 border-l-4 border-purple-400 p-4">
          <p className="text-gray-700 leading-relaxed">
            <span className="font-semibold">The mathematical connection:</span> For those ready for a slightly more advanced understanding, the steepness of the autocorrelation decay is characterized by a time constant. Person One has a longer time constant, meaning it takes more time for their correlation to drop to certain levels. Person Two has a shorter time constant, so their correlation reaches those same levels much faster. The exact shape of these curves follows exponential decay functions, where Person Two's exponent has a larger coefficient, creating that steeper downward slope. When scientists fit experimental autocorrelation data to these exponential functions, they extract these time constants, which directly tell them about the underlying rates of motion in the system they are studying.
          </p>
        </div>
        
        <p className="text-gray-700 leading-relaxed">
          The beauty of this comparative view is that it shows you both the cause, which is the difference in movement speed shown on the left, and the effect, which is the difference in correlation decay steepness shown on the right, all in one integrated picture. You can see with your own eyes how faster motion translates directly into steeper autocorrelation decay. This visual connection between spatial wandering and temporal correlation is what makes autocorrelation such a powerful tool for understanding dynamic systems across all of science, from studying atoms in crystals to analyzing stock market fluctuations to understanding brain activity patterns.
        </p>
      </div>
    </div>
  );
};

export default AutocorrelationAnimation;