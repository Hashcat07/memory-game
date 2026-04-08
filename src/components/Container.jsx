import { useState } from "react"
import Card from "./Card"



export default function Container({data,setCards}){
    const [score,setScore]=useState(0)
    const [highScore,setHighScore]=useState(0)
    const [clickedCards,setClickedCards]=useState([])

    function handleClick(cardId){
        if(clickedCards.includes(cardId)){
            highScore<score? setHighScore(score):setHighScore(highScore)
            setScore(0)
            setClickedCards([])
            handleShuffle()
            return
        }
        setScore(score+1)
        setClickedCards([...clickedCards,cardId])
        highScore<score ? setHighScore(score):setHighScore(highScore)
        handleShuffle()
    }

    function handleShuffle(){
        const arr=[...data]
        for (let i = arr.length - 1; i > 0; i--) {
    	const j = Math.floor(Math.random() * (i + 1));
    	[arr[i], arr[j]] = [arr[j], arr[i]];
  	}
        setCards(arr)
    }
    return(<div className="container">
        <div className="scoreCounter">
            <div className="score">Score: {score}</div>
            <div className="highScore">High Score: {highScore}</div>
        </div>
    {data.map((pokemon)=>{
        return <Card key={pokemon.id} data={pokemon} handleClick={handleClick}/>
    })}
    </div>) 
}