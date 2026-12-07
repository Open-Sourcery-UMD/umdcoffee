import { ArrowUpRight } from 'lucide-react';
import Button from './Button';
import './BaristaCta.css';

export default function BaristaCta() {
  return (
    <section className="barista-cta" aria-labelledby="barista-cta-heading">
      <svg
        className="barista-cta-decorations"
        viewBox="0 0 1024 586"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="var(--color-primary)" strokeWidth="1" opacity="0.55">
          <path d="M0 178C127 207 188 313 209 457" />
          <path d="M1024 178C895 210 833 318 814 450" />
        </g>
        <path
          fill="var(--color-accent)"
          d="M251 102Q252 112 262 113Q252 114 251 125Q250 114 240 113Q250 112 251 102Z"
        />
        <path
          fill="var(--color-primary)"
          d="M777 77Q778 85 786 86Q778 87 777 95Q776 87 768 86Q776 85 777 77Z"
        />
      </svg>

      <div className="barista-cta-content">
        <p className="barista-cta-label">Free barista classes</p>
        <h2 id="barista-cta-heading">
          Learn it behind
          <br />
          <em>the bar.</em>
        </h2>
        <p className="barista-cta-description">
          Our baristas teach free hands-on classes every semester — espresso, milk steaming, latte
          art and more. No experience needed, just curiosity.
        </p>
        <div className="barista-cta-actions">
          <Button className="barista-cta-interest" href="#">
            Barista interest form <ArrowUpRight size={18} aria-hidden="true" focusable="false" />
          </Button>
          <Button className="barista-cta-terplink" variant="light" href="#">
            Join on TerpLink
          </Button>
        </div>
      </div>

      <div className="barista-cta-photos">
        <figure className="barista-cta-polaroid barista-cta-class">
          <span className="barista-cta-tape" aria-hidden="true" />
          <img
            src="/resources/barista-class.jpg"
            alt="Hands holding cups of coffee with different latte art designs around a table"
            width={240}
            height={180}
            loading="lazy"
          />
          <figcaption>barista class #3 ☕</figcaption>
        </figure>
        <div className="barista-cta-social">
          <figure className="barista-cta-polaroid">
            <span className="barista-cta-tape" aria-hidden="true" />
            <img
              src="/resources/fall-social.jpg"
              alt="A cup of coffee topped with latte art at a coffee social"
              width={240}
              height={180}
              loading="lazy"
            />
            <figcaption>first social, fall ’26</figcaption>
          </figure>
          <div className="barista-cta-sticker">
            <svg viewBox="0 0 128 128" aria-hidden="true" focusable="false">
              <path d="M64 5Q72-3 78 8Q89 1 93 14Q106 11 107 24Q120 25 116 38Q130 43 122 54Q134 64 122 74Q130 85 116 90Q120 103 107 104Q106 117 93 114Q89 127 78 120Q72 131 64 123Q56 131 50 120Q39 127 35 114Q22 117 21 104Q8 103 12 90Q-2 85 6 74Q-6 64 6 54Q-2 43 12 38Q8 25 21 24Q22 11 35 14Q39 1 50 8Q56-3 64 5Z" />
            </svg>
            <span>Free every semester</span>
          </div>
        </div>
      </div>
    </section>
  );
}
