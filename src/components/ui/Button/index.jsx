import styles from "./Button.module.css";

const Button = ({ onClick, children, className = "", variant = "primary" }) => {
  const baseClass = variant === "primary" ? styles.buttonPrimary : "";
  return (
    <button onClick={onClick} className={`${baseClass} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
