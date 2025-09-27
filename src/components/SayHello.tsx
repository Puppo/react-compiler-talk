
import { memo } from 'react';
import './SayHello.css';

interface SayHelloProps {
  name: string;
}


export const SayHello = memo(({ name }: SayHelloProps) => {
  return (
    <div className="say-hello-container">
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
    </div>
  );
})
