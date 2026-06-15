import { Header, Footer } from "@/components/layout";
import { Hero, DualProfiles, Projects, DesignShowcase, Contact } from "@/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DualProfiles />
        <Projects />
        <DesignShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
