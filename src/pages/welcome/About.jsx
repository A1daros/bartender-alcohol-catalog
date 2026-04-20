function About() {
  return (
    <section className="about-wrapper">
      <article className="about">
        <h2 className="about__title">About Project</h2>
        <p className="about__description">
          The site is created as a practical guide to the world of alcohol -
          from basic categories to specific brands and their features
        </p>
      </article>

      <div className="goals">
        <h3 className="goals__title">Our main Goals:</h3>
        <ul className="goals__list">
          <li className="goals__list-item">
            To help better understand different types of drinks
          </li>
          <li className="goals__list-item">
            To teach you to choose alcohol according to your own tastes
          </li>
          <li className="goals__list-item">
            To provide structured information in one place
          </li>
        </ul>
      </div>

      <article className="expert">
        <h3 className="expert__title">What is special about us?</h3>
        <p className="expert__description">
          The project combines a theoretical base with practical experience as a{" "}
          <strong>senior bartender</strong>. This allows us to provide not only
          descriptions, but also real recommendations from the industry.
        </p>
      </article>
    </section>
  );
}

export default About;
