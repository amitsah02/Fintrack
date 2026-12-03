import React, { useEffect } from "react";
import Hero from "./Hero";
import Awards from "./Awards";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./Education";

import OpenAccount from "../OpenAccount";
import Navbar from "../Navbar";
import Footer from "../Footer";

function HomePage() {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("signedOut") !== "1") return;

    window.localStorage.removeItem("user");
    window.localStorage.removeItem("token");
    url.searchParams.delete("signedOut");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  return (
    <>
      <Hero />
      <Awards />
      <Stats />
      <Pricing />
      <Education />
      <OpenAccount />
    </>
  );
}

export default HomePage;
