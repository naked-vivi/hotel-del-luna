import NotFoundView from "@/app/_components/not-found-view";

function NotFound() {
  return (
    <NotFoundView
      title="This cabin does not exist"
      message="We could not find that cabin. It may have been taken off the list, or the number may be mistyped."
      href="/cabins"
      label="All cabins"
    />
  );
}

export default NotFound;
