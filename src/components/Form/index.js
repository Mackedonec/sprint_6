import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createFormSchema } from "../FormSchemas";
import ErrorMessage from "../FormMessage";
import styles from "./Form.module.css";

export default function RegisterForm() {
  const [message, setMessage] = useState(null);

  const schema = createFormSchema();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      userName: "",
      userEmail: "",
      userPassword: "",
      userPasswordConfirm: "",
      userBirthday: "",
      userRole: "user",
      accessCode: "",
      acceptTerms: false,
    },
  });

  const selectedRole = watch("userRole");

  const handleReset = () => {
    reset();
    setMessage(null);
  };

  const loadDemoUser = () => {
    setValue("userName", "Admin John");
    setValue("userEmail", "admin@test.com");
    setValue("userPassword", "Admin!123");
    setValue("userPasswordConfirm", "Admin!123");
    setValue("userBirthday", "1990-01-01");
    setValue("userRole", "admin");
    setValue("accessCode", "9999");
    setValue("acceptTerms", true);
    setMessage(null);
  };

  const onSubmit = async (data) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          body: JSON.stringify(data),
          headers: {
            "Content-type": "application/json; charset=UTF-8",
          },
        },
      );

      if (!response.ok) {
        throw new Error(
          "The server is not responding, please try again later.",
        );
      }

      const result = await response.json();
      setMessage(result);
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.inputGroup}>
        <label htmlFor="userName" className={styles.label}>
          User Name
        </label>
        <input
          id="userName"
          className={styles.input}
          {...register("userName")}
        />
        <ErrorMessage message={errors.userName?.message} />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="userEmail" className={styles.label}>
          User Email
        </label>
        <input
          id="userEmail"
          className={styles.input}
          {...register("userEmail")}
        />
        <ErrorMessage message={errors.userEmail?.message} />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="userPassword" className={styles.label}>
          User Password
        </label>
        <input
          type="password"
          id="userPassword"
          className={styles.input}
          {...register("userPassword")}
        />
        <ErrorMessage message={errors.userPassword?.message} />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="userPasswordConfirm" className={styles.label}>
          User Password Confirm
        </label>
        <input
          type="password"
          id="userPasswordConfirm"
          className={styles.input}
          {...register("userPasswordConfirm")}
        />
        <ErrorMessage message={errors.userPasswordConfirm?.message} />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="userBirthday" className={styles.label}>
          User Birth Day
        </label>
        <input
          type="date"
          id="userBirthday"
          className={styles.input}
          {...register("userBirthday")}
        />
        <ErrorMessage message={errors.userBirthday?.message} />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="userRole" className={styles.label}>
          Role
        </label>
        <select
          id="userRole"
          className={styles.input}
          {...register("userRole")}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <ErrorMessage message={errors.userRole?.message} />
      </div>

      {selectedRole === "admin" && (
        <div className={styles.inputGroup}>
          <label htmlFor="accessCode" className={styles.label}>
            Access Code
          </label>
          <input
            id="accessCode"
            type="password"
            className={styles.input}
            {...register("accessCode")}
            placeholder="Enter admin code"
          />
          <ErrorMessage message={errors.accessCode?.message} />
        </div>
      )}

      <div className={styles.checkboxGroup}>
        <input
          type="checkbox"
          id="acceptTerms"
          className={styles.checkbox}
          {...register("acceptTerms")}
        />
        <label htmlFor="acceptTerms" className={styles.label}>
          I accept the terms and conditions
        </label>
        <ErrorMessage message={errors.acceptTerms?.message} />
      </div>

      <button className={styles.button} type="submit">
        Submit
      </button>

      <button className={styles.button} type="button" onClick={loadDemoUser}>
        Load demo user
      </button>

      <button className={styles.button} type="button" onClick={handleReset}>
        Reset
      </button>
      {message && (
        <div className={styles.responseBox}>
          <h3>Дані успішно відправлені:</h3>
          <div className={styles.resultDetails}>
            <p className={styles.resultItem}>
              <strong>User Name:</strong> {message.userName}
            </p>
            <p className={styles.resultItem}>
              <strong>User Email:</strong> {message.userEmail}
            </p>
            <p className={styles.resultItem}>
              <strong>User Birth Day:</strong> {message.userBirthday}
            </p>
            <p className={styles.resultItem}>
              <strong>User Password:</strong>{" "}
              {"*".repeat(message.userPassword?.length || 8)}
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
