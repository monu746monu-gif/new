import { useEffect, useRef, useState } from "react";

const LETTERS = ["F", "L", "A", "W", "S"];

export default function FlawsIntro() {
  const letterRefs = useRef([]);
  const centerWordRef = useRef(null);
  const navLogoRef = useRef(null);
  const navItemsRef = useRef([]);
  const navbarRef = useRef(null);
  const overlayRef = useRef(null);
  const [phase, setPhase] = useState("intro");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
    script.onload = () => {
      const gsap = window.gsap;
      const tl = gsap.timeline();

      gsap.set(letterRefs.current, { opacity: 0, y: 50 });
      gsap.set(navItemsRef.current, { opacity: 0, y: -8 });
      // Keep nav logo hidden (just a placeholder for layout) — we'll show it after flight
      gsap.set(navLogoRef.current, { opacity: 0 });
      gsap.set(navbarRef.current, { opacity: 0 });

      // Phase 1: Letters stagger up one by one
      tl.to(letterRefs.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Phase 2: Fly the word from center to top-left navbar position
      tl.add(() => {
        const wordEl = centerWordRef.current;
        const logoEl = navLogoRef.current;

        const wordRect = wordEl.getBoundingClientRect();
        const logoRect = logoEl.getBoundingClientRect();

        // Delta: where logo top-left is vs word top-left
        const dx = logoRect.left - wordRect.left;
        const dy = logoRect.top - wordRect.top;

        // Scale factor
        const currentSize = parseFloat(getComputedStyle(wordEl).fontSize);
        const targetSize = parseFloat(getComputedStyle(logoEl).fontSize);
        const scaleRatio = targetSize / currentSize;

        // Animate the flying word
        gsap.to(wordEl, {
          x: dx,
          y: dy,
          scale: scaleRatio,
          transformOrigin: "0% 0%",
          duration: 1.05,
          ease: "expo.inOut",
          onComplete: () => {
            gsap.set(wordEl, { opacity: 0 });
            gsap.set(logoEl, { opacity: 1 });
            setPhase("done");
          },
        });

        // Navbar fades in mid-flight
        gsap.to(navbarRef.current, {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.35,
        });

      }, "+=0.75");

      // Phase 3: Nav items fade in after flight lands (~1.05s after phase 2 starts)
      tl.to(navItemsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
      }, "+=1.15");
    };
    document.head.appendChild(script);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@900&family=DM+Sans:ital,wght@0,400;0,500;1,400&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { background: #fff; overflow-x: hidden; }

        .navbar {
          position: fixed; top: 0; left: 0; right: 0; height: 62px;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 40px; z-index: 100; background: #fff;
          border-bottom: 1px solid #e6e6e6;
        }
        .nav-logo {
          font-family: 'Unbounded', sans-serif; font-weight: 900;
          font-size: 1.05rem; letter-spacing: 0.06em; color: #0a0a0a;
          cursor: pointer;
        }
        .nav-links { display: flex; gap: 40px; }
        .nav-link {
          font-family: 'DM Sans', sans-serif; font-weight: 500;
          font-size: 0.72rem; letter-spacing: 0.18em;
          text-transform: uppercase; color: #111; text-decoration: none;
          transition: opacity 0.2s;
        }
        .nav-link:hover { opacity: 0.4; }

        .overlay {
          position: fixed; inset: 0; z-index: 200; background: transparent;
          display: flex; align-items: center; justify-content: center;
          pointer-events: none;
        }
        .overlay-bg {
          position: fixed; inset: 0; z-index: 199; background: #fff;
        }
        .center-word {
          display: flex; gap: 0.01em;
          font-family: 'Unbounded', sans-serif; font-weight: 900;
          font-size: clamp(5rem, 15vw, 11rem);
          color: #0a0a0a; letter-spacing: -0.04em; line-height: 1;
          user-select: none;
        }
        .letter { display: inline-block; }

        .page-content { padding-top: 62px; min-height: 100vh; }
        .hero { padding: 90px 40px 0; max-width: 1100px; margin: 0 auto; }
        .eyebrow {
          font-family: 'DM Sans', sans-serif; font-size: 0.72rem;
          letter-spacing: 0.22em; text-transform: uppercase; color: #aaa;
          margin-bottom: 32px;
        }
        .headline {
          font-family: 'Unbounded', sans-serif; font-weight: 900;
          font-size: clamp(2.2rem, 5.5vw, 4.5rem); color: #0a0a0a;
          line-height: 1.08; letter-spacing: -0.025em; margin-bottom: 36px;
        }
        .subtext {
          font-family: 'DM Sans', sans-serif; font-size: 1rem;
          line-height: 1.8; color: #777; max-width: 480px;
        }
        .rule { width: 100%; height: 1px; background: #ebebeb; margin-top: 70px; }
      `}</style>

      {/* Navbar */}
      <nav className="navbar" ref={navbarRef} style={{ opacity: 0 }}>
        <div className="nav-logo" ref={navLogoRef} style={{ opacity: 0 }}>FLAWS</div>
        <div className="nav-links">
          {["Home", "Services", "About", "Contact"].map((item, i) => (
            <a
              key={item}
              href="#"
              className="nav-link"
              ref={(el) => (navItemsRef.current[i] = el)}
              style={{ opacity: 0 }}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* White BG overlay (fades out as navbar comes in) */}
      <div
        className="overlay-bg"
        ref={overlayRef}
        style={{ opacity: phase === "done" ? 0 : 1, transition: "opacity 0.3s" }}
      />

      {/* Flying word layer — always transparent bg, just holds the word */}
      <div className="overlay">
        <div className="center-word" ref={centerWordRef}>
          {LETTERS.map((l, i) => (
            <span key={i} className="letter" ref={(el) => (letterRefs.current[i] = el)}>
              {l}
            </span>
          ))}
        </div>
      </div>

      {/* Page Content */}
      <div className="page-content">
        <div className="hero">
          <p className="eyebrow">Est. 2024 — Creative Studio</p>
          <h1 className="headline">Crafted with<br />brutal honesty.</h1>
          <p className="subtext">
            Perfection is a myth. We design with intention, build with precision,
            and find beauty in the unfinished edges that make things real.
          </p>
          <div className="rule" />
        </div>
      </div>
    </>
  );
}