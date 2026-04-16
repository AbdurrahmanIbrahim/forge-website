import React from 'react';

export default function TransformationGraphic() {
  return (
    <div className="animate-up w-full max-w-5xl h-48 md:h-64 mx-auto mt-8 mb-16 relative px-4 flex items-center justify-center">
      {/* Massive ambient glow behind the core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[300px] h-[300px] bg-accent/20 blur-[80px] rounded-full z-0 pointer-events-none"></div>

      <svg width="100%" height="100%" viewBox="0 0 1000 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="overflow-visible relative z-10">
        
        <defs>
          <filter id="hyperGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" result="blur1" />
            <feGaussianBlur stdDeviation="24" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <linearGradient id="traceLeft" x1="0" y1="0" x2="1" y2="0">
             <stop offset="0%" stopColor="rgba(255,255,255,0)" />
             <stop offset="100%" stopColor="rgba(255,255,255,0.8)" />
          </linearGradient>

          <linearGradient id="traceRight" x1="0" y1="0" x2="1" y2="0">
             <stop offset="0%" stopColor="rgba(255,100,60,0)" />
             <stop offset="100%" stopColor="#FF4A1C" />
          </linearGradient>
        </defs>

        {/* ========================================================
            LEFT SIDE: TANGLED CHAOS (Wasted Time/Money)
            ======================================================== */}
        <g strokeWidth="3" strokeLinecap="round" fill="none">
          {/* Tangled Path 1 */}
          <path d="M50 250 C 200 250, 250 50, 450 150" stroke="rgba(255,255,255,0.05)" />
          <path d="M50 250 C 200 250, 250 50, 450 150" stroke="url(#traceLeft)" strokeWidth="4" strokeDasharray="150 800" strokeDashoffset="800">
             <animate attributeName="stroke-dashoffset" from="800" to="-150" dur="3s" repeatCount="indefinite" />
          </path>
          
          {/* Tangled Path 2 */}
          <path d="M50 50 C 150 50, 300 250, 450 150" stroke="rgba(255,255,255,0.05)" />
          <path d="M50 50 C 150 50, 300 250, 450 150" stroke="url(#traceLeft)" strokeWidth="5" strokeDasharray="100 800" strokeDashoffset="800">
             <animate attributeName="stroke-dashoffset" from="800" to="-100" dur="4.2s" repeatCount="indefinite" />
          </path>
          
          {/* Tangled Path 3 */}
          <path d="M50 150 C 200 100, 350 200, 450 150" stroke="rgba(255,255,255,0.05)" />
          <path d="M50 150 C 200 100, 350 200, 450 150" stroke="url(#traceLeft)" strokeWidth="3" strokeDasharray="80 800" strokeDashoffset="800">
             <animate attributeName="stroke-dashoffset" from="800" to="-80" dur="2.5s" repeatCount="indefinite" />
          </path>

          {/* Random floating data particles stuck in the bottleneck */}
          <circle cx="200" cy="180" r="4" fill="rgba(255,255,255,0.4)">
             <animate attributeName="opacity" values="0.1; 0.8; 0.1" dur="2s" repeatCount="indefinite" />
             <animateTransform attributeName="transform" type="translate" values="0,0; 10,-10; 0,0" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="100" r="3" fill="rgba(255,255,255,0.3)">
             <animate attributeName="opacity" values="0.1; 0.6; 0.1" dur="1.5s" repeatCount="indefinite" />
             <animateTransform attributeName="transform" type="translate" values="0,0; -10,15; 0,0" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="380" cy="190" r="5" fill="rgba(255,255,255,0.5)">
             <animate attributeName="opacity" values="0.1; 0.7; 0.1" dur="2.5s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* ========================================================
            RIGHT SIDE: HIGH SPEED ALIGNED PIPELINES
            ======================================================== */}
        <g strokeLinecap="round" fill="none">
           {/* Pipeline 1 */}
           <line x1="550" y1="100" x2="950" y2="100" stroke="#FF4A1C" strokeOpacity="0.1" strokeWidth="12" />
           <line x1="550" y1="100" x2="950" y2="100" stroke="url(#traceRight)" strokeWidth="6" strokeDasharray="200 600" strokeDashoffset="600" filter="url(#hyperGlow)">
              <animate attributeName="stroke-dashoffset" from="600" to="-200" dur="1s" repeatCount="indefinite" />
           </line>
           
           {/* Pipeline 2 */}
           <line x1="550" y1="150" x2="950" y2="150" stroke="#FF4A1C" strokeOpacity="0.1" strokeWidth="16" />
           <line x1="550" y1="150" x2="950" y2="150" stroke="url(#traceRight)" strokeWidth="8" strokeDasharray="300 600" strokeDashoffset="600" filter="url(#hyperGlow)">
              <animate attributeName="stroke-dashoffset" from="600" to="-300" dur="0.8s" repeatCount="indefinite" />
           </line>

           {/* Pipeline 3 */}
           <line x1="550" y1="200" x2="950" y2="200" stroke="#FF4A1C" strokeOpacity="0.1" strokeWidth="12" />
           <line x1="550" y1="200" x2="950" y2="200" stroke="url(#traceRight)" strokeWidth="6" strokeDasharray="150 600" strokeDashoffset="600" filter="url(#hyperGlow)">
              <animate attributeName="stroke-dashoffset" from="600" to="-150" dur="1.2s" repeatCount="indefinite" />
           </line>
        </g>

        {/* ========================================================
            CENTER: THE FORGE / AI ENGINE
            ======================================================== */}
        <g transform="translate(500, 150)">
          
          {/* Pulsing Radar Rings emitting outwards */}
          <circle cx="0" cy="0" r="20" fill="none" stroke="#FF4A1C" strokeWidth="3" opacity="0">
             <animate attributeName="r" values="20; 120" dur="2s" repeatCount="indefinite" />
             <animate attributeName="opacity" values="0.6; 0" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="20" fill="none" stroke="#FF4A1C" strokeWidth="3" opacity="0">
             <animate attributeName="r" values="20; 120" dur="2s" begin="1s" repeatCount="indefinite" />
             <animate attributeName="opacity" values="0.6; 0" dur="2s" begin="1s" repeatCount="indefinite" />
          </circle>

          {/* Heavy Outer Hexagram Frame */}
          <polygon points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30" fill="#141418" stroke="#1c1c22" strokeWidth="4" />
          
          {/* Animated Dashed Tracker Ring */}
          <circle cx="0" cy="0" r="45" fill="none" stroke="#FF4A1C" strokeWidth="2" strokeDasharray="10 20" opacity="0.8">
             <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite" />
          </circle>
          
          {/* Solid Inner Shield */}
          <circle cx="0" cy="0" r="30" fill="#16161a" stroke="#FF4A1C" strokeWidth="3" filter="url(#hyperGlow)" opacity="0.3" />
          
          {/* Spinning Inner Triangle Core */}
          <polygon points="0,-20 17,10 -17,10" fill="none" stroke="#FF4A1C" strokeWidth="3" filter="url(#hyperGlow)">
             <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="4s" repeatCount="indefinite" />
          </polygon>

          {/* Hyper-glowing center dot */}
          <circle cx="0" cy="0" r="6" fill="#FFFFFF" filter="url(#hyperGlow)">
             <animate attributeName="r" values="5; 8; 5" dur="0.8s" repeatCount="indefinite" />
             <animate attributeName="opacity" values="0.8; 1; 0.8" dur="0.8s" repeatCount="indefinite" />
          </circle>
        </g>
        
        {/* ========================================================
            TYPOGRAPHY LABELS
            ======================================================== */}
        <text x="250" y="280" fill="rgba(255,255,255,0.3)" fontSize="12" fontFamily="monospace" textAnchor="middle" letterSpacing="0.2em">MANUAL BOTTLENECKS</text>
        
        <text x="500" y="280" fill="#FF4A1C" fontSize="14" fontFamily="monospace" textAnchor="middle" letterSpacing="0.25em" fontWeight="bold" filter="url(#hyperGlow)">
           AI ARCHITECTURE
           <animate attributeName="opacity" values="0.6; 1; 0.6" dur="2s" repeatCount="indefinite" />
        </text>
        
        <text x="750" y="280" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace" textAnchor="middle" letterSpacing="0.2em">SCALABLE PIPELINES</text>

      </svg>
    </div>
  );
}
