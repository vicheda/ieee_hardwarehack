import Image from "next/image";
import arduino from "../assets/arduino.png";
import breadboard from "../assets/breadboard.png";
import AboutPage from "./AboutPage";
import Faq from "./Faq";
import NavBar from "./NavBar";
import Sponsor from "./Sponsor";
import Timeline from "./Timeline";
import Tracks from "./Tracks";

export default function HomePage() {
  return (
    <main id="top" className="landing-page">
      <NavBar />
      <section aria-labelledby="hero-title" className="hero">
        <Image
          alt="Illustration of an Arduino board"
          className="hero__art hero__art--arduino"
          priority
          src={arduino}
        />
        <div className="hero__copy">
          <h1 id="hero-title">
            <span>hardware</span>
            <span>hack ’27</span>
          </h1>
          <p className="hero__details">
            jan 16–17&nbsp; | &nbsp;on-campus&nbsp; | &nbsp;venue TBD
          </p>
          <a className="hero__register" href="https://forms.gle/KqjNhiw2D6eAairu8" target="_blank">
            Register
          </a>
        </div>
        <Image
          alt="Illustration of a breadboard circuit"
          className="hero__art hero__art--breadboard"
          priority
          src={breadboard}
        />
      </section>
      <AboutPage />
      <Tracks />
      <Timeline />
      <Faq />
      <Sponsor />
      <footer className="site-footer">
        <p>made with love by nu_ieee &lt;3</p>
      </footer>
    </main>
  );
}
