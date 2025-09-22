import React from "react";

export default function Navbar({ onHome, onAbout, onAgents }) {
  return (
    <header className="navbar" role="banner" aria-label="Main Navigation">
      <div className="brand">
        <span className="logo" aria-hidden="true"></span>
        <div>
          <div className="title">Mini Web Game Portal</div>
          <div style={{fontSize:12,color:"var(--muted)"}}>Accessible mini-games hub</div>
        </div>
      </div>
      <nav className="nav-actions" role="navigation" aria-label="Site">
        <button onClick={onHome} aria-label="Go home">Home</button>
        <button onClick={onAgents} aria-label="Agents & Contributions">Agents</button>
        <button onClick={onAbout} aria-label="About this project">About</button>
      </nav>
    </header>
  );
}
