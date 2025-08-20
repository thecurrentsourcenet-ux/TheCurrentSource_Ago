import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export default function AdUnit() {
  const inited = useRef(false);

  useEffect(() => {
    if (inited.current) return; // guard against React Strict Mode double-run
    inited.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ignore errors from ad blockers
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block", minHeight: 250 }}
      data-ad-client="ca-pub-4468932841277540"
      data-ad-slot="2559472230"
      data-ad-format="auto"
      data-full-width-responsive="true"
      // data-adtest="on" // keep ON until approved
    />
  );
}
