import React, { useEffect, useState } from "react";

const Board = () => {
  const [isPlayer1, setIsPlayer1] = useState(true);
  const [values, setValues] = useState(Array(9).fill(null));

  const handleClick = (i) => {
    if (checkWinner(values) || values[i]) {
      return;
    }

    const valuesBoard = values.slice();
    valuesBoard[i] = isPlayer1 ? "X" : "O";
    setValues(valuesBoard);
    setIsPlayer1(!isPlayer1);
  };

  return (
    <>
      <div className="grid grid-cols-3 gap-1">
        {values.map((value, index) => (
          <Square
            key={index}
            value={values[index]}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
    </>
  );
};

function Square({ value, onSquareClick }) {
  return (
    <div
      className={`${
        value == "X" ? "text-yellow-400" : "text-red-600"
      } board-card flex justify-center items-center text-6xl border-4 border-cyan-700`}
      onClick={onSquareClick}
    >
      {value}
    </div>
  );
}

function checkWinner(values) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (values[a] === values[b] && values[a] === values[c]) {
      return values[a];
    }
  }

  return null;
}
export default Board;
