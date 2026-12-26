import Board from './components/Board.jsx';
import IconButton, { UndoIcon, NewGameIcon } from "./components/Icons.jsx";
import useGame from "./hooks/useGame.js";

function App() {
  const gameData = useGame();
  const game = gameData.game;

  let gainText;
  if (game.lastGain > 0) {
    gainText = (
      <div
        key={game.gainKey}
        className="pointer-events-none abosolute -top-1 right-0 animate-float font-num text-sm font-semibold text-(--muted)">
        +{game.lastGain}
      </div>
    )
  }

  const undoDisabled = game.history.length === 0;

  return (
    <div className="min-h-screen bg-(--bg) pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] font-body text-(--ink)">
      <main className="mx-auto max-w-110 px-4 pt-6 pb-8">
        <header className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
              <rect x="2" y="2" width="16" height="16" rx="5" fill="#9fe6d6" />
              <rect x="20" y="2" width="16" height="16" rx="5" fill="#3d8bff" />
              <rect x="2" y="20" width="16" height="16" rx="5" fill="#ffd23f" />
              <rect x="20" y="20" width="16" height="16" rx="5" fill="#ff2e7e" />
            </svg>
            <h1 className="font-num text-[32px] leading-none font-extrabold tracking-tight">
                2048
            </h1>
          </div>
          <div className="flex gap-6 text-right">
            <div className="relative">
              <div className="text-xs text-(--muted)">Score</div>
                <div className="font-num text-xl leading-tight font-semibold">
                  {game.score}
                </div>
              {gainText}
              </div>
                <div>
                  <div className="text-xs text-(--muted)">Best</div>
                  <div className="font-num text-xl leading-tight font-semibold">
                {game.best}
              </div>
            </div>
          </div>
        </header>
        
        <Board
          tiles={game.tiles}
          score={game.score}
          shaking={gameData.shaking}
          showWin={gameData.showWin}
          gameOver={gameData.gameOver}
          onKeepGoing={gameData.keepGoing}
          onNewGame={gameData.newGame}
          onUndo={gameData.undo}
          onTouchStart={gameData.onTouchStart}
          onTouchEnd={gameData.onTouchEnd}
          onMouseDown={gameData.onMouseDown}
        ></Board>

        <div className="mt-5 flex items-center">
          <div className="flex gap-3">
            <IconButton
              label="Undo (U)"
              onClick={gameData.undo}
               disabled={undoDisabled}
            >
              <UndoIcon></UndoIcon>
            </IconButton>
            <IconButton label="New game (N)" onClick={gameData.newGame}>
                <NewGameIcon></NewGameIcon>
            </IconButton>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App
