/* Approved V24 portraits represent fictional demo identities, not customers. */
function PersonAvatar({ name, photo, size = 36 }) {
  return (
    <img
      className="person-avatar"
      src={`/v24/people/${photo}.jpg`}
      width={size}
      height={size}
      alt={`${name}, profilbillede fra produktdemoen`}
      loading="lazy"
      decoding="async"
    />
  );
}

export { PersonAvatar };
