import NavLink from "@/app/_components/nav-link";
import { MAIN_NAV } from "@/app/_lib/constants";

function Navigation() {
  return (
    <nav aria-label="Main navigation" className="no-scrollbar min-w-0 overflow-x-auto">
      <ul className="flex items-center gap-x-6 sm:gap-x-10">
        {MAIN_NAV.map((item) => (
          <li key={item.href}>
            <NavLink {...item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
