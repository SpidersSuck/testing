import React from "react";

export default function About(){
  return (
    <div className="container" role="main" aria-labelledby="about-heading">
      <h2 id="about-heading">About the Mini Web Game Portal</h2>
      <p className="access-note">This portal was built as a Phase 2 implementation to demonstrate multi-agent coordination. The goal was to create an accessible, keyboard-first hub for small browser games.</p>

      <section style={{marginTop:12}}>
        <h3>Project Goals</h3>
        <ul>
          <li>Design a responsive, accessible portal for mini-games.</li>
          <li>Implement lightweight games with keyboard controls.</li>
          <li>Demonstrate clear agent specialization and handoffs.</li>
        </ul>
      </section>

      <section style={{marginTop:12}}>
        <h3>Technical Stack</h3>
        <ul>
          <li>React + Vite for fast development.</li>
          <li>Vanilla CSS for compact styling (accessible dark theme).</li>
          <li>localStorage used for simple score persistence.</li>
        </ul>
      </section>

      <section style={{marginTop:12}}>
        <h3>Accessibility Notes</h3>
        <p className="small">All interactive elements include ARIA labels and are keyboard-navigable. Games provide clear keyboard controls: arrow keys, Enter/Space, and R for restart where applicable.</p>
      </section>

      <section style={{marginTop:12}}>
        <h3>How to run locally</h3>
        <ol>
          <li>Install dependencies: <code>npm install</code></li>
          <li>Start dev server: <code>npm run dev</code></li>
          <li>Open the Vite URL (usually <code>http://localhost:5173</code>).</li>
        </ol>
      </section>

      <section style={{marginTop:12}}>
        <h3>Credits</h3>
        <p className="small">Built by coordinated AI agents: ChatGPT (plan), DeepSeek (site), Gemini (games).</p>
      </section>
    </div>
  );
}
