# Mini Web Game Portal — Phase 2 (Final)

This repository contains a small React + Vite project implementing the **Mini Web Game Portal** with three mini-games: **Tic-Tac-Toe**, **Snake**, and **Memory Match**.

## What's included
- Portal shell with navbar, game cards, and accessible layout (DeepSeek).
- Tic-Tac-Toe, Snake, and Memory Match games as modular components (Gemini).
- Documentation and expanded integration logs (ChatGPT).

## Requirements
- Node.js (v16+) and npm
- Recommended: modern browser

## Install and Run
1. Install dependencies:
```bash
npm install
```
2. Run development server:
```bash
npm run dev
```
3. Open the local URL shown by Vite (usually http://localhost:5173)

## Game Controls
- **Tic-Tac-Toe:** Arrow keys to move selection, Enter or Space to place, Restart button to reset.
- **Snake:** Arrow keys to move, Space to pause/resume, R to restart. Score saves to localStorage on game over.
- **Memory Match:** Arrow keys to move focus, Enter or Space to flip, R to restart.

## Agents & Contributions
Visit the **Agents** page from the navbar to see a breakdown of what each AI agent did.

## Accessibility Notes
- All interactive elements have ARIA labels.
- Keyboard-first controls for all games and focus management on game containers.
- High-contrast dark theme and clear focus outlines.

## Agent contributions
- **ChatGPT**: Project planning, README, and logs.
- **DeepSeek**: Portal layout and accessibility-focused structure.
- **Gemini**: Implemented game logic for Tic-Tac-Toe, Snake, and Memory Match.
