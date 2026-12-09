import type { Metadata } from "next";
import Image from "next/image";

import { ProgressChart } from "@/app/ui/progress-chart";

export const metadata: Metadata = {
  title: "City progress",
  description: "Track New York City's reported public bathroom inventories and the 2,120 bathroom target for 2035.",
};

const strategyUrl = "https://www.nyc.gov/assets/operations/downloads/pdf/LL58_A%20Right%20to%20Go%E2%80%94New%20York%20City%27s%20Public%20Bathroom%20Strategy.pdf";
const lawUrl = "https://intro.nyc/local-laws/2025-58";
const iboUrl = "https://www.ibo.nyc.gov/assets/ibo/downloads/pdf/infrastructure/2026/2026-january-public-restroom-access-in-nyc.pdf";
const councilUrl = "https://council.nyc.gov/data/public-restroom-analysis/";

export default function CityProgressPage() {
  return (
    <main id="main-content" className="site-main progress-page">
      <header className="progress-header">
        <div>
          <p className="kicker">The public record</p>
          <h1>Following the city&apos;s promise</h1>
          <p className="dek">Local Law 58 set a goal of at least 2,120 public bathrooms citywide by 2035. Here is what public agencies have counted so far.</p>
        </div>
        <aside className="progress-goal" aria-label="2035 legal target">
          <p className="progress-goal-label">2035 target</p>
          <p className="progress-goal-number">2,120</p>
          <p>public bathrooms citywide, including publicly and privately owned facilities</p>
        </aside>
      </header>

      <section className="progress-section" aria-labelledby="progress-chart-heading">
        <div className="progress-section-heading">
          <div><p className="kicker">Published inventories</p><h2 id="progress-chart-heading">The count and the goal</h2></div>
          <div className="progress-legend" aria-label="Chart legend">
            <span><i className="legend-line legend-history" />Comparable 2025 totals</span>
            <span><i className="legend-dot" />Different-scope 2026 count</span>
            <span><i className="legend-line legend-target" />2035 target</span>
          </div>
        </div>
        <ProgressChart />
      </section>

      <section className="progress-table-section" aria-labelledby="progress-table-heading">
        <div><p className="kicker">What the figures mean</p><h2 id="progress-table-heading">Reported numbers</h2><p>The 2026 strategy counts a publicly owned network. The 2025 citywide inventories include other public restrooms, so they are not connected to the 2026 point. “Operational” can include seasonal facilities during their operating season.</p></div>
        <details className="progress-table-disclosure">
          <summary>View the source data</summary>
          <div className="progress-table-wrap"><table className="progress-table">
            <caption>Published public bathroom inventories and legal target</caption>
            <thead><tr><th scope="col">Milestone</th><th scope="col">Total</th><th scope="col">Operational</th><th scope="col">Scope and source</th></tr></thead>
            <tbody>
              <tr><th scope="row">May 2025</th><td>—</td><td>—</td><td><a href={lawUrl}>Law enacted</a>; no count available for that date</td></tr>
              <tr><th scope="row">June 2025</th><td>1,066</td><td>975</td><td><a href={iboUrl}>IBO analysis of NYC Open Data</a>; citywide public restrooms</td></tr>
              <tr><th scope="row">Nov 2025</th><td>1,064</td><td>973</td><td><a href={councilUrl}>City Council analysis</a>; citywide public restrooms</td></tr>
              <tr><th scope="row">Oct 2026</th><td>1,100</td><td>998</td><td><a href={strategyUrl}>City strategy</a>; publicly owned network</td></tr>
              <tr><th scope="row">2035 goal</th><td>2,120</td><td>—</td><td><a href={lawUrl}>Legal target</a>; all public bathrooms, including privately owned</td></tr>
            </tbody>
          </table></div>
        </details>
      </section>

      <section className="progress-pipeline" aria-labelledby="pipeline-heading">
        <div><p className="kicker">Projects underway</p><h2 id="pipeline-heading">What the funded pipeline adds</h2><p>The city projects <strong>46 net new bathrooms by 2030</strong>: 41 new Parks bathrooms and five automatic public toilets. That would bring its publicly accessible count to about <strong>1,146, or approximately 1,150</strong>. These are projected additions, not completed bathrooms or a forecast that the 2035 goal will be met.</p><p><a className="text-link" href={strategyUrl}>Read the city strategy and project table</a></p></div>
        <Image className="pipeline-pigeon" src="/pigeon-hero-circle-free.png" alt="The Loo York Times pigeon reading on a toilet" width={180} height={180} />
      </section>
    </main>
  );
}
