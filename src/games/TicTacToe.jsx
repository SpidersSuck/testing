import React, { useState, useEffect, useRef } from "react";

function Square({value, onClick, index, focused}) {
  return (
    <button className="square" onClick={onClick} aria-label={`Square ${index}`} data-index={index} style={{
      width:76,height:76,fontSize:24,margin:6,borderRadius:8,cursor:"pointer",background:"#081220",color:"var(--text)",border:"1px solid rgba(255,255,255,0.04)",outline: focused ? "2px solid rgba(6,182,212,0.18)" : "none"
    }}>
      {value}
    </button>
  );
}

export default function TicTacToe(){
  const [squares,setSquares] = useState(Array(9).fill(null));
  const [xIsNext,setXIsNext] = useState(true);
  const [focusIndex, setFocusIndex] = useState(0);
  const containerRef = useRef();

  useEffect(()=>{
    containerRef.current && containerRef.current.focus();
  },[]);

  function handleClick(i){
    if (squares[i] || calculateWinner(squares)) return;
    const next = squares.slice();
    next[i] = xIsNext ? "X" : "O";
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function reset(){
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setFocusIndex(0);
    containerRef.current && containerRef.current.focus();
  }

  function handleKey(e){
    const k = e.key;
    if(k.startsWith("Arrow")){
      let row = Math.floor(focusIndex/3);
      let col = focusIndex%3;
      if(k==="ArrowUp") row = (row+2)%3;
      if(k==="ArrowDown") row = (row+1)%3;
      if(k==="ArrowLeft") col = (col+2)%3;
      if(k==="ArrowRight") col = (col+1)%3;
      setFocusIndex(row*3 + col);
      e.preventDefault();
    }
    if(k==="Enter" || k===" "){
      handleClick(focusIndex);
      e.preventDefault();
    }
  }

  const winner = calculateWinner(squares);
  const status = winner ? `Winner: ${winner}` : `Next: ${xIsNext ? "X" : "O"}`;

  return (
    <div tabIndex={0} ref={containerRef} onKeyDown={handleKey} style={{outline:"none"}}>
      <div style={{marginBottom:8,color:"var(--muted)"}}>{status}</div>
      <div role="grid" aria-label="Tic Tac Toe board" style={{display:"flex",flexWrap:"wrap",maxWidth:280}}>
        {squares.map((s,i)=>(
          <Square key={i} index={i} value={s} onClick={()=>handleClick(i)} focused={i===focusIndex} />
        ))}
      </div>
      <div style={{marginTop:12,display:"flex",gap:8}}>
        <button onClick={reset} className="play-btn" aria-label="Reset game">Restart</button>
        <div style={{alignSelf:"center",color:"var(--muted)"}}>Use arrow keys + Enter</div>
      </div>
    </div>
  );
}

function calculateWinner(s){
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let i=0;i<lines.length;i++){
    const [a,b,c]=lines[i];
    if (s[a] && s[a]===s[b] && s[a]===s[c]) return s[a];
  }
  return null;
}
