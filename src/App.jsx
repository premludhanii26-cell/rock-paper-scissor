// import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'

import React,{useState} from "react";
const choices=["rock","paper","scissors"];
function getWinner(player,computer) {
  if (player === computer) return "Draw";
  if ((player==="rock" && computer==="scissors") ||(player==="paper" && computer==="rock") ||(player==="scissors" && computer==="paper")) {
    return "You Win!";
  }
  return "Computer Wins!";
}

export default function App() {
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ player:0,computer:0});

  const playGame =(choice)=>{
  const computer = choices[Math.floor(Math.random()*3)];
  const winner = getWinner(choice, computer);

  setPlayerChoice(choice);
  setComputerChoice(computer);
  setResult(winner);

  if (winner === "You Win!") {
    setScore({ ...score, player: score.player+1});
  } else if (winner === "Computer Wins!") {
      setScore({ ...score, computer: score.computer+1});
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" , backgroundColor: "black"}}>
      <h1 style={{ color: "white"}}>Rock Paper Scissors</h1>
      <div>{choices.map((choice)=>(<button key={choice}onClick={() => playGame(choice)}style={{ margin:"10px",padding:"10px 20px"}}>{choice.toUpperCase()}</button>))}
      </div>

      <h2 style={{ color: "white"}}>Your Choice: {playerChoice}</h2>
      <h2 style={{ color: "white"}}>Computer Choice: {computerChoice}</h2>
      <h2 style={{ color: "white"}}>{result}</h2>

      <h3 style={{ color: "white"}}>Score</h3>
      <p style={{ color: "white"}}>You: {score.player} | Computer: {score.computer}</p>
    </div>
  );
}

// export default App
