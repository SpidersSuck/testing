import React, {useEffect, useRef} from "react";
import GameCard from "../components/GameCard";

export default function Home({ onSelectGame }) {
  const games = [
    { key: "TicTacToe", title: "Tic-Tac-Toe", desc: "Classic 3x3 game. Keyboard and mouse support." },
    { key: "Snake", title: "Snake", desc: "Arrow-key controlled snake. Simple and fun." },
    { key: "Memory", title: "Memory Match", desc: "Match pairs with keyboard-friendly controls." },
  ];

  const gridRef = useRef(null);

  useEffect(()=>{
    function handler(e){
      if (e.key === "1") onSelectGame("TicTacToe");
      if (e.key === "2") onSelectGame("Snake");
      if (e.key === "3") onSelectGame("Memory");
      if (e.key === "h") onSelectGame(null);
    }
    window.addEventListener("keydown", handler);
    return ()=> window.removeEventListener("keydown", handler);
  },[onSelectGame]);

  return (
    <div className="container" role="main" aria-labelledby="home-heading">
      <div className="header-row">
        <div style={{flex:1}}>
          <h2 id="home-heading">Play Mini Games</h2>
          <div style={{marginTop:6}}>
            <div className="quick-keys" style={{display:"inline-block",padding:"8px 12px",borderRadius:20,background:"linear-gradient(90deg,var(--accent),var(--accent-2))",color:"#02121a",fontWeight:700}}>
              Quick keys: <span style={{opacity:0.95}}>1</span> : Tic-Tac-Toe &nbsp; <span style={{opacity:0.95}}>2</span> : Snake &nbsp; <span style={{opacity:0.95}}>3</span> : Memory. <span style={{fontWeight:600,marginLeft:8}}>Click <kbd style={{background:"rgba(0,0,0,0.12)",padding:"2px 6px",borderRadius:4}}>Play</kbd> on a card to open</span>
            </div>
          </div>
        </div>
        <div style={{textAlign:"right"}}>
          <div className="leaderboard small">Top Score: <strong id="top-score">--</strong></div>
        </div>
      </div>
      <div className="grid grid-interactive" ref={gridRef} role="list">
        {games.map((g, idx) => (
          <div role="listitem" key={g.key} onKeyDown={(e)=>{ if(e.key==='Enter') onSelectGame(g.key)}} tabIndex={0}>
            <GameCard title={g.title} description={g.desc} onPlay={() => onSelectGame(g.key)} />
          </div>
        ))}
      </div>
      <div className="footer" style={{marginTop:20}}>
        Built by coordinated AI agents: ChatGPT (plan), DeepSeek (site), Gemini (games).
      </div>
    </div>
  );
}
