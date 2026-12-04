import React, { useState } from "react";

import { sample, range } from "../../utils";
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";

import GuessForm from "../GuessForm/GuessForm";
import GuessList from "../GuessList/GuessList";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

// Cheap and dirty way to have "empty" slots - no class name so all cells render plain
const initialGuesses = range(0, NUM_OF_GUESSES_ALLOWED).map((item) => {
  return range(0, 5).map((j) => {
    return { letter: "", status: "" };
  });
});

function Game() {
  const [guessList, setGuessList] = useState(initialGuesses);
  return (
    <>
      <GuessList guessList={guessList} />
      <GuessForm
        answer={answer}
        guessList={guessList}
        setGuessList={setGuessList}
        maxGuesses={NUM_OF_GUESSES_ALLOWED}
      />
    </>
  );
}

export default Game;
