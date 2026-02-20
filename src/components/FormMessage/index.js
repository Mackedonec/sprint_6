import styles from "./FormErrors.module.css";

const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return <p className={styles.errorMessage}>{message}</p>;
};

export default ErrorMessage;
