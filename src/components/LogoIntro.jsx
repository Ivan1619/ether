import { useEffect, useRef, useState } from "react";
import { createLogoIntroAnimation } from "../animations/siteAnimations";
import { assetPath } from "../utils/assetPath";

export default function LogoIntro({ onComplete }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const vectorHost1Ref = useRef(null);
  const vectorHost1ClippedRef = useRef(null);
  const vectorHost2Ref = useRef(null);
  const vectorHost3Ref = useRef(null);
  const vectorHostFinalRef = useRef(null);
  const [svgs, setSvgs] = useState({
    part1: "",
    part1Clipped: "",
    part2: "",
    part3: "",
    final: "",
  });
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      fetch(assetPath("ether-logo-1.svg")).then((r) => r.ok ? r.text() : Promise.reject()),
      fetch(assetPath("ether-logo-clipped.svg")).then((r) => r.ok ? r.text() : Promise.reject()),
      fetch(assetPath("ether-logo-2.svg")).then((r) => r.ok ? r.text() : Promise.reject()),
      fetch(assetPath("ether-logo-3.svg")).then((r) => r.ok ? r.text() : Promise.reject()),
      fetch(assetPath("ether-logo.svg")).then((r) => r.ok ? r.text() : Promise.reject()),
    ])
      .then(([part1, part1Clipped, part2, part3, final]) => {
        if (mounted) {
          setSvgs({ part1, part1Clipped, part2, part3, final });
        }
      })
      .catch(() => {
        if (mounted) {
          setLoadFailed(true);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (loadFailed) {
      console.error("Missing logo SVG files. Ensure all ether-logo-*.svg files exist.");
      onComplete?.();
      return undefined;
    }

    if (!svgs.part1 || !svgs.part1Clipped || !svgs.part2 || !svgs.part3 || !svgs.final) {
      return undefined;
    }

    const cleanup = createLogoIntroAnimation({
      overlay: overlayRef.current,
      panel: panelRef.current,
      host1: vectorHost1Ref.current,
      host1Clipped: vectorHost1ClippedRef.current,
      host2: vectorHost2Ref.current,
      host3: vectorHost3Ref.current,
      hostFinal: vectorHostFinalRef.current,
      mergeTarget: document.querySelector(".brand-mark-target"),
      onComplete,
    });

    if (!cleanup) {
      onComplete?.();
      return undefined;
    }

    return cleanup;
  }, [svgs, loadFailed, onComplete]);

  return (
    <div
      className="logo-intro fixed inset-0 z-30 grid h-screen w-screen place-items-center"
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Ether"
    >
      <div className="logo-panel grid place-items-center" ref={panelRef}>
        {svgs.part1 && svgs.part1Clipped && svgs.part2 && svgs.part3 && svgs.final ? (
          <div className="logo-vector-container relative h-[60.8vw] w-[95vw] max-w-[95vw]">
            <div
              className="logo-vector-host logo-vector-layer absolute flex h-full w-full items-center justify-center"
              ref={vectorHost1Ref}
              dangerouslySetInnerHTML={{ __html: svgs.part1 }}
            />
            <div
              className="logo-vector-host logo-vector-layer absolute flex h-full w-full items-center justify-center"
              ref={vectorHost1ClippedRef}
              dangerouslySetInnerHTML={{ __html: svgs.part1Clipped }}
            />
            <div
              className="logo-vector-host logo-vector-layer absolute flex h-full w-full items-center justify-center"
              ref={vectorHost2Ref}
              dangerouslySetInnerHTML={{ __html: svgs.part2 }}
            />
            <div
              className="logo-vector-host logo-vector-layer absolute flex h-full w-full items-center justify-center"
              ref={vectorHost3Ref}
              dangerouslySetInnerHTML={{ __html: svgs.part3 }}
            />
            <div
              className="logo-vector-host logo-vector-layer absolute flex h-full w-full items-center justify-center"
              ref={vectorHostFinalRef}
              dangerouslySetInnerHTML={{ __html: svgs.final }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
