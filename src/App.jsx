
import { useState } from 'react'
import './App.css'

let guessNum = Math.floor(Math.random() * 100) + 1;
let guesses = 10;
let guess;


function App() {

  console.log(guessNum);
 
  const [value,setValue] = useState("");

  function change(select){
    setValue(select);
  }

  function check(){
    guess = document.getElementById("guess").value;

    if(guess){
      if(guess < guessNum){
        return change("YOUR GUESS IS LOWER.");
      }
      else if(guess > guessNum){
        return change("YOUR GUESS IS HIGHER.");
      }
      else{
        return change("CONGRATULATION !!! YOU GUESSED THE NUMBER.");
      }
    }
    else {
      return change("YOU ENTERED INVALID INPUT.");
    }
  }

  return (
    <div>
      <h2>NUMBER GUESSING GAME</h2><br/>
      <div className='card'><br/>
        <label className="gradient-text" for="guess">ENTER YOUR GUESS</label>
        <input type="number" id="guess" name="guess"/><br/><br/>
        <button onClick={() => {check()}}>SUBMIT</button><br/><br/>
        <div className="gradient-text">
          <h4>{value}</h4>
        </div>
      </div>
    </div>
    
  )
}

export default App
