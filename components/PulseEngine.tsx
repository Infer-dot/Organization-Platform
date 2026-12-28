"use client";
import { useEffect, useState } from "react";
const phases = [
  { gate: "VERIFY 0/2", color: "#00bcda", incident: "0 open", hook: "Standby", note: "All endpoints healthy" },
  { gate: "SUSPECTED 1/2", color: "#fbbf24", incident: "Suspected", hook: "Standby", note: "One failure, alerts held" },
  { gate: "CONFIRMED 2/2", color: "#f87171", incident: "1 confirmed", hook: "Sent", note: "Outage confirmed, webhook sent" },
];
const inputs = [["HTTP", 50], ["API", 130], ["PING", 210]] as const;
const plate = "M200 82 264 120 200 158 136 120Z";
function Node({ x, y, title, value, color }: { x: number; y: number; title: string; value: string; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-42" y="-19" width="84" height="44" rx="9" fill="#021722" />
      <rect x="-42" y="-23" width="84" height="44" rx="9" fill="#0a3447" stroke={color} strokeOpacity=".55" />
      <text x="-32" y="-6" fill="#9fc4d1" fontSize="9" fontWeight="700">{title}</text>
      <text x="-32" y="11" fill={color} fontSize="11" fontWeight="700">{value}</text>
    </g>
  );
}
export default function PulseEngine() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!document.documentElement.hasAttribute("data-paused")) setStep((s) => (s + 1) % 3);
    }, 2800);
    return () => clearInterval(id);
  }, []);
  const p = phases[step];
  const wires = [
    ...inputs.map(([, y]) => `M92 ${y}H112L150 120`),
    ...[50, 130, 210].map((y) => `M250 120L288 ${y}H308`),
  ];
  return (
    <svg viewBox="0 0 400 260" className="w-full" role="img" aria-label={`PulseWave engine: ${p.note}`}>
      {wires.map((d, i) => (
        <g key={d} fill="none" strokeWidth="2" strokeLinecap="round">
          <path d={d} stroke="#154458" />
          <path d={d} stroke={p.color} pathLength={1} className="packet" style={{ animationDelay: `${(i % 3) * 0.35 + (i > 2 ? 0.9 : 0)}s` }} />
        </g>
      ))}
      <path d={plate} transform="translate(0 20)" fill="#021722" stroke={p.color} strokeOpacity=".4" />
      <path d={plate} transform="translate(0 10)" fill="#062b3c" stroke={p.color} strokeOpacity=".6" />
      <path d={plate} fill="#0b4358" stroke={p.color} strokeWidth="2" />
      <path d="M154 120H178L188 98 200 140 210 108 218 120H246" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" pathLength={1} className="draw" />
      {inputs.map(([name, y], i) => (
        <Node key={name} x={50} y={y} title={name} value={step > 0 && i === 1 ? "Error" : "200 OK"} color={step > 0 && i === 1 ? p.color : "#00bcda"} />
      ))}
      <Node x={350} y={50} title="LATENCY" value="34 ms" color="#00bcda" />
      <Node x={350} y={130} title="INCIDENTS" value={p.incident} color={p.color} />
      <Node x={350} y={210} title="WEBHOOKS" value={p.hook} color={step === 2 ? p.color : "#9fc4d1"} />
      <text x="200" y="208" textAnchor="middle" fill={p.color} fontSize="11" fontWeight="700">{p.gate}</text>
      <text x="200" y="244" textAnchor="middle" fill="#d5e8ee" fontSize="11">{p.note}</text>
    </svg>
  );
}
