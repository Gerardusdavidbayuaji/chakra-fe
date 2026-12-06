import type { ReactNode } from "react";

import Logo from "@/components/layout/Logo";

type propsAuthLayout = {
  /** Panel merek di kiri (≥1024px): judul, ilustrasi, dan sebagainya. */
  aside?: ReactNode;
  children: ReactNode;
};

/** Layout halaman sebelum login (login, sesi berakhir). */
const AuthLayout = (props: propsAuthLayout) => {
  const { aside, children } = props;

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {aside && (
        <aside className="hidden flex-col justify-between gap-10 bg-primary-50 p-12 lg:flex">
          <Logo subtitle="Cicilan premi" />
          <div className="flex flex-col gap-6">{aside}</div>
          <span aria-hidden />
        </aside>
      )}
      <main className="flex flex-col items-center justify-center gap-8 bg-background px-6 py-12">
        {aside && <Logo subtitle="Cicilan premi" className="lg:hidden" />}
        <div className="w-full max-w-[400px]">{children}</div>
      </main>
    </div>
  );
};

export default AuthLayout;