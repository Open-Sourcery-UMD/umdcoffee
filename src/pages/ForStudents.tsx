import JoinHero from '../components/JoinHero';
import MemberCard from '../components/MemberCard';
import InvolvementCards from '../components/InvolvementCards';
import './ForStudents.css';

export default function ForStudents() {
  const openExternalLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <title>For Students | Coffee @ UMD</title>

      <JoinHero />

      <section className="ways-to-involve-section">
        <h2 className="ways-to-involve-heading">Ways to get involved</h2>

        <div className="ways-to-involve-grid">
          <div className="ways-left-column">
            <MemberCard
              onButtonClick={() =>
                openExternalLink('https://terplink.umd.edu/organization/coffee')
              }
            />
          </div>

          <div className="ways-right-column">
            <InvolvementCards
              onBaristaClick={() => openExternalLink('#')}
              onBoardClick={() => openExternalLink('#')}
              onCalendarClick={() => openExternalLink('#')}
            />
          </div>
        </div>
      </section>
    </>
  );
}