export default function Child({ onButtonClick }) {
  return (
    <div className="child-demo">
      <p>This is the child component.</p>
      <button className="primary-button" onClick={onButtonClick}>
        Click Child Button
      </button>
    </div>
  );
}
