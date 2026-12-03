import './InvolvementCards.css';

interface InvolvementCardsProps {
  onBaristaClick: () => void;
  onBoardClick: () => void;
  onCalendarClick: () => void;
}

export default function InvolvementCards({
  onBaristaClick,
  onBoardClick,
  onCalendarClick,
}: InvolvementCardsProps) {
  return (
    <div className="involvement-cards-stack">
      {/* Card 1: Become a barista */}
      <div className="action-card">
        <div className="action-card-icon" aria-hidden="true">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
            <line x1="6" y1="2" x2="6" y2="4" />
            <line x1="10" y1="2" x2="10" y2="4" />
            <line x1="14" y1="2" x2="14" y2="4" />
          </svg>
        </div>
        <div className="action-card-body">
          <h3>Become a barista</h3>
          <p>
            Want to make drinks at our weekly socials? Fill out the barista
            interest form and we&apos;ll reach out about training.
          </p>
          <button
            type="button"
            className="action-card-btn"
            onClick={onBaristaClick}
          >
            Barista Interest Form
          </button>
        </div>
      </div>

      {/* Card 2: Join the board */}
      <div className="action-card">
        <div className="action-card-icon" aria-hidden="true">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <ellipse
              cx="12"
              cy="12"
              rx="6"
              ry="9"
              transform="rotate(35 12 12)"
            />
            <path d="M15.5 7.5c-2.5 2-2.5 7 0 9" />
          </svg>
        </div>
        <div className="action-card-body">
          <h3>Join the board</h3>
          <p>
            Help plan socials, partnerships, and barista classes. Fill out the
            board interest form to hear when positions open.
          </p>
          <button
            type="button"
            className="action-card-btn"
            onClick={onBoardClick}
          >
            Board Interest Form
          </button>
        </div>
      </div>

      {/* Card 3: See what's brewing */}
      <div className="action-card">
        <div className="action-card-icon" aria-hidden="true">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </div>
        <div className="action-card-body">
          <h3>See what&apos;s brewing</h3>
          <p>
            Check the club calendar for upcoming socials, collabs, and
            educational events.
          </p>
          <button
            type="button"
            className="action-card-btn"
            onClick={onCalendarClick}
          >
            View Calendar
          </button>
        </div>
      </div>
    </div>
  );
}