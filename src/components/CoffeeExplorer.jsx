import React from 'react';
import { motion } from 'framer-motion';

/**
 * CoffeeExplorer - A premium SVG-based interactive miniature coffee explorer character.
 * Poses supported:
 *  - 'idle': Standing and waving
 *  - 'walking': Walking cycle
 *  - 'pointing': Pointing towards features
 *  - 'smelling': Eyes closed, smelling coffee aroma
 *  - 'carrying': Carrying a giant coffee bean
 *  - 'sleeping': Resting, Zzz bubbles
 *  - 'celebrating': Hands up, confetti
 *  - 'binoculars': Looking through binoculars
 *  - 'pouring': Pouring coffee from a kettle
 *  - 'sitting': Sitting relaxed
 */
export default function CoffeeExplorer({ pose = 'idle', className = '', speech = '', onClick }) {
  // Common vector subcomponents
  const Hair = () => (
    <path
      d="M30 25 C15 25, 10 35, 10 45 C15 45, 20 40, 25 42 C30 44, 32 38, 40 40 C48 42, 50 35, 52 45 C55 35, 50 25, 30 25 Z"
      fill="#3B2418"
    />
  );

  const Glasses = () => (
    <g>
      {/* Left frame */}
      <circle cx="22" cy="48" r="7" fill="none" stroke="#C9A227" strokeWidth="2" />
      {/* Right frame */}
      <circle cx="38" cy="48" r="7" fill="none" stroke="#C9A227" strokeWidth="2" />
      {/* Bridge */}
      <path d="M29 48 Q30 46 31 48" fill="none" stroke="#C9A227" strokeWidth="2" />
      {/* Sides */}
      <path d="M15 48 H11" fill="none" stroke="#C9A227" strokeWidth="1.5" />
      <path d="M45 48 H49" fill="none" stroke="#C9A227" strokeWidth="1.5" />
    </g>
  );

  const FaceDetails = (isClosedEyes = false, lookingRight = false) => (
    <g>
      {/* Eyes */}
      {isClosedEyes ? (
        <>
          <path d="M18 48 Q22 51 24 48" fill="none" stroke="#3B2418" strokeWidth="2" strokeLinecap="round" />
          <path d="M34 48 Q38 51 40 48" fill="none" stroke="#3B2418" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : lookingRight ? (
        <>
          <circle cx="24" cy="48" r="2.5" fill="#3B2418" />
          <circle cx="39" cy="48" r="2.5" fill="#3B2418" />
          <circle cx="25" cy="47" r="0.8" fill="#FFF" />
          <circle cx="40" cy="47" r="0.8" fill="#FFF" />
        </>
      ) : (
        <>
          <circle cx="22" cy="48" r="2.5" fill="#3B2418" />
          <circle cx="38" cy="48" r="2.5" fill="#3B2418" />
          <circle cx="23" cy="47" r="0.8" fill="#FFF" />
          <circle cx="39" cy="47" r="0.8" fill="#FFF" />
        </>
      )}
      {/* Blushing cheeks */}
      <circle cx="16" cy="54" r="3.5" fill="#FFA4A4" opacity="0.6" />
      <circle cx="44" cy="54" r="3.5" fill="#FFA4A4" opacity="0.6" />
      {/* Smile */}
      <path d="M26 55 Q30 59 34 55" fill="none" stroke="#3B2418" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );

  const Head = ({ isClosedEyes = false, lookingRight = false }) => (
    <g>
      {/* Head skin */}
      <circle cx="30" cy="48" r="20" fill="#FFE0C8" />
      {/* Hair */}
      <Hair />
      {/* Face details */}
      {FaceDetails(isClosedEyes, lookingRight)}
      {/* Glasses */}
      <Glasses />
      {/* Ear */}
      <circle cx="10" cy="48" r="3.5" fill="#FFE0C8" />
      <circle cx="50" cy="48" r="3.5" fill="#FFE0C8" />
    </g>
  );

  const Apron = () => (
    <g>
      {/* Shirt */}
      <path d="M20 68 L40 68 L42 85 L18 85 Z" fill="#D91F1F" />
      {/* Apron main body */}
      <path d="M22 71 H38 L36 95 H24 Z" fill="#3B2418" />
      {/* Apron straps */}
      <path d="M22 71 L20 68" stroke="#3B2418" strokeWidth="2" fill="none" />
      {/* Pocket */}
      <path d="M26 80 H34 V87 H26 Z" fill="#523B2F" />
      {/* Gold brand mark 'K' on pocket */}
      <text x="30" y="86" fontSize="6" fontWeight="bold" fill="#C9A227" textAnchor="middle" fontFamily="sans-serif">K</text>
    </g>
  );

  // SVG dimensions: 100x120 pixels
  const renderSVG = () => {
    switch (pose) {
      case 'walking':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Animated Coffee Explorer Walking */}
            <g>
              {/* Walking Legs */}
              <motion.path
                d="M25 95 L20 112"
                stroke="#3B2418"
                strokeWidth="5"
                strokeLinecap="round"
                animate={{ d: ["M25 95 L20 112", "M25 95 L29 110", "M25 95 L20 112"] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M35 95 L39 112"
                stroke="#3B2418"
                strokeWidth="5"
                strokeLinecap="round"
                animate={{ d: ["M35 95 L39 112", "M35 95 L31 110", "M35 95 L39 112"] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "linear", delay: 0.3 }}
              />
              
              {/* Apron & Body */}
              <Apron />

              {/* Head */}
              <motion.g
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 0.3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Head lookingRight={true} />
              </motion.g>

              {/* Arms swing */}
              <motion.path
                d="M19 72 L12 85"
                stroke="#FFE0C8"
                strokeWidth="4"
                strokeLinecap="round"
                animate={{ d: ["M19 72 L12 85", "M19 72 L22 80", "M19 72 L12 85"] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M41 72 L48 85"
                stroke="#FFE0C8"
                strokeWidth="4"
                strokeLinecap="round"
                animate={{ d: ["M41 72 L48 85", "M41 72 L38 80", "M41 72 L48 85"] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "linear", delay: 0.3 }}
              />
            </g>
          </svg>
        );

      case 'pointing':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Explorer pointing right */}
            <g>
              {/* Standing Legs */}
              <path d="M26 95 H24 V112 H28 Z" fill="#3B2418" />
              <path d="M34 95 H36 V112 H32 Z" fill="#3B2418" />
              <path d="M20 112 H40" stroke="#E8E1D9" strokeWidth="2" strokeLinecap="round" />

              <Apron />
              <Head lookingRight={true} />

              {/* Left arm resting */}
              <path d="M19 72 Q15 82 17 88" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
              
              {/* Right arm pointing dynamically */}
              <motion.g
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Arm */}
                <path d="M41 72 Q52 72 58 72" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
                {/* Hand pointing finger */}
                <path d="M58 72 H63" fill="none" stroke="#FFE0C8" strokeWidth="3" strokeLinecap="round" />
                {/* Animated pointer sparkle */}
                <circle cx="68" cy="72" r="1.5" fill="#C9A227">
                  <animate attributeName="opacity" values="0.3;1;0.3" dur="1s" repeatCount="indefinite" />
                </circle>
              </motion.g>
            </g>
          </svg>
        );

      case 'smelling':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Explorer smelling aroma */}
            <g>
              {/* Legs */}
              <path d="M26 95 V112" stroke="#3B2418" strokeWidth="4" strokeLinecap="round" />
              <path d="M34 95 V112" stroke="#3B2418" strokeWidth="4" strokeLinecap="round" />

              <Apron />

              {/* Head slightly tilted back, closed eyes */}
              <g transform="rotate(-5, 30, 48)">
                <Head isClosedEyes={true} />
              </g>

              {/* Arms holding a steaming mug */}
              <g>
                {/* Arms around */}
                <path d="M19 74 Q24 85 30 85 Q36 85 41 74" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
                
                {/* Mug */}
                <rect x="25" y="80" width="10" height="12" rx="2" fill="#D91F1F" />
                {/* Mug Handle */}
                <path d="M35 83 C38 83, 38 89, 35 89" fill="none" stroke="#D91F1F" strokeWidth="1.5" />

                {/* Steam particles rising */}
                <path d="M27 75 C27 72, 28 70, 27 68" fill="none" stroke="#C9A227" strokeWidth="1" strokeLinecap="round">
                  <animate attributeName="d" values="M27 75 C27 72, 28 70, 27 68; M28 75 C29 71, 27 69, 28 66; M27 75 C27 72, 28 70, 27 68" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;0.8;0" dur="2s" repeatCount="indefinite" />
                </path>
                <path d="M30 76 C31 73, 30 71, 31 69" fill="none" stroke="#C9A227" strokeWidth="1" strokeLinecap="round">
                  <animate attributeName="d" values="M30 76 C31 73, 30 71, 31 69; M29 76 C30 72, 32 70, 30 67; M30 76 C31 73, 30 71, 31 69" dur="2s" repeatCount="indefinite" delay="0.5s" />
                  <animate attributeName="opacity" values="0;0.8;0" dur="2s" repeatCount="indefinite" delay="0.5s" />
                </path>
              </g>
            </g>
          </svg>
        );

      case 'carrying':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            {/* Explorer carrying a giant coffee bean */}
            <g>
              {/* Standing/leaning legs */}
              <path d="M35 95 L30 112" stroke="#3B2418" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M43 95 L45 112" stroke="#3B2418" strokeWidth="4.5" strokeLinecap="round" />

              {/* Body */}
              <g transform="translate(10, 0)">
                <Apron />
              </g>
              <g transform="translate(10, -2)">
                <Head isClosedEyes={false} lookingRight={false} />
              </g>

              {/* Arms carrying the bean */}
              <path d="M25 78 Q22 65 30 55" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
              <path d="M49 78 Q55 65 47 55" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />

              {/* Giant Coffee Bean on shoulders/arms */}
              <g transform="translate(38, 48) rotate(-15)">
                {/* Bean body */}
                <ellipse cx="0" cy="0" rx="20" ry="12" fill="#3B2418" stroke="#C9A227" strokeWidth="1" />
                {/* Center crease */}
                <path d="M-20 0 Q0 -6 20 0" fill="none" stroke="#C9A227" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M-15 1 Q0 4 15 1" fill="none" stroke="#24130C" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        );

      case 'sleeping':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Explorer sleeping next to a mug */}
            <g>
              {/* Leaning body - sitting down */}
              <g transform="rotate(35, 30, 95) translate(-10, 10)">
                {/* Legs extended */}
                <path d="M22 95 H5" stroke="#3B2418" strokeWidth="5" strokeLinecap="round" />
                <path d="M26 97 H10" stroke="#3B2418" strokeWidth="5" strokeLinecap="round" />
                
                <Apron />
                <Head isClosedEyes={true} />

                {/* Hands on lap */}
                <path d="M19 75 Q25 82 28 85" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
                <path d="M39 75 Q33 82 30 85" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
              </g>

              {/* Zzz bubbles */}
              <g fill="#C9A227" fontSize="8" fontWeight="bold" fontFamily="sans-serif" opacity="0">
                <text x="65" y="40">z</text>
                <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
                <animate attributeName="y" values="40;30;40" dur="3s" repeatCount="indefinite" />
              </g>
              <g fill="#C9A227" fontSize="12" fontWeight="bold" fontFamily="sans-serif" opacity="0">
                <text x="73" y="30">Z</text>
                <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" delay="1s" />
                <animate attributeName="y" values="30;18;30" dur="3s" repeatCount="indefinite" delay="1s" />
              </g>
              <g fill="#C9A227" fontSize="16" fontWeight="bold" fontFamily="sans-serif" opacity="0">
                <text x="82" y="22">Z</text>
                <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" delay="2s" />
                <animate attributeName="y" values="22;8;22" dur="3s" repeatCount="indefinite" delay="2s" />
              </g>
            </g>
          </svg>
        );

      case 'celebrating':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Explorer celebrating */}
            <g>
              {/* Leaping legs */}
              <path d="M22 95 L14 108" stroke="#3B2418" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M38 95 L46 108" stroke="#3B2418" strokeWidth="4.5" strokeLinecap="round" />

              <Apron />

              {/* Floating slightly */}
              <g>
                <Head isClosedEyes={true} />
              </g>

              {/* Arms raised high */}
              <path d="M19 72 Q10 50 12 40" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
              <path d="M41 72 Q50 50 48 40" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />

              {/* Sparkling confetti */}
              <g>
                <circle cx="15" cy="30" r="1.5" fill="#D91F1F">
                  <animate attributeName="cy" values="30;50" dur="1s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0" dur="1s" repeatCount="indefinite" />
                </circle>
                <circle cx="85" cy="35" r="1.5" fill="#C9A227">
                  <animate attributeName="cy" values="35;55" dur="1s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0" dur="1s" repeatCount="indefinite" />
                </circle>
                <path d="M25 20 L28 23" stroke="#C9A227" strokeWidth="1">
                  <animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite" />
                </path>
                <path d="M70 25 L73 22" stroke="#D91F1F" strokeWidth="1">
                  <animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite" />
                </path>
              </g>
            </g>
          </svg>
        );

      case 'binoculars':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Explorer looking through binoculars */}
            <g>
              <path d="M26 95 V112" stroke="#3B2418" strokeWidth="4" />
              <path d="M34 95 V112" stroke="#3B2418" strokeWidth="4" />
              <Apron />
              <Head isClosedEyes={false} lookingRight={true} />

              {/* Binoculars on eyes */}
              <g>
                {/* The binocular cylinders */}
                <rect x="20" y="44" width="8" height="12" rx="1" fill="#C9A227" transform="rotate(-5, 24, 50)" />
                <rect x="32" y="44" width="8" height="12" rx="1" fill="#C9A227" transform="rotate(-5, 36, 50)" />
                
                {/* Bridge */}
                <line x1="28" y1="50" x2="32" y2="50" stroke="#3B2418" strokeWidth="2" />

                {/* Arms holding them */}
                <path d="M19 72 Q18 52 24 50" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
                <path d="M41 72 Q42 52 36 50" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        );

      case 'pouring':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            {/* Explorer pouring coffee */}
            <g>
              <path d="M36 95 L34 112" stroke="#3B2418" strokeWidth="4" />
              <path d="M44 95 L46 112" stroke="#3B2418" strokeWidth="4" />
              <g transform="translate(10, 0)">
                <Apron />
                <Head lookingRight={false} />
              </g>

              {/* Arm holding kettle */}
              <path d="M25 76 Q12 70 14 62" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
              
              {/* Kettle pouring */}
              <g transform="translate(8, 48) rotate(-25)">
                <rect x="-8" y="-12" width="16" height="24" rx="4" fill="#3B2418" />
                {/* Spout */}
                <path d="M-8 0 L-20 -15" stroke="#3B2418" strokeWidth="4" strokeLinecap="round" />
                {/* Lid handle */}
                <circle cx="0" cy="-14" r="2.5" fill="#C9A227" />
                {/* Stream of liquid */}
                <path d="M-20 -15 Q-28 5 -24 35" fill="none" stroke="#C9A227" strokeWidth="2" strokeDasharray="3,3" strokeLinecap="round">
                  <animate attributeName="strokeDashoffset" values="0;20" dur="1s" repeatCount="indefinite" />
                </path>
              </g>

              {/* Cup sitting below */}
              <g transform="translate(15, 90)">
                <rect x="0" y="0" width="16" height="12" rx="2" fill="#D91F1F" />
                <path d="M16 3 C20 3, 20 9, 16 9" fill="none" stroke="#D91F1F" strokeWidth="2" />
                {/* Steam */}
                <path d="M5 -5 Q8 -12 5 -18" fill="none" stroke="#FFF9F5" strokeWidth="1" strokeLinecap="round" opacity="0.6">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2.5s" repeatCount="indefinite" />
                </path>
              </g>
            </g>
          </svg>
        );

      case 'sitting':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Explorer sitting on a cup/bean */}
            <g>
              {/* Sitting legs bent */}
              <path d="M22 93 C22 93, 10 93, 10 108" fill="none" stroke="#3B2418" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M38 93 C38 93, 50 93, 50 108" fill="none" stroke="#3B2418" strokeWidth="4.5" strokeLinecap="round" />

              <Apron />
              <Head isClosedEyes={false} lookingRight={false} />

              {/* Hands resting on sides */}
              <path d="M19 72 Q12 85 10 90" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
              <path d="M41 72 Q48 85 50 90" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
            </g>
          </svg>
        );

      case 'idle':
      default:
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Standing and waving */}
            <g>
              {/* Standing Legs */}
              <path d="M26 95 H24 V112 H28 Z" fill="#3B2418" />
              <path d="M34 95 H36 V112 H32 Z" fill="#3B2418" />
              <path d="M20 112 H40" stroke="#E8E1D9" strokeWidth="2" strokeLinecap="round" />

              {/* Body */}
              <Apron />
              {/* Head */}
              <Head lookingRight={false} />

              {/* Left hand resting */}
              <path d="M19 72 Q15 82 17 88" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
              
              {/* Right hand waving */}
              <motion.g
                animate={{ rotate: [0, -15, 0, 15, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ originX: "41px", originY: "72px" }}
              >
                <path d="M41 72 Q50 60 52 50" fill="none" stroke="#FFE0C8" strokeWidth="4" strokeLinecap="round" />
                <circle cx="53" cy="48" r="3" fill="#FFE0C8" />
              </motion.g>
            </g>
          </svg>
        );
    }
  };

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`} onClick={onClick}>
      {/* Speech Bubble */}
      {speech && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="absolute -top-12 bg-coffee text-beige px-3 py-1.5 rounded-xl text-xs font-medium tracking-wide shadow-md whitespace-nowrap z-30 border border-gold/20"
        >
          {speech}
          {/* Arrow */}
          <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-coffee"></div>
        </motion.div>
      )}

      {/* SVG Character Wrapper */}
      <div className="w-full h-full">
        {renderSVG()}
      </div>
    </div>
  );
}
