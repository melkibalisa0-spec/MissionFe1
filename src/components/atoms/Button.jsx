function Button({
  type = "button",
  className = "",
  children,
  icon = null,
}) {
  return (
    <button type={type} className={className}>
      {icon && <img className="form-button2" src={icon} alt="button icon" />}
      <span>{children}</span>
    </button>
  );
}

export default Button;