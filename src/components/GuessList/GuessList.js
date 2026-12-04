import React from "react";

import Guess from "../Guess/Guess";

function GuessList({ guessList }) {
  return (
    <div className="guess-results">
      {guessList.map((guess) => {
        return <Guess key={crypto.randomUUID()} validatedGuess={guess} />
      })}
    </div>
  );
}

export default GuessList;
