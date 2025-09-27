import styles from "./InputField.module.css";
import ErrorMessage from "@/components/ui/ErrorMessage";

const InputField = ({
  label,
  id,
  type,
  error,
  description,
  ...registerProps
}) => (
  <div className={styles.formGroup}>
    <label htmlFor={id} className={styles.label}>
      {label}
    </label>
    <input
      id={id}
      type={type}
      aria-invalid={error ? "true" : "false"}
      aria-describedby={id + "-error"}
      className={styles.inputText}
      {...registerProps}
    />
    {error && <ErrorMessage message={error} />}
    {description && <p className={styles.helpText}>{description}</p>}
  </div>
);

export default InputField;
