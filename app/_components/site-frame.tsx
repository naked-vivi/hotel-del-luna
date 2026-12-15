import Footer from "@/app/_components/footer";
import Header from "@/app/_components/header";
import ScrollToTop from "@/app/_components/scroll-to-top";

function SiteFrame({ children }: ChildrenProps) {
  return (
    <>
      <Header />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default SiteFrame;
