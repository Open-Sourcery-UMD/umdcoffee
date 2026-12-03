import './JoinHero.css';

export default function JoinHero() {
  return (
    <section className="join-hero-section">
      <div className="join-hero-card">
        <div className="join-hero-content">
          <span className="join-hero-eyebrow">For Students</span>
          <h1 className="join-hero-title">
            Find Your Seat <br />
            at the <span className="join-hero-highlight">Coffee Bar</span>
          </h1>
          <p className="join-hero-description">
            Free coffee every week and a community open to everyone, coffee lover or not. Here's how
            to get involved.
          </p>
        </div>
        <div className="join-hero-image">
          <img src="/hero-photo.png" alt="Latte art coffee cups on a wooden table" />
        </div>
      </div>
    </section>
  );
}
