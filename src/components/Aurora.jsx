/**
 * CSS/DOM-based aurora background — works with html2canvas snapshots.
 * Uses animated CSS gradients instead of <canvas> so liquidGL can capture them.
 * Bright and large aurora blobs for vivid glass refraction.
 */
export default function Aurora() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      {/* blob 1 — blue (large, bright) */}
      <div
        style={{
          position: 'absolute',
          width: '80vw',
          height: '80vw',
          left: '-5%',
          top: '-10%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(70,130,255,0.55) 0%, rgba(70,130,255,0) 65%)',
          animation: 'auroraMove1 12s ease-in-out infinite alternate',
        }}
      />
      {/* blob 2 — purple (large, bright) */}
      <div
        style={{
          position: 'absolute',
          width: '85vw',
          height: '85vw',
          right: '-15%',
          top: '-5%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(150,70,255,0.5) 0%, rgba(150,70,255,0) 65%)',
          animation: 'auroraMove2 14s ease-in-out infinite alternate',
        }}
      />
      {/* blob 3 — teal (large, bright) */}
      <div
        style={{
          position: 'absolute',
          width: '70vw',
          height: '70vw',
          left: '15%',
          bottom: '-15%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(30,220,190,0.5) 0%, rgba(30,220,190,0) 65%)',
          animation: 'auroraMove3 10s ease-in-out infinite alternate',
        }}
      />
      {/* blob 4 — pink/magenta (large, vivid) */}
      <div
        style={{
          position: 'absolute',
          width: '65vw',
          height: '65vw',
          left: '-10%',
          bottom: '0%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(220,50,200,0.4) 0%, rgba(220,50,200,0) 65%)',
          animation: 'auroraMove4 16s ease-in-out infinite alternate',
        }}
      />
      {/* blob 5 — cyan (large, bright) */}
      <div
        style={{
          position: 'absolute',
          width: '75vw',
          height: '75vw',
          right: '-5%',
          bottom: '-10%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(50,200,240,0.45) 0%, rgba(50,200,240,0) 65%)',
          animation: 'auroraMove5 11s ease-in-out infinite alternate',
        }}
      />
      {/* blob 6 — warm highlight (accent glow) */}
      <div
        style={{
          position: 'absolute',
          width: '50vw',
          height: '50vw',
          left: '30%',
          top: '20%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,180,80,0.3) 0%, rgba(255,180,80,0) 60%)',
          animation: 'auroraMove6 13s ease-in-out infinite alternate',
        }}
      />

      <style>{`
        @keyframes auroraMove1 {
          0%   { transform: translate(0, 0) scale(1); }
          100% { transform: translate(12vw, 8vh) scale(1.2); }
        }
        @keyframes auroraMove2 {
          0%   { transform: translate(0, 0) scale(1); }
          100% { transform: translate(-10vw, 12vh) scale(1.15); }
        }
        @keyframes auroraMove3 {
          0%   { transform: translate(0, 0) scale(1); }
          100% { transform: translate(8vw, -10vh) scale(1.25); }
        }
        @keyframes auroraMove4 {
          0%   { transform: translate(0, 0) scale(1); }
          100% { transform: translate(15vw, -5vh) scale(1.1); }
        }
        @keyframes auroraMove5 {
          0%   { transform: translate(0, 0) scale(1); }
          100% { transform: translate(-10vw, 6vh) scale(1.18); }
        }
        @keyframes auroraMove6 {
          0%   { transform: translate(0, 0) scale(1); }
          100% { transform: translate(-5vw, -8vh) scale(1.3); }
        }
      `}</style>
    </div>
  );
}
