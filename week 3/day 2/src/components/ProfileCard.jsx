function ProfileCard(props) {
  return (
    <article className="profile-card">
      <div className="card-top-line" />
      <img
        className="profile-image"
        src={props.image}
        alt={`Portrait of ${props.name}`}
        loading="lazy"
      />
      <h3>{props.name}</h3>
      <p className="profile-role">{props.role}</p>
      <p className="profile-description">{props.description}</p>
      <span className="profile-badge">React profile</span>
    </article>
  );
}

export default ProfileCard;