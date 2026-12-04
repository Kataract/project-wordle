import React, { useState } from "react";

import { checkGuess, checkWinner } from "../../game-helpers";
import ResultsBanner from "../ResultsBanner/ResultsBanner";

function GuessForm({ answer, guessList, setGuessList, maxGuesses }) {
  const [guessCount, setGuessCount] = useState(0);
  const [guess, setGuess] = useState("");
  const [isWinner, setIsWinner] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isComplete) {
      return;
    }

    // html validation is a bit sketch
    if (guess.length < 5) return;

    // Validate guess and if we're done or not
    const result = checkGuess(guess, answer);
    const winState = checkWinner(result);
    setIsWinner(winState);

    // Update list
    const nextGuessList = [...guessList];
    nextGuessList[guessCount] = result;
    setGuessList(nextGuessList);

    // Increase guess count
    setGuessCount(guessCount + 1);

    // Log and clear
    console.log(guess);
    setGuess("");

    // Completeness check
    if (guessCount + 1 >= maxGuesses || winState) {
      setIsComplete(true);
    }
  };
  return (
    <form className="guess-input-wrapper" onSubmit={handleSubmit}
    >
      <div role="status" aria-live="polite">
        <p className="visually-hidden">
          {maxGuesses - guessCount} guesses remaining.
        </p>
        {isComplete && (
          <ResultsBanner
            winner={isWinner}
            guessCount={guessCount}
            answer={answer}
          />
        )}
      </div>
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        value={guess}
        onChange={(event) => {
          setGuess(event.target.value.toLocaleUpperCase());
        }}
        minLength={5}
        maxLength={5}
        pattern="[a-zA-Z]{5}"
        title="5 letter word"
        disabled={isComplete}
      />
    </form>
  );
}

export default GuessForm;
