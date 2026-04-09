function AnalyticsPanel({ soretedAlcohols, sumPrice, sumAbv }) {
  return (
    <div className="app__average">
      <p>
        {soretedAlcohols.length === 0 ? "No alcohols found" : null}
        Average price: {(sumPrice / soretedAlcohols.length || 0).toFixed(2)}
        USD
      </p>
      <p>Average ABV: {(sumAbv / soretedAlcohols.length || 0).toFixed(2)} %</p>
    </div>
  );
}

export default AnalyticsPanel;
