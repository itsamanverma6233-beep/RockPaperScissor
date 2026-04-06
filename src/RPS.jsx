import { useState } from "react";

export default function RockPaperGame() {

  const [moveInfo, setMoveInfo] = useState("");
  const [result, setResult] = useState("");

  const [myScore, setMyScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [tieScore, setTieScore] = useState(0);

  const moves = ["Rock", "Paper", "Scissor"];

  const icons = {
    Rock: "✊",
    Paper: "✋",
    Scissor: "✌️"
  };

  function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);
    return moves[randomIndex];
  }

  function playGame(playerMove) {
    const compMove = getComputerChoice();

    setMoveInfo(
      `You: ${icons[playerMove]}  |  Computer: ${icons[compMove]}`
    );

    if (playerMove === compMove) {
      setResult("It's a Tie!");
      setTieScore(tieScore + 1);
    } 
    else if (
      (playerMove === "Rock" && compMove === "Scissor") ||
      (playerMove === "Paper" && compMove === "Rock") ||
      (playerMove === "Scissor" && compMove === "Paper")
    ) {
      setResult("You Win!");
      setMyScore(myScore + 1);
    } 
    else {
      setResult("Computer Wins!");
      setComputerScore(computerScore + 1);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      
      <h2>Rock Paper Scissors</h2>

      <div style={{ fontSize: "40px", margin: "20px" }}>
        <button onClick={() => playGame("Rock")}>✊</button>
        <button onClick={() => playGame("Paper")}>✋</button>
        <button onClick={() => playGame("Scissor")}>✌️</button>
      </div>

      <h3>{moveInfo}</h3>
      <h2>{result}</h2>

      <h3>
        My Wins: {myScore} | Computer Wins: {computerScore} | Tie: {tieScore}
      </h3>

    </div>
  );
}