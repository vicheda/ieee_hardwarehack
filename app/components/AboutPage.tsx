export default function AboutPage() {
  return (
    <section aria-labelledby="about-title" className="content-section about" id="about">
      <h2 className="section-title" id="about-title">
        built with us
      </h2>
      <p className="about__intro">
        A weekend hardware hackathon. Team up, grab some parts, and turn an idea
        into a working prototype. Never touched a soldering iron? Sign up, show
        up, and give it a go.
      </p>
      <div className="about__cards">
        <article className="about-card">
          <h3>Parts on us</h3>
          <p>
            Borrow Arduinos, Raspberry Pis, sensors, and displays from our
            loaner pool.
          </p>
          <button className="about-card__action" type="button">
            see parts
          </button>
        </article>
        <article className="about-card">
          <h3>Find your team</h3>
          <p>Come solo or with friends. We run team formation at kickoff.</p>
        </article>
      </div>
    </section>
  );
}
