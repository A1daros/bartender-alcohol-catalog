function Experience() {
  return (
    <section className="experience">
      <h2 className="experience__title">Senior Bartender</h2>

      <div className="experience__container">
        <aside className="experience__stats">
          <ul className="experience__list">
            <li className="experience__list-item">
              <strong>Place of work:</strong> FlashBowl
            </li>
            <li className="experience__list-item">
              <strong>Experience:</strong> since July 2023
            </li>
            <li className="experience__list-item">
              Worked with over 100 products
            </li>
            <li className="experience__list-item">
              Daily interaction with customers
            </li>
          </ul>
        </aside>

        <article className="experience__details">
          <div className="experience__description">
            <p>
              Since July 2023, I've been working as a Senior Bartender at
              FlashBowl bowling club, where I manage bar operations, train
              staff, and curate the drink menu.
            </p>
          </div>

          <div className="experience__lists">
            <div className="experience__list-group">
              <h3 className="experience__subtitle">What i do:</h3>
              <ul className="experience__list">
                <li className="experience__list-item">
                  Distribute work among staff and prescribe work schedules
                </li>
                <li className="experience__list-item">
                  Analyzing the bar menu
                </li>
                <li className="experience__list-item">
                  Conducting a sales analysis
                </li>
                <li className="experience__list-item">
                  Inventory management for goods
                </li>
              </ul>
            </div>

            <div className="experience__list-group">
              <h3 className="experience__subtitle">
                What this gives to the project:
              </h3>
              <ul className="experience__list">
                <li className="experience__list-item">
                  Real recommendations based on practical skills
                </li>
                <li className="experience__list-item">
                  Accurate taste descriptions
                </li>
                <li className="experience__list-item">
                  The difference between alcohol
                </li>
                <li className="experience__list-item">
                  Properly designed work structure
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
