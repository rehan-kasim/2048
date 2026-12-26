import { useState, useEffect, useRef } from "react";
import { createGame, applyMove, undoMove, keepPlaying, removeGoneTiles, isGameOver, isWinShown, getSwipeDirection } from "../lib/game.js";

const KEY_TO_DIRECTION = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowUp: "up",
  ArrowDown: "down",
  a: "left",
  d: "right",
  w: "up",
  s: "down",
}

function useGame() {
  const [game, setGame] = useState(() => createGame(0));
  const [shaking, setShaking] = useState(false);
  const touchStart = useRef(null);
  const mouseStart = useRef(null);

  const gameOver = isGameOver(game);
  const showWin = isWinShown(game);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const lower = event.key.toLowerCase();
      let direction = KEY_TO_DIRECTION[event.key];

      if (direction === undefined) {
        direction = KEY_TO_DIRECTION[lower]
      }

      if (direction !== undefined) {
        event.preventDefault();
        setGame((prev) => applyMove(prev, direction));
      } else if (lower === "u") {
        setGame((prev) => undoMove(prev));
      } else if (lower === "n") {
        setGame((prev) => createGame(prev.best));
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, []);

  useEffect(() => {
    function handleMouseUp(event) {
      if (mouseStart.current === null) {
        return;
      }

      const start = mouseStart.current;
      mouseStart.current = null;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      const direction = getSwipeDirection(dx, dy, 30);
      if (direction !== null) {
        setGame((prev) => applyMove(prev, direction));
      }
    }
    
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
    }
  },[])

  useEffect(() => {
    let hasGone = false;
    for (let i = 0; i < game.tiles.length; i++){
      if (game.tiles[i].gone) {
        hasGone = true;
      }
    }
    if (hasGone === false) {
      return
    }

    const timer = setTimeout(() => {
      setGame((prev) => removeGoneTiles(prev));
    }, 130)
    return () => {
      clearTimeout(timer);
    };
  }, [game.tiles])

  useEffect(() => {
    if (game.shakeCount === 0) {
      return;
    }
    
    setShaking(true)
    const timer = setTimeout(() => {
      setShaking(false);
    }, 220)

    return () => {
      clearTimeout(timer);
    }
  }, [game.shakeCount])

  function undo() {
    setGame((prev) => undoMove(prev));
  }

  function newGame() {
    setGame((prev) => createGame(prev.best));
  }

  function keepGoing() {
    setGame((prev) => keepPlaying(prev));
  }

  function onTouchStart(event) {
    const touch = event.touches[0];
    touchStart.current = {x: touch.clientX, y: touch.clientY}
  }

  function onTouchEnd(event) {
    if (touchStart.current === null) {
      return;
    }

    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const direction = getSwipeDirection(dx, dy, 24);
    if (direction !== null) {
      setGame((prev) => applyMove(prev, direction));
    }
  }    

  function onMouseDown(event) {
    mouseStart.current = { x: event.clientX, y: event.clientY };
  }
    
  return ({
    game: game,
    shaking: shaking,
    gameOver: gameOver,
    showWin: showWin,
    undo: undo,
    newGame: newGame,
    keepGoing: keepGoing,
    onTouchStart: onTouchStart,
    onTouchEnd: onTouchEnd,
    onMouseDown: onMouseDown,
  })
}

export default useGame;