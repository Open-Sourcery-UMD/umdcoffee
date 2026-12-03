type OfficerNameTagProps = {
  name: string;
  role: string;
  order: string;
  photo?: string;
};

export default function OfficerNameTag({ name, role, order, photo }: OfficerNameTagProps) {
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('');

  return (
    <li className="team-tag">
      <p className="team-tag-hello">HELLO, I'M</p>
      <div className="team-tag-body">
        {/* Decorative either way: the name is right below. */}
        {photo ? (
          <img
            className="team-tag-photo"
            src={photo}
            alt=""
            width={88}
            height={88}
            loading="lazy"
          />
        ) : (
          <span className="team-tag-photo" aria-hidden="true">
            {initials}
          </span>
        )}
        <h3>{name}</h3>
        <p className="team-tag-role">{role}</p>
        <div className="team-tag-order">
          <small>Usual order:</small>
          <p>{order}</p>
        </div>
      </div>
    </li>
  );
}
