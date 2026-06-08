import "./CommonButton.css";

export default function CommonButton({
  text = "Build With Us",
  type = "button",
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`common-btn ${className}`.trim()}
    >
      <span className="common-btn-text">{text}</span>
    </button>
  );
}