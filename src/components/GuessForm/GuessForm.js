import React from "react";

function GuessForm({ guess, setGuess, guessList, setGuessList }) {
  return (
    <form
      className="guess-input-wrapper"
      onSubmit={(event) => {
        event.preventDefault();
        const nextGuessList = [...guessList, guess];
        setGuessList(nextGuessList);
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
