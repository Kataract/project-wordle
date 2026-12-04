import React from "react";

function GuessList({ guessList }) {
  return (
    <div className="guess-results">
      {guessList.map((g) => {
        return (
          <p className="guess" key={crypto.randomUUID()}>
            {g}
          </p>
        );
      })}
    </div>
  );
}

export default GuessList;
