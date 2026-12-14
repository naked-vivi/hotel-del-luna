import AccountLink from "@/app/_components/account-link";
import SignOutButton from "@/app/_components/signout-button";
import { ACCOUNT_NAV } from "@/app/_lib/options";

function AccountLinks({ collapsed = false, onNavigate }: AccountLinksProps) {
  return (
    <>
      <nav aria-label="Account navigation" className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        <ul className="space-y-1">
          {ACCOUNT_NAV.map((item) => (
            <li key={item.href}>
              <AccountLink {...item} collapsed={collapsed} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-6 border-t border-border pt-2">
        <SignOutButton collapsed={collapsed} />
      </div>
    </>
  );
}

export default AccountLinks;
