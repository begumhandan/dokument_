import type { FC, PropsWithChildren } from "react";
import { NavMenu } from "./nav-menu/NavMenu";

export const Header: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="w-full grow-0 text-center rounded-2xl bg-[oklch(0.12_0.004_280)] text-[oklch(0.80_0_0)] p-4">
      <NavMenu />
      {children}
    </div>
  );
};
