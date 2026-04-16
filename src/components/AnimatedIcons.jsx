import React from 'react';

export const AbstractAuditNode = () => (
  <svg viewBox="0 0 100 100" className="w-[120px] h-[120px] text-accent stroke-current overflow-visible" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
     
     {/* Document being searched */}
     <g transform="translate(30, 20)" strokeOpacity="0.3">
         <rect x="0" y="0" width="40" height="60" rx="4" />
         <line x1="10" y1="15" x2="30" y2="15" />
         <line x1="10" y1="25" x2="30" y2="25" />
         <line x1="10" y1="35" x2="30" y2="35" />
         <line x1="10" y1="45" x2="20" y2="45" />
     </g>
     
     <g>
       {/* Translate the lens over the document */}
       <animateTransform attributeName="transform" type="translate" 
           values="40,30; 60,35; 50,60; 35,50; 40,30" dur="6s" repeatCount="indefinite" />
       
       <g>
          {/* Subtle heartbeat scale for the lens */}
          <animateTransform attributeName="transform" type="scale" 
             values="1; 1.3; 1; 1.15; 1" dur="6s" repeatCount="indefinite" additive="sum" />
          
          {/* Magnifying Glass / Microscope lens */}
          <circle cx="0" cy="0" r="14" strokeWidth="3" fill="#0A0A14" fillOpacity="0.8" />
          <line x1="10" y1="10" x2="22" y2="22" strokeWidth="4" />
          
          {/* Inner scan pulsing */}
          <circle cx="0" cy="0" r="8" strokeOpacity="1" strokeWidth="1">
             <animate attributeName="r" values="2; 12; 2" dur="1.5s" repeatCount="indefinite"/>
             <animate attributeName="opacity" values="1; 0; 1" dur="1.5s" repeatCount="indefinite"/>
          </circle>
       </g>
     </g>
  </svg>
);

export const AbstractBuildNode = () => (
  <svg viewBox="0 0 100 100" className="w-[120px] h-[120px] text-accent stroke-current overflow-visible" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <g transform="translate(25, 25)">
      
      {/* Bottom Left Block */}
      <rect x="0" y="28" width="22" height="22" rx="4">
         <animate attributeName="y" values="-20; 28; 28; 28; -20" dur="4s" repeatCount="indefinite" keyTimes="0; 0.2; 0.8; 0.9; 1" />
         <animate attributeName="opacity" values="0; 1; 1; 1; 0" dur="4s" repeatCount="indefinite" keyTimes="0; 0.2; 0.8; 0.9; 1" />
      </rect>
      
      {/* Bottom Right Block */}
      <rect x="28" y="28" width="22" height="22" rx="4">
         <animate attributeName="y" values="-20; 28; 28; 28; -20" dur="4s" repeatCount="indefinite" begin="0.4s" keyTimes="0; 0.2; 0.8; 0.9; 1" />
         <animate attributeName="opacity" values="0; 1; 1; 1; 0" dur="4s" repeatCount="indefinite" begin="0.4s" keyTimes="0; 0.2; 0.8; 0.9; 1" />
      </rect>
      
      {/* Top Center Block */}
      <rect x="14" y="0" width="22" height="22" rx="4">
         <animate attributeName="y" values="-30; 0; 0; 0; -30" dur="4s" repeatCount="indefinite" begin="0.8s" keyTimes="0; 0.2; 0.8; 0.9; 1" />
         <animate attributeName="opacity" values="0; 1; 1; 1; 0" dur="4s" repeatCount="indefinite" begin="0.8s" keyTimes="0; 0.2; 0.8; 0.9; 1" />
      </rect>

      {/* Assembly Sparkles/Connections */}
      <circle cx="25" cy="25" r="2" fill="currentColor">
         <animate attributeName="opacity" values="0; 0; 1; 0" dur="4s" repeatCount="indefinite" begin="1.2s" keyTimes="0; 0.1; 0.2; 1" />
         <animate attributeName="r" values="2; 12; 2" dur="4s" repeatCount="indefinite" begin="1.2s" keyTimes="0; 0.1; 0.2; 1" />
      </circle>
    </g>
  </svg>
);

