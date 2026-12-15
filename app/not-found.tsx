import NotFoundView from "@/app/_components/not-found-view";
import SiteFrame from "@/app/_components/site-frame";
import { PAGE_CONTAINER_CLASS } from "@/app/_lib/constants";

export const metadata = {
  title: "Page not found",
};

function NotFound() {
  return (
    <SiteFrame>
      <div className={PAGE_CONTAINER_CLASS}>
        <NotFoundView
          title="This room does not exist"
          message="The page you are looking for could not be found. It may have moved, or the link may be mistyped."
          href="/"
          label="Back to the lobby"
        />
      </div>
    </SiteFrame>
  );
}

export default NotFound;
