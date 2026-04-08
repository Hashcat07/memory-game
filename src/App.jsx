import { useState,useEffect } from "react";
import Container from "./components/Container"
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

    return (
        <Container
        data={cards}
        setCards={setCards}
        />
    )
}