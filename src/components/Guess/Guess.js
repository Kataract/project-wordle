import React from "react";

function Guess({ validatedGuess }) {
  return (
    <p className="guess">
      {validatedGuess.map((g) => {
        return (
          <span key={crypto.randomUUID()} className={`cell ${g.status}`}>
            {g.letter}
          </span>
        );
      })}
    </p>
  );
}

export default Guess;
