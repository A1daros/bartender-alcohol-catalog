import About from "./welcome/About";
import Experience from "./welcome/Experience";
import Hero from "./welcome/Hero";
import Recommendations from "./welcome/Recommendations";

function WelcomePage() {
  return (
    <div>
      <Hero />
      <About />
      <Experience />
      <Recommendations />
    </div>
  );
}

export default WelcomePage;
