import OfficerNameTag from './OfficerNameTag';
import './Team.css';

// Placeholder data: replace with real officers before release. Photos go in public/officers/.
const officers = Array.from({ length: 15 }, (_, id) => ({
  id,
  name: 'Officer Name',
  role: 'Role',
  order: 'Usual order',
}));

export default function Team() {
  return (
    <section className="team" aria-labelledby="team-title">
      <h2 id="team-title">Meet the officers pouring your coffee</h2>
      <ul className="team-grid">
        {officers.map(({ id, ...officer }) => (
          <OfficerNameTag key={id} {...officer} />
        ))}
      </ul>
    </section>
  );
}
