import NotFoundView from "@/app/_components/not-found-view";
import { PAGE_CONTAINER_CLASS } from "@/app/_lib/constants";

function NotFound() {
  return (
    <div className={PAGE_CONTAINER_CLASS}>
      <NotFoundView
        title="This cabin does not exist"
        message="We could not find that cabin. It may have been taken off the list, or the number may be mistyped."
        href="/cabins"
        label="All cabins"
      />
    </div>
  );
}

export default NotFound;
