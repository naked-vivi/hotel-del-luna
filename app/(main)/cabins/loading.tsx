import PageLoader from "@/app/_components/page-loader";
import { PAGE_CONTAINER_CLASS } from "@/app/_lib/constants";

function Loading() {
  return (
    <div className={PAGE_CONTAINER_CLASS}>
      <PageLoader message="Lighting the cabins" />
    </div>
  );
}

export default Loading;
