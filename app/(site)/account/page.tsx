import PageHeader from "@/app/_components/page-header";

export const metadata = {
  title: "Guest area",
};

export default function Page() {
  return (
    <PageHeader
      eyebrow="Guest area"
      title="Welcome, Vivian"
      description="Your reservations and guest details, kept in one quiet place."
    />
  );
}
