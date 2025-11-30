import { useEffect, useState } from "react";

// const colors = ["#FFADAD", "#FFD6A5", "#FDFFB6", "#CAFFBF", "#9BF6FF", "#A0C4FF"];
const colors = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#AC6CC8", "#FFA36C"];
const TILE_SIZE = 40; // Tile width/height in px

export default function RetroBackground() {
  const [tiles, setTiles] = useState([]);
  const [grid, setGrid] = useState({ rows: 0, cols: 0 });

  // Calculate rows and columns based on viewport
  const calculateGrid = () => {
    const cols = Math.ceil(window.innerWidth / TILE_SIZE);
    const rows = Math.ceil(window.innerHeight / TILE_SIZE);
    setGrid({ rows, cols });

    const newTiles = Array.from({ length: rows * cols }, () => ({
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 2,
    }));
    setTiles(newTiles);
  };

  useEffect(() => {
    calculateGrid();
    window.addEventListener("resize", calculateGrid);
    return () => window.removeEventListener("resize", calculateGrid);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "grid",
        gridTemplateColumns: `repeat(${grid.cols}, ${TILE_SIZE}px)`,
        gridTemplateRows: `repeat(${grid.rows}, ${TILE_SIZE}px)`,
        zIndex: -1,
        overflow: "hidden",
      }}
    >
      {tiles.map((tile, i) => (
        <div
          key={i}
          style={{
            backgroundColor: tile.color,
            width: TILE_SIZE,
            height: TILE_SIZE,
            animation: `pulse 2s infinite ease-in-out`,
            animationDelay: `${tile.delay}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}
