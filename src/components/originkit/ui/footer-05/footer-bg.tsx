/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";
// The footer's glowing hourglass light, loaded after the page shows (WebGL).
import * as OkReact from "react";

/** next/dynamic, which the site does not deliver: the part loads after mount, as with `ssr: false`. */
function dynamic(load: any, options?: { loading?: any }): any {
  let Loaded: any = null;
  return function Dynamic(props: any) {
    const [, loaded] = OkReact.useState(0);
    OkReact.useEffect(() => {
      let on = true;
      if (!Loaded) {
        Promise.resolve(typeof load === "function" ? load() : load).then((m: any) => {
          Loaded = m && typeof m === "object" && "default" in m ? m.default : m;
          if (on) loaded((n: number) => n + 1);
        });
      }
      return () => {
        on = false;
      };
    }, []);
    if (Loaded) return OkReact.createElement(Loaded, props);
    return options?.loading ? OkReact.createElement(options.loading, { isLoading: true }) : null;
  };
}

const GlowingHourglassShaped = dynamic(() => import("@/components/originkit/ui/footer-05/glowing-hourglass-shaped"), { ssr: false });

export default function FooterBg() {
  return (
    <div className="vfoot-bg" aria-hidden="true" data-originkit-motion-priority="low">
      <GlowingHourglassShaped
        background="#000000"
        baseColor="#3B6BFF"
        accentColor="#7CC4FF"
        speed={40}
        scale={130}
        density={200}
        pinch={41}
        fringe={100}
        placement={{ x: 0, y: 0, tilt: 0, angle: -180 }}
        advanced={{
          dust: 88, haze: 4, lean: 100, push: 4, seed: 22, bloom: 65, grain: 12, lanes: 41,
          stars: 50, twist: 2, fibres: 175, waistY: 50, breathe: 6, defocus: 100, flicker: 30,
          exposure: 85, vignette: 30, cyanShare: 58, flowSpeed: 40, occupancy: 54,
          pushRadius: 20, streakWidth: 1, violetShare: 85, streakLength: 27, breathePeriod: 6000,
          coreColor: "#DDE6FF",
          midColor: "#4A5DB8",
          hazeColor: "#1E2A6E",
          dustColor: "#D8E0F0",
          violetColor: "#6C7CFF",
        } as any}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
