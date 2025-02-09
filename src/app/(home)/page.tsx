import { Footer } from "@/app/(home)/footer";
import LoginBanner from "./login-banner";

export default function HomePage() {
  return (
    <div>
      <section className="h-[calc(100vh-3rem)] sticky top-0"></section>
      <section className="sticky top-0 h-screen z-10">
        <LoginBanner className="sticky top-0 z-30 shadow-lg bottom-0" />
      </section>
      <Footer />
    </div>
  );
}
