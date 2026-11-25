export default function AboutPage() {
  return (
    <section aria-labelledby="about-title" className="content-section about" id="about">
      <h2 className="section-title" id="about-title">
        build with us
      </h2>
      <p className="about__intro">
        Want to build something cool (and real)? Join NU IEEE for our Hardware Hackathon! :) Spend a weekend dreaming, designing, tinkering, coding, wiring, and building something awesome.
      </p>
      <div className="about__cards">
        <article className="about-card">
          <h3>Parts on us</h3>
          <p>
            Borrow Arduinos, Raspberry Pis, sensors, and displays from our
            loaner pool.
          </p>
          <button className="about-card__action" type="button">
            <a href="https://docs.google.com/spreadsheets/d/1YOFxMFLmLf75b_tp8nVVqVfXF-9PW7drc0r3zJzKTQk/edit?usp=sharing" target="_blank">
              See parts
            </a>
          </button>
        </article>
        <article className="about-card">
          <h3>Team matching</h3>
          <p>Come solo or with friends. We also run team formation at kickoff :)</p>
        </article>
      </div>
    </section>
  );
}
