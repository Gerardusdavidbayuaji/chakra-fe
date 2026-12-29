import type { ReactNode } from "react";

import Logo from "@/components/layout/Logo";
import BrandPanel from "@/pages/auth/components/BrandPanel";

type propsAuthSplitLayout = {
  /** id judul halaman (h1) untuk aria-labelledby. */
  labelledBy: string;
  children: ReactNode;
};

/** Layout halaman auth: panel merek di kiri (≥1024px), formulir di kanan. */
const AuthSplitLayout = (props: propsAuthSplitLayout) => {
  const { labelledBy, children } = props;

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <BrandPanel />
      <section
        aria-labelledby={labelledBy}
        className="flex flex-col items-center justify-center gap-8 px-6 py-12 lg:px-10 xl:px-14"
      >
        <Logo className="lg:hidden" />
        <div className="w-full max-w-[400px]">{children}</div>
      </section>
    </div>
  );
};

export default AuthSplitLayout;
