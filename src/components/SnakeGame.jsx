import { useState, useEffect, useRef } from 'react';

const GRID = 10;
const CANVAS_SIZE = 200;
const COLS = CANVAS_SIZE / GRID;
const ROWS = CANVAS_SIZE / GRID;

function SnakeGame() {
  const [collapsed, setCollapsed] = useState(true);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [buttonText, setButtonText] = useState('Start');

  const canvasRef = useRef(null);
  const touchStartRef = useRef(null);
  const touchEndRef = useRef(null);
  const SWIPE_THRESHOLD = 30;

  // Physics engine properties held in mutable refs to avoid stale closures in the interval loop
  const snakeRef = useRef([{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]);
  const dirRef = useRef({ x: 1, y: 0 });
  const nextDirRef = useRef({ x: 1, y: 0 });
  const foodRef = useRef({ x: 5, y: 5 });
  const scoreRef = useRef(0);
  const bestRef = useRef(0);
  const runningRef = useRef(false);
  const gameLoopRef = useRef(null);

  const toggleWidget = () => {
    setCollapsed(prev => !prev);
  };

  const placeFood = () => {
    let pos;
    const snake = snakeRef.current;
    do {
      pos = {
        x: Math.floor(Math.random() * COLS),
        y: Math.floor(Math.random() * ROWS),
      };
    } while (snake.some(seg => seg.x === pos.x && seg.y === pos.y));
    foodRef.current = pos;
  };

  const initSnake = () => {
    snakeRef.current = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    scoreRef.current = 0;
    setScore(0);
    placeFood();
  };

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw Grid dots
    ctx.fillStyle = 'rgba(245,240,232,0.04)';
    for (let x = 0; x < COLS; x++) {
      for (let y = 0; y < ROWS; y++) {
        ctx.beginPath();
        ctx.arc(x * GRID + GRID / 2, y * GRID + GRID / 2, 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw Food
    const food = foodRef.current;
    ctx.fillStyle = '#00FF88';
    ctx.shadowColor = '#00FF88';
    ctx.shadowBlur = 8;
    ctx.fillRect(food.x * GRID + 1, food.y * GRID + 1, GRID - 2, GRID - 2);
    ctx.shadowBlur = 0;

    // Draw Snake
    const snake = snakeRef.current;
    snake.forEach((seg, i) => {
      const alpha = 1 - (i / snake.length) * 0.6;
      ctx.fillStyle = i === 0 ? '#00FF88' : `rgba(0,255,136,${alpha})`;
      ctx.fillRect(seg.x * GRID + 1, seg.y * GRID + 1, GRID - 2, GRID - 2);
    });
  };

  const endGame = () => {
    if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    runningRef.current = false;
    setIsRunning(false);
    setButtonText('Restart');

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = 'rgba(8,12,16,0.85)';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.fillStyle = '#00FF88';
    ctx.font = '700 13px Space Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 10);
    ctx.fillStyle = 'rgba(245,240,232,0.5)';
    ctx.font = '11px Space Mono, monospace';
    ctx.fillText(`Score: ${scoreRef.current}`, CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 12);
  };

  const step = () => {
    dirRef.current = nextDirRef.current;
    const dir = dirRef.current;
    const snake = snakeRef.current;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) return endGame();
    if (snake.some(seg => seg.x === head.x && seg.y === head.y)) return endGame();

    snake.unshift(head);
    const food = foodRef.current;
    if (head.x === food.x && head.y === food.y) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
      if (scoreRef.current > bestRef.current) {
        bestRef.current = scoreRef.current;
        setBest(scoreRef.current);
      }
      placeFood();
    } else {
      snake.pop();
    }
    draw();
  };

  const handleStart = () => {
    if (runningRef.current) return;
    runningRef.current = true;
    setIsRunning(true);
    setButtonText('Running');
    initSnake();
    draw();
    if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    gameLoopRef.current = setInterval(step, 120);
  };

  useEffect(() => {
    // Initial display draw
    draw();

    const handleKeyDown = (e) => {
      if (!runningRef.current) return;
      const key = e.key;
      const dir = dirRef.current;
      if (['ArrowUp', 'w', 'W'].includes(key) && dir.y !== 1) {
        nextDirRef.current = { x: 0, y: -1 };
        e.preventDefault();
      }
      if (['ArrowDown', 's', 'S'].includes(key) && dir.y !== -1) {
        nextDirRef.current = { x: 0, y: 1 };
        e.preventDefault();
      }
      if (['ArrowLeft', 'a', 'A'].includes(key) && dir.x !== 1) {
        nextDirRef.current = { x: -1, y: 0 };
        e.preventDefault();
      }
      if (['ArrowRight', 'd', 'D'].includes(key) && dir.x !== -1) {
        nextDirRef.current = { x: 1, y: 0 };
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleTouchStart = (e) => {
      const touch = e.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
      touchEndRef.current = null;
    };

    const handleTouchMove = (e) => {
      const touch = e.touches[0];
      touchEndRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = () => {
      if (!runningRef.current || !touchStartRef.current || !touchEndRef.current) return;
      const deltaX = touchEndRef.current.x - touchStartRef.current.x;
      const deltaY = touchEndRef.current.y - touchStartRef.current.y;
      if (Math.abs(deltaX) < SWIPE_THRESHOLD && Math.abs(deltaY) < SWIPE_THRESHOLD) return;

      const dir = dirRef.current;
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX > 0 && dir.x !== -1) {
          nextDirRef.current = { x: 1, y: 0 };
        } else if (deltaX < 0 && dir.x !== 1) {
          nextDirRef.current = { x: -1, y: 0 };
        }
      } else {
        if (deltaY > 0 && dir.y !== -1) {
          nextDirRef.current = { x: 0, y: 1 };
        } else if (deltaY < 0 && dir.y !== 1) {
          nextDirRef.current = { x: 0, y: -1 };
        }
      }
    };

    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd);

    return () => {
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  // Update canvas when tab collapses/expands
  useEffect(() => {
    if (!collapsed) {
      setTimeout(draw, 50); // slight delay to allow display flex transition
    }
  }, [collapsed]);

  return (
    <div id="snakeWidget" className={`snake-widget ${collapsed ? 'collapsed' : ''}`}>
      <div className="snake-tab" id="snakeTab" onClick={toggleWidget}>
        <span className="snake-emoji">🐍</span>
        <span className="snake-label">BORED? PLAY</span>
        <svg 
          id="snakeChevron" 
          width="12" 
          height="12" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </div>
      <div className="snake-body" id="snakeBody">
        <div className="snake-info">
          <span>Score: <strong id="snakeScore">{score}</strong></span>
          <span>Best: <strong id="snakeBest">{best}</strong></span>
          <button 
            id="snakeStartBtn" 
            className="snake-btn" 
            onClick={handleStart}
            disabled={isRunning}
          >
            {buttonText}
          </button>
        </div>
        <canvas ref={canvasRef} id="snakeCanvas" width={CANVAS_SIZE} height={CANVAS_SIZE}></canvas>
        <p className="snake-hint">Arrow keys / WASD / swipe to move</p>
      </div>
    </div>
  );
}

export default SnakeGame;
