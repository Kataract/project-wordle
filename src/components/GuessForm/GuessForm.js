import React, { useState } from "react";

function GuessForm({ guessList, setGuessList, maxGuesses }) {
  const [guessCount, setGuessCount] = useState(0);
  const [guess, setGuess] = useState("");
  return (
    <form
      className="guess-input-wrapper"
      onSubmit={(event) => {
        event.preventDefault();

        // Update list
        const nextGuessList = [...guessList];
        nextGuessList[guessCount] = guess;
        setGuessList(nextGuessList);

        // Increase guess count
        setGuessCount(guessCount + 1);

        // Log and clear
        console.log(guess);
        setGuess("");
      }}
    >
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
      />
    </form>
  );
}

export default GuessForm;
