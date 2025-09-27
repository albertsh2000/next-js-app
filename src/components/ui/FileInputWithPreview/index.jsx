import styles from "./FileInputWithPreview.module.css";
import ErrorMessage from "@/components/ui/ErrorMessage";

const FileInputWithPreview = ({
  label,
  id,
  file,
  setFile,
  imagePreview,
  setImagePreview,
  error,
}) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setFile(file);
    } else {
      setImagePreview("");
      setFile(null);
    }
  };

  return (
    <div className={styles.formGroup}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        type="file"
        onChange={handleFileChange}
        aria-describedby={id + "-help"}
        aria-invalid={error ? "true" : "false"}
        className={styles.inputFile}
      />
      {error && <ErrorMessage message={error} />}

      <p id={id + "-help"} className={styles.helpText}>
        Выберите изображение для предпросмотра
      </p>

      {imagePreview && (
        <div className={styles.imagePreview}>
          <img src={imagePreview} alt="Preview" width="100" />
        </div>
      )}
    </div>
  );
};

export default FileInputWithPreview;
