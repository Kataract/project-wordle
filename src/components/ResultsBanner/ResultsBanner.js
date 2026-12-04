import React from "react";

function ResultsBanner({ winner, guessCount, answer }) {
  return (
    <div className={`banner ${winner ? "happy" : "sad"}`}>
      <p>
        {winner && (
          <>
            <strong>Congratulations!</strong> Got it in{" "}
            <strong>
              {guessCount} guess{guessCount === 1 ? "" : "es"}
            </strong>
            .
          </>
        )}
        {!winner && (
          <>
            Sorry, the correct answer is <strong>{answer}</strong>.
          </>
        )}
      </p>
    </div>
  );
}

export default ResultsBanner;
