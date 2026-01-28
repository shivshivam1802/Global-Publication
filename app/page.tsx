import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Eligibility } from "@/components/eligibility";
import { Guidelines } from "@/components/guidelines";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Eligibility />
        <Guidelines />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
