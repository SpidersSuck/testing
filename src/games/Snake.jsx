import React, { useEffect, useRef, useState } from "react";

export default function Snake(){
  const canvasRef = useRef(null);
  const snakeRef = useRef([{x:9,y:7}]);
  const dirRef = useRef({x:0,y:0});
  const foodRef = useRef({x:5,y:5});
  const runningRef = useRef(false);
  const speedRef = useRef(120);
  const tickRef = useRef(null);
  const [score,setScore] = useState(0);

  function pushScore(s){
    try{
      const raw = localStorage.getItem("mwgp-scores");
      const arr = raw ? JSON.parse(raw) : [];
      arr.push({name:"Player", score: s});
      localStorage.setItem("mwgp-scores", JSON.stringify(arr.sort((a,b)=>b.score-a.score).slice(0,20)));
    }catch(e){ /* ignore */ }
  }

  useEffect(()=>{
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const scale = 20;
    const rows = 15;
    const cols = 20;
    canvas.width = cols * scale;
    canvas.height = rows * scale;

    function placeFood(){
      foodRef.current = {x: Math.floor(Math.random()*cols), y: Math.floor(Math.random()*rows)};
    }

    function resetGame(){
      snakeRef.current = [{x:9,y:7}];
      dirRef.current = {x:0,y:0};
      placeFood();
      runningRef.current = true;
      setScore(0);
    }

    function draw(){
      ctx.fillStyle = "#071122";
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle = "#06b6d4";
      ctx.fillRect(foodRef.current.x*scale, foodRef.current.y*scale, scale, scale);
      ctx.fillStyle = "#9ae6b4";
      snakeRef.current.forEach(s=>{
        ctx.fillRect(s.x*scale, s.y*scale, scale-2, scale-2);
      });
    }

    function update(){
      if (!runningRef.current) return;
      if(dirRef.current.x===0 && dirRef.current.y===0) return;

      const head = {...snakeRef.current[0], x: snakeRef.current[0].x + dirRef.current.x, y: snakeRef.current[0].y + dirRef.current.y};
      head.x = (head.x + cols) % cols;
      head.y = (head.y + rows) % rows;

      if (snakeRef.current.some(s=>s.x===head.x && s.y===head.y)){
        runningRef.current = false;
        pushScore(scoreRef.current || 0);
        return;
      }

      snakeRef.current.unshift(head);

      if (head.x===foodRef.current.x && head.y===foodRef.current.y){
        setScore(prev=>prev+1);
        placeFood();
      } else {
        snakeRef.current.pop();
      }
    }

    // Interval loop
    tickRef.current = setInterval(()=>{
      update();
      draw();
    }, speedRef.current);

    resetGame();

    function handleKey(e){
      const key = e.key;
      if (key==="ArrowUp" && dirRef.current.y!==1) dirRef.current = {x:0,y:-1};
      if (key==="ArrowDown" && dirRef.current.y!==-1) dirRef.current = {x:0,y:1};
      if (key==="ArrowLeft" && dirRef.current.x!==1) dirRef.current = {x:-1,y:0};
      if (key==="ArrowRight" && dirRef.current.x!==-1) dirRef.current = {x:1,y:0};
      if (key===" "){ runningRef.current = !runningRef.current; }
      if (key==="r" || key==="R"){
        resetGame();
      }
    }
    window.addEventListener("keydown", handleKey);

    return ()=>{
      clearInterval(tickRef.current);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const scoreRef = useRef(score);
  useEffect(()=>{ scoreRef.current = score; }, [score]);

  return (
    <div>
      <div style={{marginBottom:8,color:"var(--muted)"}}>Score: {score} — Controls: Arrow keys to move, Space to pause, R to restart</div>
      <canvas ref={canvasRef} style={{borderRadius:8}} aria-label="Snake game canvas" />
      <div style={{marginTop:12}}>
        <button onClick={()=>{ window.dispatchEvent(new KeyboardEvent('keydown',{key:'r'})); }} className="play-btn" aria-label="Restart snake">Restart</button>
      </div>
    </div>
  );
}
