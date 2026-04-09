function Modal({ alcohol, onClose }) {
  if (!alcohol) {
    return null;
  }

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__button" onClick={onClose}>
          x
        </button>
        <img src={alcohol.image} alt={alcohol.name} className="modal__image" />
        <h2>{alcohol.name}</h2>
        <p>
          <strong>Country: {alcohol.countryOfOrigin}</strong>
        </p>
        <p>
          <strong>ABV: {alcohol.abv} %</strong>
        </p>
        <p>
          <strong>Price:</strong> ${alcohol.price}
        </p>
        <p>{alcohol.description}</p>
      </div>
    </div>
  );
}

export default Modal;
