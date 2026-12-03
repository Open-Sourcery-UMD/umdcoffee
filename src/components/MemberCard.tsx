import { Users } from 'lucide-react';
import Button from './Button';
import './MemberCard.css';

export default function MemberCard() {
  return (
    <div className="card member-card">
      <div className="card-image">
        <img
          src="https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80"
          alt=""
        />
      </div>
      <div className="card-content">
        <div className="card-icon-badge" aria-hidden="true">
          <Users size={28} />
        </div>
        <div className="card-content-body">
          <h3>Join as a member</h3>
          <p>
            Register on Terplink to become an official member of Coffee@UMD and keep up with club
            news.
          </p>
        </div>
        <Button variant="light" href="https://terplink.umd.edu/organization/coffee">
          Join on Terplink
        </Button>
      </div>
    </div>
  );
}
