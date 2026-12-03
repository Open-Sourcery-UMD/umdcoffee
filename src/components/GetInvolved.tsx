import { Bean, Calendar, Coffee } from 'lucide-react';
import MemberCard from './MemberCard';
import ReusableCard from './ReusableCard';
import './GetInvolved.css';

// Placeholder hrefs until the club sends the real form and calendar URLs.
const linkCards = [
  {
    icon: <Coffee size={28} />,
    title: 'Become a barista',
    description:
      "Want to make drinks at our weekly socials? Fill out the barista interest form and we'll reach out about training.",
    buttonLabel: 'Barista Interest Form',
    href: '#',
  },
  {
    icon: <Bean size={28} />,
    title: 'Join the board',
    description:
      'Help plan socials, partnerships, and barista classes. Fill out the board interest form to hear when positions open.',
    buttonLabel: 'Board Interest Form',
    href: '#',
  },
  {
    icon: <Calendar size={28} />,
    title: "See what's brewing",
    description: 'Check the club calendar for upcoming socials, collabs, and educational events.',
    buttonLabel: 'View Calendar',
    href: '#',
  },
];

export default function GetInvolved() {
  return (
    <section className="get-involved" aria-labelledby="get-involved-heading">
      <h2 id="get-involved-heading">Ways to get involved</h2>
      <div className="get-involved-grid">
        <MemberCard />
        <div className="get-involved-links">
          {linkCards.map((card) => (
            <ReusableCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
