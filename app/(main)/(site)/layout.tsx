import { PAGE_CONTAINER_CLASS } from "@/app/_lib/constants";

export default function Layout({ children }: ChildrenProps) {
  return <div className={PAGE_CONTAINER_CLASS}>{children}</div>;
}
