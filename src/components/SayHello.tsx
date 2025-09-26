
import './SayHello.css';

interface SayHelloProps {
  name: string;
}

let rendersCount = 0;

function SayHelloC({ name }: SayHelloProps) {
  rendersCount++;
  return (
    <div className="say-hello-container">
      <div className="render-counter">
        Renders: {rendersCount}
      </div>
      <h3 className="component-title">Welcome Message</h3>
      <p className="component-description">
        A dynamic greeting component showcasing React Compiler optimization
      </p>
      <div className="greeting-card">
        <div className="greeting-icon">👋</div>
        <h2 className="greeting-text">
          Hello, <span className="greeting-name">{name}</span>!
        </h2>
        <div className="greeting-decoration">
          <div className="decoration-dot"></div>
          <div className="decoration-dot"></div>
          <div className="decoration-dot"></div>
        </div>
      </div>
      <div className="stats-badge">
        <span className="stats-label">Component Renders</span>
        <span className="stats-value">{rendersCount}</span>
      </div>
    </div>
  );
}

export const SayHello = SayHelloC