import React from "react";

export default function Agents(){
  return (
    <div className="container" role="main" aria-labelledby="agents-heading">
      <h2 id="agents-heading">Agents & Contributions</h2>
      <p className="access-note">This page explains what each AI agent contributed to the project.</p>

      <section style={{marginTop:12}}>
        <h3>ChatGPT (Planning & Documentation)</h3>
        <ul>
          <li>Drafted the project outline and Phase 2 plan.</li>
          <li>Authored README, logs, and troubleshooting notes.</li>
          <li>Coordinated handoffs and verified integration.</li>
        </ul>
      </section>

      <section style={{marginTop:12}}>
        <h3>DeepSeek (Website & Accessibility)</h3>
        <ul>
          <li>Designed and implemented the portal shell (navbar, responsive grid).</li>
          <li>Ensured accessibility: ARIA roles, keyboard interactions, focus styles.</li>
          <li>Improved home UI, quick keys, and interactive cards.</li>
        </ul>
      </section>

      <section style={{marginTop:12}}>
        <h3>Gemini (Mini-Games)</h3>
        <ul>
          <li>Implemented three modular games: Tic-Tac-Toe, Snake, Memory Match.</li>
          <li>Added keyboard-first controls for playability and accessibility.</li>
          <li>Integrated basic scoring to localStorage for leaderboard functionality.</li>
        </ul>
      </section>

      <section style={{marginTop:12}}>
        <h3>How to extend</h3>
        <p className="small">Add more games by placing components into <code>src/games/</code> and creating GameCard entries in <code>src/pages/Home.jsx</code>.</p>
      </section>

    </div>
  );
}
