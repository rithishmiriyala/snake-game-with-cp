'use client';

import { useEffect, useState, useCallback } from 'react';

interface Position {
  x: number;
  y: number;
}

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const CELL_SIZE = 30;
const INITIAL_SNAKE: Position[] = [{ x: 10, y: 10 }];
const INITIAL_FOOD: Position = { x: 15, y: 15 };
const GAME_SPEED = 100;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>(INITIAL_FOOD);
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT');
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isGameStarted, setIsGameStarted] = useState(false);

  // Generate random food position
  const generateFood = useCallback(() => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, [snake]);

  // Handle arrow key presses
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isGameStarted && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setIsGameStarted(true);
        setGameOver(false);
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          if (direction !== 'DOWN') setNextDirection('UP');
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (direction !== 'UP') setNextDirection('DOWN');
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (direction !== 'RIGHT') setNextDirection('LEFT');
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (direction !== 'LEFT') setNextDirection('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction, isGameStarted]);

  // Game loop
  useEffect(() => {
    if (!isGameStarted || gameOver) return;

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const newDirection = nextDirection;
        setDirection(newDirection);

        const head = prevSnake[0];
        let newHead: Position;

        switch (newDirection) {
          case 'UP':
            newHead = { x: head.x, y: (head.y - 1 + GRID_SIZE) % GRID_SIZE };
            break;
          case 'DOWN':
            newHead = { x: head.x, y: (head.y + 1) % GRID_SIZE };
            break;
          case 'LEFT':
            newHead = { x: (head.x - 1 + GRID_SIZE) % GRID_SIZE, y: head.y };
            break;
          case 'RIGHT':
            newHead = { x: (head.x + 1) % GRID_SIZE, y: head.y };
            break;
        }

        // Check self collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        let newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((prev) => prev + 10);
          setFood(generateFood());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, GAME_SPEED);

    return () => clearInterval(interval);
  }, [isGameStarted, gameOver, food, nextDirection, generateFood]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(INITIAL_FOOD);
    setDirection('RIGHT');
    setNextDirection('RIGHT');
    setGameOver(false);
    setScore(0);
    setIsGameStarted(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
          🐍 Snake Game
        </h1>

        {/* Score */}
        <div className="text-center mb-6">
          <p className="text-2xl font-bold text-green-600">Score: {score}</p>
        </div>

        {/* Game Board */}
        <div
          className="relative mx-auto border-4 border-gray-800 rounded-lg overflow-hidden bg-black"
          style={{
            width: GRID_SIZE * CELL_SIZE,
            height: GRID_SIZE * CELL_SIZE,
          }}
        >
          {/* Snake */}
          {snake.map((segment, index) => (
            <div
              key={index}
              className={`absolute ${
                index === 0
                  ? 'bg-gradient-to-br from-green-400 to-green-600'
                  : 'bg-green-500'
              } rounded`}
              style={{
                width: CELL_SIZE - 2,
                height: CELL_SIZE - 2,
                left: segment.x * CELL_SIZE + 1,
                top: segment.y * CELL_SIZE + 1,
                transition: index === 0 ? 'none' : 'all 50ms linear',
              }}
            />
          ))}

          {/* Food */}
          <div
            className="absolute bg-red-500 rounded-full flex items-center justify-center text-lg"
            style={{
              width: CELL_SIZE - 2,
              height: CELL_SIZE - 2,
              left: food.x * CELL_SIZE + 1,
              top: food.y * CELL_SIZE + 1,
            }}
          >
            🍎
          </div>

          {/* Game Over Overlay */}
          {gameOver && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-bold text-white mb-2">Game Over!</p>
                <p className="text-lg text-yellow-300">Final Score: {score}</p>
              </div>
            </div>
          )}

          {/* Start Screen */}
          {!isGameStarted && !gameOver && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-bold text-white mb-4">Press SPACE to Start</p>
                <p className="text-sm text-gray-300">Use Arrow Keys to move</p>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="mt-8 space-y-4">
          <div className="text-sm text-gray-600 text-center">
            <p className="font-semibold mb-2">Controls:</p>
            <p>⬆️ ⬇️ ⬅️ ➡️ Arrow Keys to move</p>
            <p>SPACE to start/restart</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={resetGame}
              className="flex-1 px-4 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors duration-200"
            >
              New Game
            </button>
            <button
              onClick={() => {
                if (isGameStarted && !gameOver) {
                  setIsGameStarted(false);
                } else {
                  setIsGameStarted(true);
                  setGameOver(false);
                }
              }}
              className="flex-1 px-4 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors duration-200"
            >
              {isGameStarted && !gameOver ? 'Pause' : 'Resume'}
            </button>
          </div>
        </div>

        {/* Best Score */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            Eat 🍎 to grow and increase your score!
          </p>
        </div>
      </div>
    </div>
  );
}
