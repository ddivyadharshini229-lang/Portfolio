function Card({ name, role, email, color }) {
  return (
    <div
      style={{
        borderTop: `4px solid ${color}`,
        padding: "15px",
        margin: "10px",
        width: "200px",
      }}
    >
      <h3>{name}</h3>
      <p>{role}</p>
      <p>{email}</p>
    </div>
  );
}

export default Card;
