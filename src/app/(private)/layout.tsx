import { ReactNode } from "react";

import BaseLayout from "@/widgets/BaseLayout";

export default function PrivateLayout({ children }: { children: ReactNode }) {
  return <BaseLayout>{children}</BaseLayout>;
}
