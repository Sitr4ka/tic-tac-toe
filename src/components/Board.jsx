import React, { useState } from "react";

const Board = () => {

  const [isPlayer1, setIsPlayer1] = useState(true)

  return (
    <div className="grid grid-cols-3 gap-1">
      {Array.from({ length: 9 }).map((_, index) => (
        <div
          key={index + 1}
          className={`board-card ${index + 1} flex justify-center items-center`}
          onClick={(e) => {
            e.target.innerHTML = isPlayer1 ? "X" : "O"
            setIsPlayer1(!isPlayer1)
          }}
        ></div>
      ))}
    </div>
  );
};

export default Board;
