import React, { useEffect, useRef, useState } from 'react';

export const ShooterGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'over'>('start');

  useEffect(() => {
    if (gameState !== 'playing' || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;
    let animationId: number;

    const player = {
      x: canvas.width / 2,
      y: canvas.height - 50,
      width: 40,
      height: 40,
      speed: 5
    };

    let enemies: any[] = [];
    let bullets: any[] = [];
    let frame = 0;

    const spawnEnemy = () => {
      enemies.push({
        x: Math.random() * (canvas.width - 30),
        y: -30,
        width: 30,
        height: 30,
        speed: 2 + Math.min(score / 5, 4),
        color: `hsl(${Math.random() * 360}, 70%, 50%)`
      });
    };

    const update = () => {
      frame++;
      if (frame % 40 === 0) spawnEnemy();

      // Update enemies
      enemies = enemies.filter(env => {
        env.y += env.speed;
        if (env.y > canvas.height) {
          setGameState('over');
          return false;
        }
        return true;
      });

      // Update bullets
      bullets = bullets.filter(b => {
        b.y -= 7;
        return b.y > 0;
      });

      // Collisions
      bullets.forEach((b, bi) => {
        enemies.forEach((e, ei) => {
          if (b.x < e.x + e.width && b.x + b.width > e.x && b.y < e.y + e.height && b.y + b.height > e.y) {
            enemies.splice(ei, 1);
            bullets.splice(bi, 1);
            setScore(s => s + 1);
          }
        });
      });

      draw();
      animationId = requestAnimationFrame(update);
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Player
      ctx.fillStyle = '#8b5cf6';
      ctx.beginPath();
      ctx.moveTo(player.x, player.y);
      ctx.lineTo(player.x + player.width / 2, player.y - player.height);
      ctx.lineTo(player.x + player.width, player.y);
      ctx.closePath();
      ctx.fill();

      // Enemies
      enemies.forEach(e => {
        ctx.fillStyle = e.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = e.color;
        ctx.fillRect(e.x, e.y, e.width, e.height);
        ctx.shadowBlur = 0;
      });

      // Bullets
      ctx.fillStyle = '#fff';
      bullets.forEach(b => {
        ctx.fillRect(b.x, b.y, b.width, b.height);
      });
    };

    const handleTouch = (e: TouchEvent) => {
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      player.x = x - player.width / 2;
      
      // Auto shoot on touch
      if (frame % 5 === 0) {
        bullets.push({ x: player.x + player.width / 2 - 2, y: player.y - player.height, width: 4, height: 10 });
      }
    };

    canvas.addEventListener('touchmove', handleTouch);
    update();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('touchmove', handleTouch);
    };
  }, [gameState]);

  return (
    <div className="relative w-full h-full bg-black flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-4 left-4 text-white font-mono text-2xl z-10">
        Score: {score}
      </div>

      {gameState === 'start' && (
        <div className="text-center p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 m-6">
          <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter italic">Void Shooter</h2>
          <p className="text-white/60 mb-8 text-sm">Touch and drag to move and shoot the void cubes. Don't let them reach the bottom!</p>
          <button 
            onClick={() => { setScore(0); setGameState('playing'); }}
            className="w-full bg-purple-600 text-white font-bold py-4 rounded-2xl active:scale-95 transition-all shadow-xl shadow-purple-900/50"
          >
            START MISSION
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <canvas 
          ref={canvasRef} 
          width={340} 
          height={640} 
          className="w-full h-full cursor-crosshair"
        />
      )}

      {gameState === 'over' && (
        <div className="text-center p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 m-6">
          <h2 className="text-4xl font-black text-red-500 mb-2 uppercase tracking-tighter italic">Lost in Void</h2>
          <p className="text-white mb-6 text-xl">Score: <span className="text-purple-400 font-mono">{score}</span></p>
          <button 
            onClick={() => { setScore(0); setGameState('playing'); }}
            className="w-full bg-white text-black font-bold py-4 rounded-2xl active:scale-95 transition-all"
          >
            RETRY
          </button>
        </div>
      )}
    </div>
  );
};
