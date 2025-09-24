function Button({ 
  onClick, 
  children, 
  type = "button", 
  disabled = false, 
  className = "",
  variant = "primary" 
}) {
  const baseClass = "btn";
  const variantClass = `btn-${variant}`;
  const buttonClass = `${baseClass} ${variantClass} ${className}`;

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={buttonClass}
    >
      {children}
    </button>
  );
}

export default Button;