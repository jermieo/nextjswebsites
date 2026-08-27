export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-media" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=2000&q=80"
          alt=""
        />
        <div className="hero-scrim" />
      </div>

      <div className="hero-content">
        <p className="hero-brand">RexCab</p>
        <h1>City rides that show up on time.</h1>
        <p className="hero-sub">
          Clean cabs, tracked drivers, and clear fares for airport, city, and
          outstation trips.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">
            Book now
          </a>
          <a href="#services" className="btn btn-ghost">
            View services
          </a>
        </div>
      </div>
    </section>
  );
}
