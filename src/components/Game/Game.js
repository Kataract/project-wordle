import React, { useState } from "react";

import { sample } from '../../utils';
import { WORDS } from '../../data';

import GuessForm from "../GuessForm/GuessForm";
import GuessList from "../GuessList/GuessList";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guess, setGuess] = useState("");
  const [guessList, setGuessList] = useState([]);
  return (
    <>
      <GuessList guessList={guessList} />
      <GuessForm
        guess={guess}
        setGuess={setGuess}
        guessList={guessList}
        setGuessList={setGuessList}
      />
    </>
  );
}

export default Game;
