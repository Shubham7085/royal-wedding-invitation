"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Music2, Sparkles } from "lucide-react";

export default function Opening({ onOpen }: { onOpen: () => void }) {
  const [opened, setOpened] = useState(false);
  const [pulling, setPulling] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const charm = useRef<HTMLButtonElement>(null);
  const startY = useRef<number | null>(null);

  useEffect(() => {
    if (!charm.current) return;
    gsap.to(charm.current, { rotation: 5, duration: 1.8, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "50% 0%" });
    return () => { gsap.killTweensOf(charm.current); };
  }, []);

  const reveal = () => {
    if (opened) return;
    setOpened(true);
    setPulling(false);
    const tl = gsap.timeline({ onComplete: onOpen });
    tl.to(".ribbon-left", { x: -180, rotation: -18, opacity: 0, duration: .65, ease: "power3.in" }, 0)
      .to(".ribbon-right", { x: 180, rotation: 18, opacity: 0, duration: .65, ease: "power3.in" }, 0)
      .to(".cover-panel", { scaleY: 0, transformOrigin: "top", duration: .9, ease: "power4.inOut" }, .35)
      .to(".opening-content", { opacity: 0, scale: 1.08, duration: .45 }, 0);
  };

  const pointerDown = (e: React.PointerEvent<HTMLButtonElement>) => { startY.current = e.clientY; setPulling(true); };
  const pointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startY.current !== null && e.clientY - startY.current > 22) reveal();
    startY.current = null;
    setPulling(false);
  };

  return (
    <div ref={wrap} className="opening-screen">
      <div className="cover-panel" />
      <div className="opening-ornament ornament-one">❀</div><div className="opening-ornament ornament-two">❀</div>
      <div className="peacock peacock-left">孔</div><div className="peacock peacock-right">孔</div>
      <div className="opening-content">
        <div className="mini-label"><Sparkles size={13}/> A ROYAL INVITATION <Sparkles size={13}/></div>
        <div className="cover-monogram">S <span>&</span> N</div>
        <p className="cover-kicker">THE WEDDING CELEBRATION OF</p>
        <h1>Shubham <i>&</i> Nitu</h1>
        <p className="cover-date">14 · FEBRUARY · 2027</p>
        <div className="ribbon ribbon-left" /><div className="ribbon ribbon-right" />
        <button ref={charm} className={`jhumka ${pulling ? "is-pulling" : ""}`} onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={() => setPulling(false)} onClick={reveal} aria-label="Open wedding invitation">
          <span className="jhumka-chain">◇<br/>◇<br/>◇</span><span className="jhumka-top">✧</span><span className="jhumka-dome">✿</span><span className="jhumka-bells">· · · · ·</span>
        </button>
        <p className="pull-hint">PULL THE JHUMKA TO BEGIN</p>
        <p className="cover-small">With love, we invite you to celebrate forever.</p>
      </div>
      <button className="skip-intro" onClick={reveal}>Skip intro ↗</button>
      <div className="opening-bottom"><span>EST. IN LOVE</span><span>✦</span><span>MADE WITH LOVE</span></div>
    </div>
  );
}
