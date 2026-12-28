/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";
// KRYV-NEXUS footer terminal animation — muted steel stream on near-black.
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
        background="#020409"
        baseColor="#dbe6f5"
        accentColor="#7d97bd"
        speed={30}
        scale={130}
        density={200}
        pinch={41}
        fringe={30}
        placement={{ x: 0, y: 0, tilt: 0, angle: -180 }}
        advanced={{
          dust: 88, haze: 60, lean: 100, push: 4, seed: 22, bloom: 40, grain: 12, lanes: 41,
          stars: 50, twist: 2, fibres: 175, waistY: 50, breathe: 6, defocus: 180, flicker: 30,
          exposure: 55, vignette: 0, cyanShare: 0, flowSpeed: 30, occupancy: 54,
          pushRadius: 20, streakWidth: 1, violetShare: 0, streakLength: 27, breathePeriod: 6000,
          coreColor: "#dbe6f5",
          midColor: "#7d97bd",
          hazeColor: "#2c3e5c",
          dustColor: "#dbe6f5",
          violetColor: "#7d97bd",
        } as any}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
