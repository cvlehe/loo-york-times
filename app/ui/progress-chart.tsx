"use client";

import Image from "next/image";
import { useState } from "react";

type Milestone = {
  id: string;
  label: string;
  heading: string;
  x: number;
  total?: number;
  operational?: number;
  scope: string;
  sourceLabel: string;
  sourceUrl: string;
  kind: "law" | "citywide" | "publicly-owned" | "target";
};

const lawUrl = "https://intro.nyc/local-laws/2025-58";
const iboUrl = "https://www.ibo.nyc.gov/assets/ibo/downloads/pdf/infrastructure/2026/2026-january-public-restroom-access-in-nyc.pdf";
const councilUrl = "https://council.nyc.gov/data/public-restroom-analysis/";
const strategyUrl = "https://www.nyc.gov/assets/operations/downloads/pdf/LL58_A%20Right%20to%20Go%E2%80%94New%20York%20City%27s%20Public%20Bathroom%20Strategy.pdf";
const chartBottom = 345;
const countY = (count: number) => chartBottom - count / 2200 * 300;

const milestones: Milestone[] = [
  { id: "law", label: "May 2025", heading: "The law is enacted", x: 110, kind: "law", scope: "Local Law 58 set a 2035 goal. No count is plotted for the enactment date.", sourceLabel: "Local Law 58 of 2025", sourceUrl: lawUrl },
  { id: "jun-2025", label: "Jun 2025", heading: "June 2025 inventory", x: 255, total: 1066, operational: 975, kind: "citywide", scope: "Citywide public restrooms in NYC Open Data, including restrooms that were not operational.", sourceLabel: "NYC Independent Budget Office, January 2026", sourceUrl: iboUrl },
  { id: "nov-2025", label: "Nov 2025", heading: "November 2025 inventory", x: 395, total: 1064, operational: 973, kind: "citywide", scope: "Citywide public restrooms reported by the City Council.", sourceLabel: "NYC Council public restroom analysis", sourceUrl: councilUrl },
  { id: "oct-2026", label: "Oct 2026", heading: "October 2026 inventory", x: 535, total: 1100, operational: 998, kind: "publicly-owned", scope: "The city's publicly owned bathroom network. Its scope differs from the 2025 citywide inventories, so it is not connected to their line.", sourceLabel: "A Right to Go, October 2026", sourceUrl: strategyUrl },
  { id: "goal", label: "2035 goal", heading: "The 2035 target", x: 700, total: 2120, kind: "target", scope: "Legal target for all public bathrooms, including publicly and privately owned facilities. This is a goal, not a reported count.", sourceLabel: "Local Law 58 of 2025", sourceUrl: lawUrl },
];

function markerY(milestone: Milestone) {
  return milestone.kind === "law" ? chartBottom : countY(milestone.total ?? 0);
}

export function ProgressChart() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = milestones.find((milestone) => milestone.id === activeId);

  return (
    <figure className="progress-figure" onKeyDown={(event) => { if (event.key === "Escape") setActiveId(null); }}>
      <div className="progress-chart-scroll" tabIndex={0} aria-label="Scrollable city progress chart">
        <div className="progress-chart-stage">
          <svg className="progress-chart" viewBox="0 0 800 430" aria-hidden="true">
            {[0, 500, 1000, 1500, 2000].map((tick) => <g key={tick}>
              <line className="chart-grid-line" x1="76" x2="750" y1={countY(tick)} y2={countY(tick)} />
              <text className="chart-axis-label" x="64" y={countY(tick) + 4} textAnchor="end">{tick.toLocaleString()}</text>
            </g>)}
            <line className="chart-axis" x1="76" x2="76" y1="35" y2={chartBottom} />
            <line className="chart-axis" x1="76" x2="750" y1={chartBottom} y2={chartBottom} />
            <path className="chart-history-line" d={`M 255 ${countY(1066)} L 395 ${countY(1064)}`} />
            <line className="chart-target-line" x1="700" x2="700" y1={countY(2120)} y2={chartBottom} />
            <text className="chart-y-title" transform="rotate(-90 18 190)" x="18" y="190" textAnchor="middle">Bathrooms</text>
            {milestones.map((milestone) => <text className="chart-year" key={milestone.id} x={milestone.x} y="388" textAnchor="middle">{milestone.label}</text>)}
          </svg>
          {milestones.map((milestone) => {
            const selected = milestone.id === activeId;
            return <button
              aria-controls={selected ? "progress-point-details" : undefined}
              aria-expanded={selected}
              aria-label={`${milestone.label}: ${milestone.heading}${milestone.total ? `, ${milestone.total.toLocaleString()} bathrooms` : ""}. Show details`}
              className={`progress-point progress-point-${milestone.kind}${selected ? " progress-point-active" : ""}`}
              key={milestone.id}
              onClick={() => setActiveId(milestone.id)}
              onFocus={() => setActiveId(milestone.id)}
              onMouseEnter={() => setActiveId(milestone.id)}
              style={{ left: `${milestone.x / 800 * 100}%`, top: `${markerY(milestone) / 430 * 100}%` }}
              type="button"
            >
              {selected ? <Image alt="" height={88} src="/pigeon-wings-open.png" width={88} />
                : milestone.kind === "target" ? <Image alt="" height={82} src="/pigeon-hero-circle-free.png" width={82} />
                  : <span className="progress-point-dot" />}
            </button>;
          })}
          {active ? <div className="progress-point-details" id="progress-point-details" style={{
            left: `${active.x / 800 * 100}%`,
            top: `${markerY(active) / 430 * 100}%`,
            transform: active.kind === "law" ? "translate(0, -105%)" : active.kind === "target" ? "translate(-100%, 1.5rem)" : "translate(-50%, 1.5rem)",
          }}>
            <div>
              <p className="kicker">{active.label}</p>
              <h3>{active.heading}</h3>
              {active.total ? <p className="progress-point-total"><strong>{active.total.toLocaleString()}</strong> {active.kind === "target" ? "bathrooms targeted" : "bathrooms inventoried"}</p> : null}
              {active.operational ? <p>{active.operational.toLocaleString()} classified as operational</p> : null}
              <p>{active.scope}</p>
              <p><a className="text-link" href={active.sourceUrl} rel="noreferrer" target="_blank">{active.sourceLabel} <span aria-hidden="true">↗</span></a></p>
            </div>
            <button className="progress-point-dismiss" onClick={() => setActiveId(null)} type="button">Close details</button>
          </div> : null}
        </div>
      </div>
      <figcaption>Select a milestone to see its count, operational breakdown, and source. Milestones are evenly spaced for readability; the horizontal distances do not represent elapsed time. Only the comparable 2025 citywide totals are connected.</figcaption>
    </figure>
  );
}
