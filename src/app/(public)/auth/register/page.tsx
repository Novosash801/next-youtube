import React from "react";
import Link from "next/link";

const RegisterPage = () => {
  return (
    <div>
      <Link href={"/auth/login"}>Войти</Link>
    </div>
  );
};

export default RegisterPage;
