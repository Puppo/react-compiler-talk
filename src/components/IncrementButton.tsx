
import './IncrementButton.css';

interface IncrementButtonProps {
  onIncrement: () => void;
}

let rendersCount = 0;

export function IncrementButton({ onIncrement }: IncrementButtonProps) {
  rendersCount++;
  return (
    <div className="increment-button-container">
      <div className="render-counter">
        Renders: {rendersCount}
      </div>
      <h3 className="component-title">Counter Control</h3>
      <p className="component-description">
        Click to increment the counter and see React Compiler in action!
      </p>
      <button className="increment-button" onClick={onIncrement}>
        <span className="button-icon">🚀</span>
        <span className="button-text">Increment</span>
        <div className="button-ripple"></div>
      </button>
      <div className="stats-badge">
        <span className="stats-label">Component Renders</span>
        <span className="stats-value">{rendersCount}</span>
      </div>
    </div>
  );
}