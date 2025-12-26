import "./App.css";
import { useEffect } from "react";

export default function App() {
  const panels = [
    "Panel One",
    "Panel Two",
    "Panel Three",
    "Panel Four",
    "Panel Five",
  ];

  useEffect(() => {
    const track = document.querySelector(".track");
    const section = document.querySelector(".scroll-section");

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const start = section.offsetTop;
      const height = section.offsetHeight - window.innerHeight;

      const progress = Math.min(Math.max((scrollTop - start) / height, 0), 1);

      const maxTranslate = track.scrollWidth - window.innerWidth;

      track.style.transform = `translateX(-${progress * maxTranslate}px)`;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section className="scroll-section">
        <div className="sticky">
          <div className="track">
            {panels.map((text, i) => (
              <div key={i} className="panel">
                {text}
              </div>
            ))}
          </div>
        </div>
        <div className="static-noise"></div>
      </section>
      <div className="fixed-top">
        <p className="fixed-top__text">
          Tune in to see me attempting tough challenges on WoW
          <br />
          Every week from 6PM to 11PM
        </p>
        <p className="logo">SHIKKUEG</p>
      </div>
      <div className="sidebar"></div>
    </>
  );
}
