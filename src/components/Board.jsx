import { SIZE } from '../lib/game.js';
import { getTileColors,getFontSize } from '../lib/tiles.js';

const GAP = 2.6;
const CELL_SIZE = (100 - GAP * (SIZE + 1)) / SIZE;

const PILL_CLASS = "rounded-full bg-[#ffd23f] px-[1.3rem] py-[0.6rem] font-semibold text-(--ink) focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffd23f]";
const PILL_ALT_CLASS = "rounded-full bg-transparent px-[1.3rem] py-[0.6rem] font-semibold text-(--btn-t) shadow-[inset_0_0_0_2px_#eef1ff66] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffd23f]";

function cellPosition(row, col){
  return ({
    left: GAP + col * (CELL_SIZE + GAP) + "%",
    top: GAP + row * (CELL_SIZE + GAP) + "%",
    width: CELL_SIZE + "%",
    height: CELL_SIZE + "%",
  })
}

function Tile(props) {
  
  const tile = props.tile;
  const colors = getTileColors(tile.value);
  const position = cellPosition(tile.row, tile.col);

  let layerClass = "z-2";
  if (tile.gone) {
    layerClass = "z-1";
  }

  let glow;
  if (tile.value >= 128) {
    glow = "0 0 22px 2px " + colors.background + "88";
  }

  let animationClass = "";
  if (tile.isNew) {
    animationClass = "animate-appear";
  } else if (tile.popped) {
    animationClass = "animate-pop";
  }

  const innerKey = tile.id + "-" + tile.value;

  return (
    <div className={"absolute transition-all duration-120 ease-in-out" + layerClass}
      style={position}>
      <div
        key={innerKey}
        className={"flex size-full items-center justify-center rounded-[14px] font-num font-extrabold " + animationClass}
        style={{
          background: colors.background,
          color: colors.text,
          fontSize: getFontSize(tile.value) + "cqw",
          boxShadow: glow,
        }}>
        {tile.value}
      </div>
    </div>
  );
}

function OverLay(props) {
  const showWin = props.showWin;
  const score = props.score;
  const onKeepGoing = props.onKeepGoing;
  const onNewGame = props.onNewGame;
  const onUndo = props.onUndo;

  let content;
  if (showWin) {
    content = (
      <>
        <p className="font-num text-3xl font-extrabold">You Made a 2048</p>
        <div className="flex gap-3">
          <button className={PILL_CLASS}
            onClick={onKeepGoing}
            autoFocus
          >Keep Playing</button>
          <button className={PILL_ALT_CLASS} onClick={onNewGame}>
            New Game
          </button>
        </div>
      </>
    )
  } else {
    <>
      <p className="font-num text-3xl font-extrabold">No Moves Left</p>
      <p className="opacity-80">Final Score {score}</p>
      <div className="flex gap-3 ">
        <button className={PILL_CLASS} onClick={onNewGame} autoFocus>Play Again</button>
        <button className={PILL_ALT_CLASS} onClick={onUndo}>Undo</button>
      </div>
    </>
  }

  return (
    <div className="absolute inset-0 z-10 flex animate-fade-in flex-col items-center justify-center gap-4 rounded-[22px] bg-(--ov) text-center text-9(--btn-t)">
      {content}
    </div>
  )
}

function Board(props) {
  const tiles = props.tiles;
  const score = props.score;
  const shaking = props.shaking;
  const showWin = props.showWin;
  const gameOver = props.gameOver;
  const onKeepGoing = props.onKeepGoing;
  const onNewGame = props.onNewGame;
  const onUndo = props.onUndo;
  const onTouchStart = props.onTouchStart;
  const onTouchEnd = props.onTouchEnd;
  const onMouseDown = props.onMouseDown;

  const cells = [];
  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      cells.push(
        <div
          key={row + "-" + col}
          className="absolute rounded-[14px] bg-(--cell)"
          style={cellPosition(row, col)}
        />
      );
    }
  }

  let boardClass = "@container relative aspect-square w-full touch-none select-none rounded-[22px] bg-(--board)";

  if (shaking) {
    boardClass = boardClass + " animate-shake"
  }

  let overLay;
  if (showWin || gameOver) {
    overLay = (
      <OverLay
        showWin={showWin}
        score={score}
        onKeepGoing={onKeepGoing}
        onNewGame={onNewGame}
        onUndo={onUndo}
      >
      </OverLay>
    )
  }

  return (
    <div
      className={boardClass}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onMouseDown={onMouseDown}
    >
      {cells}
      {tiles.map((tile) => (
      <Tile key={tile.id} tile={tile} />
      ))}
      {overLay}
    </div>
  );
}

export default Board; 