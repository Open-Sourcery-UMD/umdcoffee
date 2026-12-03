import JoinHero from '../components/JoinHero';
import MemberCard from '../components/MemberCard';
import Socials from '../components/Socials';
import './ForStudents.css';

export default function ForStudents() {
  return (
    <>
      <title>For Students | Coffee @ UMD</title>

      <JoinHero />

      <section className="ways-to-involve-section">
        <h2 className="ways-to-involve-heading">Ways to get involved</h2>
        <div className="ways-to-involve-grid">
          <MemberCard />
        </div>
      </section>

      <Socials />
    </>
  );
}
