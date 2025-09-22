# AI Integration Log — Phase 2 (Expanded, 5 prompts each)

This expanded log simulates a richer set of prompts and responses across the three agents (DeepSeek, Gemini, ChatGPT) during implementation. The prompts below use "me" to refer to the person interacting with the agents.

---

## DeepSeek (Website / Portal) — Prompts & Responses

### Prompt D1
**me:** "Build a shell for the portal: navbar, responsive grid, accessible roles, dark theme."  
**DeepSeek:** Implemented navbar, grid layout, CSS variables for contrast, and ARIA roles. Included sticky nav and focus styles.

### Prompt D2
**me:** "Make the home screen interactive: quick keys, focusable cards, leaderboard preview."  
**DeepSeek:** Added quick keys (1/2/3), focusable cards, leaderboard placeholder in header. Ensured all interactive elements have aria-labels.

### Prompt D3
**me:** "Polish the card UI: hover lift, gradient button, responsive spacing."  
**DeepSeek:** Updated styles with transforms, shadow, gradient buttons, and improved spacing. Added CSS for mobile responsiveness.

### Prompt D4
**me:** "Add pages for About and Agents, and wire nav buttons."  
**DeepSeek:** Implemented About and Agents pages, wired Navbar to control app state, and ensured pages are accessible.

### Prompt D5
**me:** "Make the navbar look nicer and add visual feedback for interactions."  
**DeepSeek:** Enhanced nav button styles, added hover/active transforms and clearer focus outlines.

---

## Gemini (Games) — Prompts & Responses

### Prompt G1
**me:** "Create a keyboard-friendly Tic-Tac-Toe as a React component."
**Gemini:** Implemented Tic-Tac-Toe with arrow-key navigation, Enter to place, and Restart button. Focus management included.

### Prompt G2
**me:** "Implement Snake using canvas, ensure arrow-key controls, pause/resume, and restart."
**Gemini:** Built Snake with canvas rendering, arrow keys for direction, Space to pause/resume, R to restart. Score persists to localStorage leaderboard on game over.

### Prompt G3
**me:** "Add a simple Memory Match game with keyboard navigation and restart."
**Gemini:** Implemented Memory Match with arrow keys to move focus, Enter to flip cards, and R to restart. Cards are shuffled and matching logic added.

### Prompt G4
**me:** "Make all games modular and exportable so DeepSeek can embed them."
**Gemini:** Ensured each game is a standalone React component in `src/games/` with clear props and ARIA labels.

### Prompt G5
**me:** "Fix Snake so it reliably updates and draws at a steady speed and records the score."
**Gemini:** Rewrote the Snake loop to use a stable interval, used refs to manage mutable state, and ensured score persistence to localStorage.

---

## ChatGPT (Docs & Integration) — Prompts & Responses

### Prompt C1
**me:** "Write a README explaining install/run, accessibility notes, and agent credits."
**ChatGPT:** Drafted README with steps, notes on controls, and agent attributions.

### Prompt C2
**me:** "Create an integration log summarizing the phase with steps used."
**ChatGPT:** Wrote the initial ai-integration-log-phase2.md and expanded this log with more prompts.

### Prompt C3
**me:** "Document keyboard controls and how scores are stored."
**ChatGPT:** Added accessibility notes to README, documented controls for each game, and explained the localStorage leaderboard format.

### Prompt C4
**me:** "Prepare a short troubleshooting section for common issues when running locally."
**ChatGPT:** Added guidelines: ensure Node version, dev server port, canvas rendering fixes, and clearing localStorage for stale scores.

### Prompt C5
**me:** "Update logs to use 'me' instead of 'Student' and expand to 5 prompts each."
**ChatGPT:** Updated and expanded the integration logs accordingly.

---

## How I used these agent outputs
- DeepSeek provided the visual and structural implementation that became `src/` layout and pages.
- Gemini provided the game components placed into `src/games/`.
- ChatGPT authored documentation and logs, and coordinated final integration.
