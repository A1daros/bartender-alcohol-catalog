import React from "react";

function AlcoholCard({ alcohol, onClick, onToggleFavorite, isFavorite }) {
  return (
    <div className="alcohol-card" onClick={onClick}>
      <h3 className="alcohol-card__title">{alcohol.name}</h3>
      <p className="alcohol-card__field">Type: {alcohol.type}</p>
      <p className="alcohol-card__field">Country: {alcohol.countryOfOrigin}</p>
      <p className="alcohol-card__field">ABV: {alcohol.abv}%</p>
      <p className="alcohol-card__price">
        Price: {alcohol.price} {alcohol.currency}
      </p>
      <p className="alcohol-card__description">
        Description: {alcohol.description}
      </p>
      <img
        className="alcohol-card__image"
        src={alcohol.image}
        alt="alcohol-images"
      />
      <button
        className={`favorite-btn ${isFavorite ? "active" : ""}`}
        onClick={(e) => {
          e.stopPropagation(); // щоб не відкривати модалку при кліку на кнопку
          onToggleFavorite();
        }}
      >
        {isFavorite ? "★" : "☆"}
      </button>
    </div>
  );
}

export default React.memo(AlcoholCard);
