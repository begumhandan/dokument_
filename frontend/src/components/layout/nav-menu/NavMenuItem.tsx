import { NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

interface Props {
  title: string;
  href: string;
  icon: React.ElementType;
}

export const NavMenuItem = ({ title, href, icon: Icon }: Props) => {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink
        className={cn(
          " flex flex-col h-auto items-center px-5 py-2.5 text-sm font-medium rounded-lg transition-colors hover:bg-[oklch(0.12_0.004_280)] hover:text-[oklch(0.80_0_0)]"
        )}
        asChild
      >
        <Link href={href} to={"/"}>
          <Icon className=" mb-1.5 h-5 w-5" />
          {title}
        </Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};
