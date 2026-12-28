/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";
// KRYV-NEXUS footer glow using the Originkit Vane Footer template — colors swapped to KRYV green.
import * as OkReact from "react";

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
        baseColor="#4ade80"
        accentColor="#4ade80"
        speed={40}
        scale={130}
        density={200}
        pinch={41}
        fringe={100}
        placement={{ x: 0, y: 0, tilt: 0, angle: -180 }}
        advanced={{
          dust: 88, haze: 4, lean: 100, push: 4, seed: 22, bloom: 65, grain: 12, lanes: 41,
          stars: 50, twist: 2, fibres: 175, waistY: 50, breathe: 6, defocus: 100, flicker: 30,
          exposure: 85, vignette: 30, cyanShare: 0, flowSpeed: 40, occupancy: 54,
          pushRadius: 20, streakWidth: 1, violetShare: 0, streakLength: 27, breathePeriod: 6000,
          coreColor: "#4ade80",
          midColor: "#4ade80",
          hazeColor: "#050505",
          dustColor: "#4ade80",
          violetColor: "#4ade80",
        } as any}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
