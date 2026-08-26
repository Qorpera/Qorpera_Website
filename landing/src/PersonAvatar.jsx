/* Illustrated people, so a human collaborator is never mistaken for a staff
 * character. Drawn rather than photographed: the section shows named individuals,
 * and inventing faces of real people to fill a mockup is not something to ship.
 * The head-and-shoulders silhouette reads as a person at 36px, where a photo
 * would just be a smudge anyway.
 */

const HAIR = {
  short: (colour) => <circle cx="50" cy="38" r="21.5" fill={colour} />,
  curls: (colour) => (
    <g fill={colour}>
      <circle cx="35" cy="35" r="11.5" />
      <circle cx="50" cy="27" r="12.5" />
      <circle cx="65" cy="35" r="11.5" />
    </g>
  ),
  long: (colour) => (
    <g fill={colour}>
      <circle cx="50" cy="39" r="21.5" />
      <rect x="28" y="38" width="11" height="36" rx="5.5" />
      <rect x="61" y="38" width="11" height="36" rx="5.5" />
    </g>
  ),
};

function PersonAvatar({ name, skin, hair, hairStyle = "short", shirt, background, size = 36 }) {
  const clipId = `avatar-clip-${name.toLowerCase()}`;
  return (
    <svg
      className="person-avatar"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${name}, profile picture`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <circle cx="50" cy="50" r="50" fill={background} />
        {HAIR[hairStyle](hair)}
        <rect x="42" y="55" width="16" height="22" rx="8" fill={skin} />
        <ellipse cx="50" cy="102" rx="33" ry="28" fill={shirt} />
        <circle cx="50" cy="44" r="18" fill={skin} />
        <g fill="#2b2118">
          <circle cx="43.5" cy="44" r="2.4" />
          <circle cx="56.5" cy="44" r="2.4" />
        </g>
      </g>
    </svg>
  );
}

export { PersonAvatar };
