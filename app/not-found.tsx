import NotFoundView from "@/app/_components/not-found-view";
import { PAGE_CONTAINER_CLASS } from "@/app/_lib/constants";

export const metadata = {
  title: "Page not found",
};

function NotFound() {
  return (
    <div className={PAGE_CONTAINER_CLASS}>
      <NotFoundView
        title="This room does not exist"
        message="The page you are looking for could not be found. It may have moved, or the link may be mistyped."
        href="/"
        label="Back to the lobby"
      />
    </div>
  );
}

export default NotFound;
