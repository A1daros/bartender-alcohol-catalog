import React from "react";

function AnalyticsPanel({ sortedAlcohols, sumPrice, sumAbv }) {
  return (
    <div className="app__average">
      <p>
        {sortedAlcohols.length === 0 ? "No alcohols found" : null}
        Average price: {(sumPrice / sortedAlcohols.length || 0).toFixed(2)} USD
      </p>
      <p>Average ABV: {(sumAbv / sortedAlcohols.length || 0).toFixed(2)} %</p>
    </div>
  );
}

export default React.memo(AnalyticsPanel);
