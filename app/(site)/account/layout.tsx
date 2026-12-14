import SideNavigation from "@/app/_components/side-navigation";

export default function Layout({ children }: ChildrenProps) {
  return (
    <div className="flex min-h-[calc(100svh-18rem)] flex-col gap-6 md:flex-row md:gap-10 lg:gap-14">
      <SideNavigation />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
