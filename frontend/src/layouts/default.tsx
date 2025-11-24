import { Footer } from "@/components/layout/footer";
import { NavMenu } from "@/components/layout/nav-menu/NavMenu";
import type { FC, PropsWithChildren } from "react";
import { SideBar } from "@/components/layout/sidebar";

interface DefaultLayoutProps extends PropsWithChildren {
  showSidebar?: boolean;
}

export const DefaultLayout: FC<DefaultLayoutProps> = ({ children, showSidebar = true }) => {
  return (
    <div className="h-dvh w-full  bg-[#383838] flex flex-col p-5 gap-5">
      <NavMenu />

      <main className="bg-[#504e4e] flex p-4 rounded-2xl grow overflow-hidden">
        {showSidebar ? (
          <>
            <section className="bg-[#e3e3e3] basis-2/3 overflow-hidden rounded-l-lg">{children}</section>
            <section className="bg-[#e3e3e3] basis-1/3 overflow-hidden rounded-r-lg">
              <SideBar />
            </section>
          </>
        ) : (
          <section className="bg-[#e3e3e3] w-full overflow-hidden rounded-lg">{children}</section>
        )}
      </main>

      <Footer />
    </div>
  );
};
