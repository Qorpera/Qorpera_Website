/* Original V24 artwork; department leads are distinct from the worker family. */
const ART = {
  crown: "avatars/crown.png",
  rocket: "avatars/rocket.png",
  flame: "avatars/flame-pink.png",
  acorn: "avatars/acorn.png",
  planet: "avatars/planet-teal.png",
  heart: "avatars/heart.png",
  ghost: "avatars/ghost.png",
  product: "department-heads/product-lead-tower-violet.png",
  business: "department-heads/business-lead-comet.png",
};

function AgentAvatar({ name, size = 48, status = false, className = "", style }) {
  return (
    <span
      className={`agent-avatar ${className}`.trim()}
      data-avatar={name}
      aria-hidden="true"
      style={{ "--avatar-size": `${size}px`, ...style }}
    >
      <img src={`/v24/${ART[name]}`} width={size} height={size} alt="" draggable="false" decoding="async" />
      {status ? <span className="agent-avatar__status" /> : null}
    </span>
  );
}

export { AgentAvatar };
