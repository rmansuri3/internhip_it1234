function Greeting(props) {
  return (
    <article className="greeting-card">
      <span className="greeting-icon" aria-hidden="true">✦</span>
      <div>
        <h3>Hello, {props.name}!</h3>
        <p>You are learning <strong>{props.topic}</strong> today.</p>
      </div>
    </article>
  );
}

export default Greeting;