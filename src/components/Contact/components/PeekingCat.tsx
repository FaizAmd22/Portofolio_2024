import { useRef, useEffect, useState } from "react";
import {
  SVG_W,
  SVG_H,
  LEFT_EYE,
  RIGHT_EYE,
  HL_OFFSET,
} from "../constants";
import { calcPupil } from "../utils";

export const PeekingCat = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [leftPupil, setLeftPupil] = useState({ x: LEFT_EYE.x, y: LEFT_EYE.y });
  const [rightPupil, setRightPupil] = useState({
    x: RIGHT_EYE.x,
    y: RIGHT_EYE.y,
  });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const svg = svgRef.current;
      if (!svg) return;

      const rect = svg.getBoundingClientRect();
      const scaleX = SVG_W / rect.width;
      const scaleY = SVG_H / rect.height;
      const mx = (e.clientX - rect.left) * scaleX;
      const my = (e.clientY - rect.top) * scaleY;

      setLeftPupil(calcPupil(LEFT_EYE, mx, my));
      setRightPupil(calcPupil(RIGHT_EYE, mx, my));
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  const lHL = { x: leftPupil.x + HL_OFFSET.dx, y: leftPupil.y + HL_OFFSET.dy };
  const rHL = {
    x: rightPupil.x + HL_OFFSET.dx,
    y: rightPupil.y + HL_OFFSET.dy,
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", display: "block" }}
    >
      {/* Mata kiri */}
      <circle cx={LEFT_EYE.x} cy={LEFT_EYE.y} r="54" fill="#FFFFFF" />
      <circle
        cx={leftPupil.x}
        cy={leftPupil.y}
        r="32"
        fill="var(--black-primary)"
        style={{ transition: "cx 0.06s ease-out, cy 0.06s ease-out" }}
      />
      <circle cx={lHL.x} cy={lHL.y} r="10" fill="#FFFFFF" />

      {/* Mata kanan */}
      <circle cx={RIGHT_EYE.x} cy={RIGHT_EYE.y} r="54" fill="#FFFFFF" />
      <circle
        cx={rightPupil.x}
        cy={rightPupil.y}
        r="32"
        fill="var(--black-primary)"
        style={{ transition: "cx 0.06s ease-out, cy 0.06s ease-out" }}
      />
      <circle cx={rHL.x} cy={rHL.y} r="10" fill="#FFFFFF" />
    </svg>
  );
};

export default PeekingCat;
