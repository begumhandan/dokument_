import { useNavigate } from "@tanstack/react-router";
import { NavigationMenu, NavigationMenuList } from "@/components/ui/navigation-menu";
import { navigationMenuItems } from "./nav-items";
import { NavMenuItem } from "./NavMenuItem";

export const NavMenu = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[oklch(0.12_0.004_280)] text-[oklch(0.80_0_0)] w-full p-5 rounded-2xl">
      <span
        onClick={() => navigate({ to: "/Home" })}
        className="text-4xl font-serif bg-[(--background-soft)] cursor-pointer hover:opacity-60 transition-opacity"
      >
        Dokument
      </span>
      <div className=" justify-items-end w-full p-3 rounded-2xl bg-[oklch(0.12 0.004 280)] text-[oklch(0.985 0.000 0)] font-serif text-xl">
        <NavigationMenu>
          <NavigationMenuList className="space-x-8">
            {navigationMenuItems.map((item) => (
              <NavMenuItem key={item.title} title={item.title} href={item.href} icon={item.icon} />
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  );
};
