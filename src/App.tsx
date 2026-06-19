import { useRef } from "react";
import Scene from "./components/three/Scene";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Platform from "./components/Platform";
import Solutions from "./components/Solutions";
import Showcase from "./components/Showcase";
import Process from "./components/Process";
import Applications from "./components/Applications";
import Partners from "./components/Partners";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { useMouse } from "./hooks/useMouse";
import { useScrollProgress } from "./hooks/useScrollProgress";

const App = (): JSX.Element => {
  const showcaseRef = useRef<HTMLElement>(null);
  const mouseRef = useMouse();
  const scrollRef = useScrollProgress(showcaseRef);

  return (
    <div className="relative">
      {/* Canvas 3D fixed di belakang seluruh konten (tidak menghalangi scroll/klik) */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Scene scrollRef={scrollRef} mouseRef={mouseRef} />
      </div>

      {/* Konten halaman */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Stats />
        <Platform />
        <Solutions />
        <Showcase ref={showcaseRef} />
        <Process />
        <Applications />
        <Partners />
        <CTA />
        <Footer />
      </div>
    </div>
  );
};

export default App;
