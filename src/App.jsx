import { useState, useEffect } from "react";
import Container from "./components/Container";
import "./App.css";
export default function App() {
  const [cards, setCards] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const offset = Math.floor(Math.random() * 1000);

        const resShort = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=12&offset=${offset}`,
        );

        if (!resShort.ok) throw new Error("Failed to fetch list");

        const dataShort = await resShort.json();

        const detailed = await Promise.all(
          dataShort.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            if (!res.ok) throw new Error("Failed to fetch details");

            const info = await res.json();
            return {
              id: info.id,
              name: info.name,
              image: info.sprites.front_default,
            };
          }),
        );

        setCards(detailed);
      } catch (err) {
        console.error(err);
        setError("Something went wrong!");
      } finally {
        setIsLoaded(true);
      }
    }

    fetchData();
  }, []);

  function handleShuffle() {
    const arr = [...cards];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setCards(arr);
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
        <p>{error}</p>
      ) : (
        <Container data={cards} handleShuffle={handleShuffle} />
      )}
    </>
  );
}
