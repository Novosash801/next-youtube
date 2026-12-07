"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import styles from "./LoginScreen.module.css";

type Inputs = {
  nickname: string;
  password: string;
};

const schema = z.object({
  nickname: z.string().min(1, "Минимум 1 символ"),
  password: z.string().min(1, "Минимум 3 символа"),
});

const LoginScreen = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<Inputs>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit((data: Inputs) => {
    console.log("data", data);
  });

  const hasNicknameError = errors.nickname?.message;
  const hasPasswordError = errors.password?.message;

  return (
    <div className={styles.container}>
      <form className={styles.form}>
        <label className={styles.label}>
          <p>Имя пользователя</p>
          <input className={styles.input} {...register("nickname")} type="text" placeholder="Никнейм" />
          {hasNicknameError && <p className={styles.errorMessage}>{hasNicknameError}</p>}
        </label>

        <label className={styles.label}>
          <p>Пароль</p>

          <input className={styles.input} {...register("password")} type="password" placeholder="Введите пароль..." />
          {hasPasswordError && <p className={styles.errorMessage}>{hasPasswordError}</p>}
        </label>

        <Link className={styles.authLink} href="/">
          Войти
        </Link>

        <Link className={styles.registerLink} href="/auth/register">
          Создать аккаунт
        </Link>
      </form>
    </div>
  );
};

export default LoginScreen;
