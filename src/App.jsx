import { useState, useEffect } from "react";
import Container from "./components/Container";
import "./App.css";

export default function App() {
  const [cards, setCards] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    async function fetchData() {
      setIsLoaded(false);
      setError(null);

      try {
        const offset = Math.floor(Math.random() * 1000);

        const resShort = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=12&offset=${offset}`,
        );

        if (!resShort.ok) throw new Error();

        const dataShort = await resShort.json();

        const detailed = await Promise.all(
          dataShort.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            if (!res.ok) throw new Error();

            const info = await res.json();
            return {
              id: info.id,
              name: info.name,
              image: info.sprites.front_default,
            };
          }),
        );

        setCards(detailed);
        setIsLoaded(true);
      } catch {
        setError("Failed to load data");
        setIsLoaded(true);
      }
    }

    fetchData();
  }, [retryKey]);

  function handleShuffle() {
    const arr = [...cards];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setCards(arr);
  }

  function handleRetry() {
    setRetryKey((key) => key + 1);
  }

  return (
    <>
      <header>
        <div className="title">
          <h1>Memory Game</h1>
        </div>
      </header>

      {!isLoaded ? (
        <div className="loaderWrapper">
          <div className="pokeball bounce"></div>
        </div>
      ) : error ? (
        <div className="errorBox">
          <p>{error}</p>
          <button onClick={handleRetry}>Retry</button>
        </div>
      ) : (
        <Container data={cards} handleShuffle={handleShuffle} />
      )}
    </>
  );
}
