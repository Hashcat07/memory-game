# 🎴 Pokémon Memory Card Game

A React-based memory card game built with the PokéAPI. Test your memory by clicking each Pokémon exactly once — click the same one twice and it's game over!

## 🎮 How to Play

- **Click** a Pokémon card to score a point
- **Don't click the same Pokémon twice** — that ends the game
- Cards **shuffle** after every click to keep you on your toes
- Beat your **high score** by surviving as long as possible

## ✨ Features

- 12 randomly selected Pokémon fetched from the PokéAPI on every session
- Tracks **current score** and **high score**
- Animated Pokéball loading spinner while data is fetched
- **Error handling** with a retry button if the API call fails
- **Game Over screen** showing your final score with a restart option
- Fully randomized card shuffle after each click (Fisher-Yates algorithm)

## 🛠️ Built With

- [React](https://react.dev/) — UI and state management
- [Vite](https://vitejs.dev/) — build tooling
- [PokéAPI](https://pokeapi.co/) — Pokémon data and sprites

## 🧠 Concepts Practiced

- `useState` and `useEffect` hooks
- Fetching from an external API with `Promise.all`
- Lifting state up and unidirectional data flow
- Immutable state updates (using `Set` for O(1) lookups)
- Conditional rendering (loading, error, game over states)
- Fisher-Yates shuffle algorithm

## 🚀 Getting Started

```bash
git clone https://github.com/Hashcat07/memory-card.git
cd memory-card
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── Container.jsx   # Game logic, score state, click handling
│   ├── Card.jsx        # Individual Pokémon card
│   └── Svg.jsx         # Pokéball SVG icon
├── App.jsx             # Data fetching, shuffle logic, loading/error states
└── App.css             # Styles
```

## 🔗 Live Demo

[View Live →](https://pokimemory.netlify.app/)