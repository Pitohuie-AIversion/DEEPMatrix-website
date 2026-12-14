export function ScenePlaceholder() {
  return (
    <div
      aria-label="Static underwater environment concept"
      className="scene-placeholder"
      role="img"
    >
      <span className="scene-placeholder__label">STATIC OCEAN CONCEPT</span>
      <div aria-hidden="true" className="scene-placeholder__canvas">
        <span className="scene-placeholder__orb" />
        <svg
          className="scene-placeholder__route"
          fill="none"
          viewBox="0 0 400 260"
        >
          <path d="M22 182C91 196 106 75 182 91s97 98 196 16" />
        </svg>
        <span className="scene-placeholder__node scene-placeholder__node--one" />
        <span className="scene-placeholder__node scene-placeholder__node--two" />
      </div>
      <div className="scene-placeholder__caption">
        <strong>Underwater environment</strong>
        <span>Concept visualization · not a live robot scene</span>
      </div>
    </div>
  );
}
