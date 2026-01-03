import React from "react";
import Herosection from "./Herosection";
import ScrollStoryHero from "./ScrollStoryHero";
import SlidingText from "./SlidingText";
import FiveSections from "./FiveSections";

function Home() {
  return (
    <div>
      <Herosection />
      <ScrollStoryHero />
      <SlidingText />
      <FiveSections />
    </div>
  );
}

export default Home;
