import { ReactNode } from "react";

import BaseLayout from "@/widgets/BaseLayout";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <BaseLayout>{children}</BaseLayout>;
}
