import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AnimatedBox() {
  const boxRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    // Box animation
    gsap.to(boxRef.current, {
      x: 1000,
      duration: 3,
      delay: 2,
      scale: 0 
    });

    // H1 animation
    gsap.to(headingRef.current, {
      y: 30,
      color: "red",
      duration: 2,
      delay: 1
    });
  }, []);

  return (
    <div>
      <h1 ref={headingRef}>hello</h1>

      <div
        ref={boxRef}
        style={{
          width: "100px",
          height: "100px",
          backgroundColor: "tomato",
          marginTop: "50px"
        }}
      >
        Box
      </div>
    </div>
  );
}