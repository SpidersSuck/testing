import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import GamePage from "./pages/GamePage";
import About from "./pages/About";
import Agents from "./pages/Agents";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState("home");

  function goHome(){ setPage("home"); setSelected(null); }
  function goAbout(){ setPage("about"); setSelected(null); }
  function goAgents(){ setPage("agents"); setSelected(null); }

  return (
    <div className="app">
      <Navbar onHome={goHome} onAbout={goAbout} onAgents={goAgents} />
      <main>
        {page==="home" && !selected && <Home onSelectGame={(g)=>{ setSelected(g); setPage("home") }} />}
        {selected && page==="home" && <GamePage name={selected} onBack={()=>setSelected(null)} />}
        {page==="about" && <About />}
        {page==="agents" && <Agents />}
      </main>
    </div>
  );
}
