'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  return <ValentineGame />;
}

function ValentineGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'valentine' | 'saveTheDate'>('playing');
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size - responsive for mobile/tablet
    const maxWidth = Math.min(800, window.innerWidth - 40);
    const maxHeight = Math.min(600, window.innerHeight - 200);
    canvas.width = maxWidth;
    canvas.height = maxHeight;

    // Game objects
    let ball = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      radius: 10,
      dx: 3,
      dy: -3,
    };

    let paddle = {
      x: canvas.width / 2 - 60,
      y: canvas.height - 30,
      width: 120,
      height: 15,
    };

    let keys: { [key: string]: boolean } = {};

    // Event listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      paddle.x = mouseX - paddle.width / 2;
      
      // Keep paddle within bounds
      if (paddle.x < 0) paddle.x = 0;
      if (paddle.x + paddle.width > canvas.width) paddle.x = canvas.width - paddle.width;
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault(); // Prevent scrolling
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      const touchX = touch.clientX - rect.left;
      paddle.x = touchX - paddle.width / 2;
      
      // Keep paddle within bounds
      if (paddle.x < 0) paddle.x = 0;
      if (paddle.x + paddle.width > canvas.width) paddle.x = canvas.width - paddle.width;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchstart', handleTouchMove, { passive: false });

    // Game loop
    const gameLoop = () => {
      // Clear canvas
      ctx.fillStyle = '#fce7f3';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw paddle
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

      // Draw ball
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#f43f5e';
      ctx.fill();
      ctx.closePath();

      // Move paddle with arrow keys
      if (keys['ArrowLeft'] && paddle.x > 0) {
        paddle.x -= 8;
      }
      if (keys['ArrowRight'] && paddle.x + paddle.width < canvas.width) {
        paddle.x += 8;
      }

      // Move ball
      ball.x += ball.dx;
      ball.y += ball.dy;

      // Wall collision (sides)
      if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
        ball.dx = -ball.dx;
      }

      // Wall collision (top)
      if (ball.y - ball.radius < 0) {
        ball.dy = -ball.dy;
      }

      // Paddle collision
      if (
        ball.y + ball.radius > paddle.y &&
        ball.y + ball.radius < paddle.y + paddle.height &&
        ball.x > paddle.x &&
        ball.x < paddle.x + paddle.width
      ) {
        // Make ball bounce up
        ball.dy = -Math.abs(ball.dy);
        
        // Add slight horizontal variation based on where it hit the paddle
        const hitPos = (ball.x - paddle.x) / paddle.width - 0.5;
        ball.dx = hitPos * 5;
        
        // Increment score
        setScore((prev) => {
          const newScore = prev + 1;
          if (newScore >= 14) {
            setTimeout(() => setGameState('valentine'), 1500);
          }
          return newScore;
        });
      }

      // Ball falls below paddle - reset but don't lose
      if (ball.y - ball.radius > canvas.height) {
        ball.x = canvas.width / 2;
        ball.y = canvas.height / 2;
        ball.dx = 3;
        ball.dy = -3;
      }

      animationId = requestAnimationFrame(gameLoop);
    };

    let animationId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchstart', handleTouchMove);
    };
  }, [gameState]);

  const handleNo = () => {
    setYesButtonSize((prev) => prev + 0.3);
  };

  const handleYes = () => {
    setGameState('saveTheDate');
  };

  if (gameState === 'saveTheDate') {
    return (
      <div className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden">
        {/* Photo Collage Background */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-4">
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo1.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo2.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo3.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo4.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo5.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo6.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo7.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo8.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img src="/photo9.jpg" alt="" className="w-full h-full object-cover" />
          </div>
        </div>
        
        {/* Blur Overlay */}
        <div className="absolute inset-0" style={{ backdropFilter: 'blur(3px)' }}></div>
        
        {/* Content */}
        <div className="relative z-10 text-center space-y-6 sm:space-y-8 p-8 sm:p-12 bg-white rounded-3xl shadow-2xl max-w-2xl">
          <div className="text-6xl sm:text-8xl">💕</div>
          <h1 className="text-4xl sm:text-6xl font-bold text-rose-600">
            Save the Date!
          </h1>
          <p className="text-2xl sm:text-3xl text-gray-700 font-medium">
            February 14, 2026
          </p>
          <p className="text-xl sm:text-2xl text-gray-600">
            contact me for more details! 😉
          </p>
          <a 
            href="https://www.facebook.com/jadeadcs" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg text-lg sm:text-xl"
          >
            Message me 
          </a>
        </div>
      </div>
    );
  }

  if (gameState === 'valentine') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-200 via-pink-300 to-rose-400">
        <div className="text-center space-y-6 sm:space-y-12 p-6 sm:p-12">
          <div 
            className="text-[8rem] sm:text-[15rem] font-bold text-rose-600"
            style={{
              animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }}
          >
            14
          </div>
          <h1 
            className="text-3xl sm:text-5xl font-bold text-gray-800 mb-8 px-4"
            style={{
              animation: 'fadeIn 1s ease-in forwards',
              animationDelay: '0.5s',
              opacity: 0,
            }}
          >
            Will you be my Valentine<br />this February 14th? 💕
          </h1>
          <div 
            className="flex gap-4 sm:gap-6 justify-center items-end"
            style={{
              animation: 'fadeIn 1s ease-in forwards',
              animationDelay: '1s',
              opacity: 0,
            }}
          >
            <button
              onClick={handleNo}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors text-lg sm:text-xl font-semibold"
            >
              No
            </button>
            <button
              onClick={handleYes}
              style={{
                transform: `scale(${yesButtonSize})`,
                transition: 'transform 0.3s ease',
              }}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors text-lg sm:text-xl font-semibold"
            >
              Yes! 💖
            </button>
          </div>
        </div>
        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-100 to-rose-200 p-4">
      <div className="relative w-full max-w-[850px]">
        <div 
          className="absolute top-2 left-2 sm:top-4 sm:left-4 text-xl sm:text-3xl font-bold text-rose-600 bg-white/80 px-4 py-2 sm:px-6 sm:py-3 rounded-lg shadow-lg"
          style={{
            fontSize: score === 14 ? 'clamp(6rem, 20vw, 15rem)' : 'clamp(1.25rem, 4vw, 1.875rem)',
            transform: score === 14 ? 'translate(calc(50vw - 50% - 1rem), calc(50vh - 50% - 1rem))' : 'translate(0, 0)',
            transition: 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
            zIndex: score === 14 ? 50 : 10,
            background: score === 14 ? 'transparent' : 'rgba(255, 255, 255, 0.8)',
            padding: score === 14 ? '0' : '0.75rem 1.5rem',
          }}
        >
          {score === 14 ? '14' : `Score: ${score}`}
        </div>
        <div className="text-center mb-4">
          <p className="text-sm sm:text-lg text-gray-700 font-medium px-2">
            Drag to move the paddle
          </p>
        </div>
        <canvas
          ref={canvasRef}
          className="border-4 border-rose-400 rounded-lg shadow-2xl bg-pink-50 w-full h-auto"
        />
      </div>
    </div>
  );
}
