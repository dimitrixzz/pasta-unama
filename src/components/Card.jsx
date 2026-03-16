function Card({ titulo, texto }) {
  return (
    <div className="card">
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </div>
  );
}

export default Card;