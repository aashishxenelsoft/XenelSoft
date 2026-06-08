import "./button.css";

export default function Button({
  text = "Join Now, It's Free",
  type = "button",
  onClick,
  className = "",
  href,
}) {
  const inner = (
    <>
      <div className="cta-join-btn-spinner-container">
        <div className="cta-join-btn-spinner" aria-hidden />
      </div>
      <div className="cta-join-btn-front-layer" />
      <span className="cta-join-btn-text">{text}</span>
    </>
  );

  return (
    <div className={`cta-join-btn-wrapper ${className}`.trim()}>
      {href ? (
        <a className="cta-join-btn" href={href}>
          {inner}
        </a>
      ) : (
        <button className="cta-join-btn" type={type} onClick={onClick}>
          {inner}
        </button>
      )}
    </div>
  );
}