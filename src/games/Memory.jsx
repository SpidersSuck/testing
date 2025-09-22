import React, { useEffect, useState, useRef } from "react";

const symbols = ["🍎","🍌","🍇","🍊","🍓","🍒"];

function shuffle(array){
  return array.sort(()=>Math.random()-0.5);
}

export default function Memory(){
  const [cards,setCards] = useState([]);
  const [flipped,setFlipped] = useState([]);
  const [matched,setMatched] = useState([]);
  const [focusIndex,setFocusIndex] = useState(0);
  const containerRef = useRef();

  useEffect(()=>{
    const pair = shuffle([...symbols, ...symbols]);
    setCards(pair.map((s,i)=>({id:i, face:s})));
    setFlipped([]);
    setMatched([]);
    setFocusIndex(0);
    setTimeout(()=> containerRef.current && containerRef.current.focus(), 50);
  },[]);

  function handleFlip(i){
    if(flipped.includes(i) || matched.includes(i)) return;
    const next = [...flipped, i];
    setFlipped(next);
    if(next.length===2){
      const a = cards[next[0]].face;
      const b = cards[next[1]].face;
      if(a===b){
        setMatched(m=>[...m, ...next]);
        setFlipped([]);
      } else {
        setTimeout(()=> setFlipped([]), 700);
      }
    }
  }

  function handleKey(e){
    const k = e.key;
    const cols = 4;
    let r = Math.floor(focusIndex/cols);
    let c = focusIndex%cols;
    if(k==="ArrowRight") c = (c+1)%cols;
    if(k==="ArrowLeft") c = (c+cols-1)%cols;
    if(k==="ArrowDown") r = (r+1)%Math.ceil(cards.length/cols);
    if(k==="ArrowUp") r = (r+Math.ceil(cards.length/cols)-1)%Math.ceil(cards.length/cols);
    if(["ArrowRight","ArrowLeft","ArrowDown","ArrowUp"].includes(k)){
      setFocusIndex(r*cols + c);
      e.preventDefault();
    }
    if(k==="Enter" || k===" "){
      handleFlip(focusIndex);
      e.preventDefault();
    }
    if(k==="r"||k==="R"){
      // restart
      const pair = shuffle([...symbols, ...symbols]);
      setCards(pair.map((s,i)=>({id:i, face:s})));
      setMatched([]);
      setFlipped([]);
      setFocusIndex(0);
    }
  }

  return (
    <div tabIndex={0} ref={containerRef} onKeyDown={handleKey} style={{outline:"none"}}>
      <div style={{marginBottom:8,color:"var(--muted)"}}>Memory Match — Use arrow keys to move, Enter to flip, R to restart</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,80px)",gap:10}}>
        {cards.map((c,i)=>(
          <button key={c.id} onClick={()=>handleFlip(i)} aria-label={`Card ${i}`} style={{
            width:80,height:80,fontSize:28,borderRadius:8,cursor:"pointer",
            background: matched.includes(i) || flipped.includes(i) ? "#0b2a2b" : "#02121a",
            color: matched.includes(i) || flipped.includes(i) ? "white" : "transparent",
            border: i===focusIndex ? "2px solid rgba(6,182,212,0.18)" : "1px solid rgba(255,255,255,0.03)"
          }}>{cards[i] ? cards[i].face : ""}</button>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <button onClick={()=>{ const pair = shuffle([...symbols, ...symbols]); setCards(pair.map((s,i)=>({id:i, face:s}))); setMatched([]); setFlipped([]); setFocusIndex(0); }} className="play-btn" aria-label="Restart memory">Restart</button>
      </div>
    </div>
  );
}
