import Hero from "../components/sections/Hero";
import ProblemSolution from "../components/sections/ProblemSolution";
import System from "../components/sections/System";
import Programs from "../components/sections/Programs";
import Proof from "../components/sections/Proof";
import Reports from "../components/sections/Reports";
import Reviews from "../components/sections/Reviews";
import Notices from "../components/sections/Notices";
import FAQ from "../components/sections/FAQ";
import CTA from "../components/sections/CTA";
import Footer from "../components/sections/Footer";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <System />
      <Programs />
      <Proof />
      <Reports />
      <Reviews />
      <Notices />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}

