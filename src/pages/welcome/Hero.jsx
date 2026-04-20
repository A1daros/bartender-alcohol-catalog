import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <h1 className="hero__title">AldBrew</h1>
      <h2 className="hero__slogan">From Azeroth to your Glass</h2>
      <Link to={"/catalog"} className="hero__button">
        Explore Catalog
      </Link>
    </section>
  );
}

export default Hero;
