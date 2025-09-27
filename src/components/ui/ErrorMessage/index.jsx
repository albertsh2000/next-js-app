import styles from "./ErrorMessage.module.css";

const ErrorMessage = ({ message }) => (
  <p className={styles.errorText}>{message}</p>
);

export default ErrorMessage;
