function Recommendations() {
  return (
    <section className="recommendations">
      <h2 className="recommendations__title">My Recommendations</h2>

      <div className="recommendations__container">
        <article className="recommendations__card">
          <h3 className="recommendations__card-title">For Beginners</h3>
          <p className="recommendations__card-text">
            Light, smooth drinks that are easy to start with
          </p>

          <ul className="recommendations__list">
            <li className="recommendations__list-item">Jameson</li>
            <li className="recommendations__list-item">Bacardi</li>
            <li className="recommendations__list-item">Beefeater</li>
          </ul>
        </article>
        <article className="recommendations__card">
          <h3 className="recommendations__card-title">For Cocktails</h3>
          <p className="recommendations__card-text">
            Best base spirits for popular cocktails
          </p>

          <ul className="recommendations__list">
            <li className="recommendations__list-item">
              Rum (Mojito, Daiquiri)
            </li>
            <li className="recommendations__list-item">
              Gin (Gin&amp;Tonic, Clover Club)
            </li>
            <li className="recommendations__list-item">Tequila (Margarita)</li>
          </ul>
        </article>
        <article className="recommendations__card">
          <h3 className="recommendations__card-title">Strong Taste</h3>
          <p className="recommendations__card-text">
            For those who prefer bold and rich flavors
          </p>

          <ul className="recommendations__list">
            <li className="recommendations__list-item">Whiskey</li>
            <li className="recommendations__list-item">Cognac</li>
            <li className="recommendations__list-item">Gin</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Recommendations;
