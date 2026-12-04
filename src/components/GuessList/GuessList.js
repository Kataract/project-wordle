import React from "react";

import Guess from "../Guess/Guess";

function GuessList({ guessList }) {
  return (
    <div className="guess-results">
      {guessList.map((guess) => {
        return <Guess key={crypto.randomUUID()} guess={guess ? guess : []} />
      })}
    </div>
  );
}

export default GuessList;
