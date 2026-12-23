
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

function LenisProvider({ children }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.08,
        smoothWheel: true,
        wheelMultiplier: 1,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}

export default LenisProvider;
