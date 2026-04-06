function AlcoholCard({ alcohol }) {
  return (
    <div className="alcohol__card">
      <h3>{alcohol.name}</h3>
      <p>Type: {alcohol.type}</p>
      <p>Country: {alcohol.countryOfOrigin}</p>
      <p>ABV: {alcohol.abv}%</p>
      <p>
        Price: {alcohol.price} {alcohol.currency}
      </p>
      <p>Description: {alcohol.description}</p>
    </div>
  );
}

export default AlcoholCard;