export const AbstractSupportNode = () => (
  <svg viewBox="0 0 100 100" className="w-[120px] h-[120px] text-accent stroke-current overflow-visible" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    
    {/* Left Human */}
    <g transform="translate(14, 35)">
       <circle cx="8" cy="10" r="5" />
       {/* Body Outline */}
       <path d="M 0 28 C 0 20, 16 20, 16 28" />
       {/* Sending pulse animation on left human */}
       <circle cx="8" cy="18" r="10" strokeOpacity="0">
          <animate attributeName="stroke-opacity" values="0; 0.5; 0" dur="3s" repeatCount="indefinite" />
          <animate attributeName="r" values="8; 25; 8" dur="3s" repeatCount="indefinite" />
       </circle>
    </g>

    {/* Right Human */}
    <g transform="translate(70, 35)">
       <circle cx="8" cy="10" r="5" />
       {/* Body Outline */}
       <path d="M 0 28 C 0 20, 16 20, 16 28" />
       {/* Receiving pulse animation on right human */}
       <circle cx="8" cy="18" r="10" strokeOpacity="0">
          <animate attributeName="stroke-opacity" values="0; 0.5; 0" dur="3s" repeatCount="indefinite" begin="1.5s" />
          <animate attributeName="r" values="8; 25; 8" dur="3s" repeatCount="indefinite" begin="1.5s" />
       </circle>
    </g>

    {/* Middle Infinity Loop scaled to fit between the humans nicely */}
    <path id="supportInfinity" d="M 50 50 C 45 40, 35 40, 35 50 C 35 60, 45 60, 50 50 C 55 40, 65 40, 65 50 C 65 60, 55 60, 50 50" strokeOpacity="0.4" strokeWidth="2" />
    
    {/* Energy traversing the loop */}
    <circle r="4" fill="currentColor">
       <animateMotion dur="3s" repeatCount="indefinite">
          <mpath href="#supportInfinity" />
       </animateMotion>
    </circle>
    <circle r="4" fill="currentColor" opacity="0.6">
       <animateMotion dur="3s" repeatCount="indefinite" begin="1.5s">
          <mpath href="#supportInfinity" />
       </animateMotion>
    </circle>

    {/* Connection Data Streams */}
    <path d="M 30 50 L 35 50" strokeWidth="2" strokeOpacity="0.5" strokeDasharray="1 3">
       <animate attributeName="stroke-dashoffset" from="4" to="0" dur="1s" repeatCount="indefinite" linear="true" />
    </path>
    <path d="M 70 50 L 65 50" strokeWidth="2" strokeOpacity="0.5" strokeDasharray="1 3">
        <animate attributeName="stroke-dashoffset" from="0" to="4" dur="1s" repeatCount="indefinite" linear="true" />
    </path>
  </svg>
);

export const FloatingBackgroundGrid = () => (
  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 z-0 pointer-events-none opacity-20 block">
    <defs>
      <pattern id="particles" width="60" height="60" patternUnits="userSpaceOnUse">
        {/* Subtle moving particles to give a sense of data flow */}
        <line x1="0" y1="30" x2="60" y2="30" stroke="#FF4A1C" strokeWidth="0.5" strokeDasharray="4 16" opacity="0.3">
           <animate attributeName="stroke-dashoffset" from="20" to="0" dur="2s" repeatCount="indefinite" linear="true" />
        </line>
        <line x1="30" y1="0" x2="30" y2="60" stroke="#FF4A1C" strokeWidth="0.5" strokeDasharray="4 16" opacity="0.3">
           <animate attributeName="stroke-dashoffset" from="0" to="20" dur="3s" repeatCount="indefinite" linear="true" />
        </line>
        <circle cx="30" cy="30" r="1" fill="#FF4A1C">
          <animate attributeName="opacity" values="0.1;0.8;0.1" dur="2s" repeatCount="indefinite" />
        </circle>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#particles)" />
  </svg>
);
