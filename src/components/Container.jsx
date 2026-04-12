import { useState } from "react";
import Card from "./Card";

export default function Container({ data, handleShuffle }) {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [clickedCards, setClickedCards] = useState(new Set());
  const [gameOver, setGameOver] = useState({
    state: false,
    prevScore: 0,
    win: false,
  });

  function restart() {
    setScore(0);
    setClickedCards(new Set());
    setGameOver({ state: false, prevScore: 0, win: false });
    handleShuffle();
  }

  function handleClick(cardId) {
    if (clickedCards.has(cardId)) {
      setGameOver({ state: true, prevScore: score, win: false });
      setScore(0);
      setClickedCards(new Set());
      handleShuffle();
      return;
    }
    const newScore = score + 1;
    const newSet = new Set(clickedCards);
    if (newScore === data.length) {
      setGameOver({ state: true, prevScore: newScore, win: true });
      return;
    }
    newSet.add(cardId);
    setScore(newScore);
    setClickedCards(newSet);
    if (newScore > highScore) setHighScore(newScore);
    handleShuffle();
  }

  return (
    <div className="container">
      {gameOver.state ? (
        gameOver.win ? (
          <div className="gameOverDialog">
            <h1>You Win!!!</h1>
            <p>Perfect Score!!!</p>
          </div>
        ) : (
          <div className="gameOverDialog">
            <h1>Game Over!!!!</h1>
            <p>Your Score: {gameOver.prevScore}</p>
            <button onClick={restart}>Restart</button>
          </div>
        )
      ) : (
        <>
          <div className="scoreCounter">
            <div className="score">Score: {score}</div>
            <div className="highScore">High Score: {highScore}</div>
          </div>
          <div className="cardContainer">
            {data.map((pokemon) => {
              return (
                <Card
                  key={pokemon.id}
                  data={pokemon}
                  handleClick={handleClick}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
