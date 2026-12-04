import React from "react";

function Guess({ guess }) {
  return (
    <p className="guess">
      {guess.split("").map((g) => {
        return (
          <span key={crypto.randomUUID()} className="cell">
            {g}
          </span>
        );
      })}
    </p>
  );
}

export default Guess;
