"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import styles from "./RegisterScreen.module.css";

type Inputs = {
  nickname: string;
  password: string;
  passwordRepeat: string;
};

const schema = z.object({
  nickname: z.string().min(1, "Минимум 1 символ"),
  password: z.string().min(1, "Минимум 3 символа"),
  passwordRepeat: z.string().min(1, "Минимум 3 символа"),
});

const RegisterScreen = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    reset,
    watch,
    formState: { errors },
  } = useForm<Inputs>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(async (data: Inputs) => {
    console.log("data", data);

    if (data.password !== data.passwordRepeat) {
      setError("passwordRepeat", { type: "custom", message: "Пароли не совпадают" });
      return;
    }

    const { nickname, password } = data;

    try {
      await fetch("/api/users", {
        method: "POST",
        body: JSON.stringify({ nickname, password }),
      });
      router.replace("/");
    } catch (error) {
      console.log(error);
    }
  });

  const hasNicknameError = errors.nickname?.message;
  const hasPasswordError = errors.password?.message;
  const hasPasswordRepeatError = errors.passwordRepeat?.message;

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={onSubmit}>
        <label className={styles.label}>
          <p>Имя пользователя:</p>
          <input className={styles.input} {...register("nickname")} type="text" placeholder="Никнейм" />
          {hasNicknameError && <p className={styles.errorMessage}>{hasNicknameError}</p>}
        </label>

        <label className={styles.label}>
          <p>Пароль:</p>

          <input className={styles.input} {...register("password")} type="password" placeholder="Введите пароль..." />
          {hasPasswordError && <p className={styles.errorMessage}>{hasPasswordError}</p>}
        </label>

        <label className={styles.label}>
          <p>Повторите пароль:</p>

          <input
            className={styles.input}
            {...register("passwordRepeat")}
            type="password"
            placeholder="Введите пароль..."
          />
          {hasPasswordRepeatError && <p className={styles.errorMessage}>{hasPasswordRepeatError}</p>}
        </label>

        <Link className={styles.authLink} href="/auth/login">
          Войти в аккаунт
        </Link>
        <button className={styles.registerButton} type="submit">
          Регистрация
        </button>
      </form>
    </div>
  );
};

export default RegisterScreen;
