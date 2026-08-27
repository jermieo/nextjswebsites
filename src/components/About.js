export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-grid">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=1400&q=80"
            alt="RexCab sedan on city street"
          />
        </div>
        <div className="about-copy">
          <h2>About RexCab</h2>
          <p>
            We started RexCab to make everyday travel feel simple—honest
            pricing, verified drivers, and cars that arrive when we say they
            will.
          </p>
          <p>
            From short city hops to late-night airport runs, our dispatch team
            keeps every trip tracked and every fare clear before you sit down.
          </p>
          <ul className="about-points">
            <li>Verified professional drivers</li>
            <li>GPS-tracked fleet</li>
            <li>Transparent fares, no surprise add-ons</li>
            <li>24/7 booking &amp; support</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
