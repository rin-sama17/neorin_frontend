import TopBar from "@/components/store/TopBar";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/store/navbar/Navbar";
import { MobileNav } from "@/components/store/navbar/MobileNav";

export default function StoreLayout({ children }) {
  return (
    <div className=" min-h-dvh bg-background">
      <TopBar />

      <Navbar />
      <main className="min-h-dvh">{children}</main>

      <Footer />
      <MobileNav />
    </div>
  );
}
