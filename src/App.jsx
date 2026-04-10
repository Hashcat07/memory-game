import { useState,useEffect } from "react";
import Container from "./components/Container"
import "./App.css"
export default function App(){
    const[cards,setCards]=useState([])
    useEffect(()=>{
        async function fetchData() {
            const offset=Math.floor(Math.random()*1000)
            const resShort=await fetch(`https://pokeapi.co/api/v2/pokemon?limit=12&offset=${offset}`,{"mode":"cors"})
            const dataShort=await resShort.json()
            const detailed = await Promise.all(
            dataShort.results.map(async (pokemon) => {
        const res = await fetch(pokemon.url);
        const info = await res.json();
        return {
          id: info.id,
          name: info.name,
          image: info.sprites.front_default,
        };
      })
    );
    setCards(detailed)
        }
      fetchData()  
    },[])

    function handleShuffle(){
        const arr=[...cards]
        for (let i = arr.length - 1; i > 0; i--) {
    	const j = Math.floor(Math.random() * (i + 1));
    	[arr[i], arr[j]] = [arr[j], arr[i]];
  	}
        setCards(arr)
    }

    return (<>
      <header>
        <div className="title"><h1>Memory Game</h1></div>
      </header>
        <Container
        data={cards}
        handleShuffle={handleShuffle}
        />
      </>
    )
}