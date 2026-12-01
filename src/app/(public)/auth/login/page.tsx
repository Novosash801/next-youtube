import React from "react";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div>
      <Link href={"/auth/register"}>Создать аккаунт</Link>
    </div>
  );
};

export default LoginPage;
