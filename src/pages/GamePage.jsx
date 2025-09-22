import React from "react";
import TicTacToe from "../games/TicTacToe";
import Snake from "../games/Snake";
import Memory from "../games/Memory";

export default function GamePage({ name, onBack }) {
  return (
    <div className="container" role="main" aria-labelledby="game-heading">
      <button className="back-btn" onClick={onBack} aria-label="Back to home">← Back</button>
      <h2 id="game-heading">{name}</h2>
      <div className="game-area" tabIndex={0}>
        {name === "TicTacToe" && <TicTacToe />}
        {name === "Snake" && <Snake />}
        {name === "Memory" && <Memory />}
      </div>
    </div>
  );
}
