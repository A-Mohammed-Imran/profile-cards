import "./UserCard.css";

function UserCard({ image, name, email, username, onView }) {
  return (
    <article className="user-card">
      <img className="user-card__image" src={image} alt={`${name} profile`} />
      <div className="user-card__body">
        <h2 className="user-card__name">{name}</h2>
        <p className="user-card__role">@{username}</p>
        <p className="user-card__email">{email}</p>
        <button className="user-card__button" type="button" onClick={onView}>
          View Profile
        </button>
      </div>
    </article>
  );
}

export default UserCard;
