import NotFoundView from "@/app/_components/not-found-view";

export const metadata = {
  title: "Page not found",
};

function NotFound() {
  return (
    <NotFoundView
      title="This room does not exist"
      message="The page you are looking for could not be found. It may have moved, or the link may be mistyped."
      href="/"
      label="Back to the lobby"
    />
  );
}

export default NotFound;
