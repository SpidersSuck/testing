import React from "react";

export default function GameCard({ title, description, onPlay }) {
  return (
    <article className="card" role="article" tabIndex={0} aria-labelledby={`title-${title}`}>
      <div>
        <h3 id={`title-${title}`}>{title}</h3>
        <p>{description}</p>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div className="small">Press Enter to open</div>
        <button className="play-btn" onClick={onPlay} aria-label={`Play ${title}`}>Play</button>
      </div>
    </article>
  );
}
