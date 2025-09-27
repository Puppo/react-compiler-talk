
import { memo } from 'react';
import './IncrementButton.css';

interface IncrementButtonProps {
  onIncrement: () => void;
}

export const IncrementButton = memo(({ onIncrement }: IncrementButtonProps) => {
  return (
    <div className="increment-button-container">
      <h3 className="component-title">Counter Control</h3>
      <p className="component-description">
        Click to increment the counter and see React Compiler in action!
      </p>
      <button className="increment-button" onClick={onIncrement}>
        <span className="button-icon">🚀</span>
        <span className="button-text">Increment</span>
        <div className="button-ripple"></div>
      </button>
    </div>
  );
})