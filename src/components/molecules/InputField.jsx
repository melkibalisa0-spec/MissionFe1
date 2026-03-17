function InputField({
  label,
  type = "text",
  id,
  name,
  placeholder,
  showPasswordIcon = false,
}) {
  return (
    <div className={`input-grup ${showPasswordIcon ? "password-wrapper" : ""}`}>
      <label className="label-form" htmlFor={id}>
        {label}
      </label>

      <input
        className="input-form"
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
      />

      {showPasswordIcon && (
        <img
          className="password-icon"
          src="/images/eye-off.png"
          alt="lihat password"
        />
      )}
    </div>
  );
}

export default InputField;