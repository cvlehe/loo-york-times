import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "City progress",
  description: "Track New York City's public bathroom inventory and the 2,120 bathroom target for 2035.",
};

const strategyUrl = "https://www.nyc.gov/assets/operations/downloads/pdf/LL58_A%20Right%20to%20Go%E2%80%94New%20York%20City%27s%20Public%20Bathroom%20Strategy.pdf";
const lawUrl = "https://intro.nyc/local-laws/2025-58";
const chart = { left: 86, right: 734, top: 40, bottom: 340 };
const x = (year: number) => chart.left + (year - 2025) / 10 * (chart.right - chart.left);
const y = (count: number) => chart.bottom - count / 2200 * (chart.bottom - chart.top);

export default function CityProgressPage() {
  return (
    <main id="main-content" className="site-main progress-page">
      <header className="progress-header">
        <div>
          <p className="kicker">The public record</p>
          <h1>Following the city&apos;s promise</h1>
          <p className="dek">Local Law 58 set a goal of at least 2,120 public bathrooms citywide by 2035. Here is what the city has reported so far.</p>
        </div>
        <aside className="progress-goal" aria-label="2035 legal target">
          <p className="progress-goal-label">2035 target</p>
          <p className="progress-goal-number">2,120</p>
          <p>public bathrooms citywide, including publicly and privately owned facilities</p>
        </aside>
      </header>

      <section className="progress-section" aria-labelledby="progress-chart-heading">
        <div className="progress-section-heading">
          <div><p className="kicker">City-reported inventory</p><h2 id="progress-chart-heading">The count and the goal</h2></div>
          <div className="progress-legend" aria-label="Chart legend"><span><i className="legend-line legend-history" />Reported count</span><span><i className="legend-line legend-target" />2035 target</span></div>
        </div>
        <figure className="progress-figure">
          <div className="progress-chart-scroll" tabIndex={0} aria-label="Scrollable chart area">
            <svg className="progress-chart" role="img" viewBox="0 0 800 430" aria-labelledby="progress-chart-title progress-chart-description">
              <title id="progress-chart-title">City-reported public bathroom count and the 2035 target</title>
              <desc id="progress-chart-description">Local Law 58 was enacted in May 2025. In October 2026 the city counted 1,100 publicly owned bathrooms, including 998 operational bathrooms. The 2035 goal is 2,120 public bathrooms including privately owned facilities. The goal is not a forecast or an observed count.</desc>
              {[0, 500, 1000, 1500, 2000].map((tick) => <g key={tick}><line className="chart-grid-line" x1={chart.left} x2={chart.right} y1={y(tick)} y2={y(tick)} /><text className="chart-axis-label" x={chart.left - 14} y={y(tick) + 4} textAnchor="end">{tick.toLocaleString()}</text></g>)}
              <line className="chart-axis" x1={chart.left} x2={chart.left} y1={chart.top} y2={chart.bottom} />
              <line className="chart-axis" x1={chart.left} x2={chart.right} y1={chart.bottom} y2={chart.bottom} />
              <line className="chart-grid-line" x1={x(2025.35)} x2={x(2025.35)} y1={chart.top} y2={chart.bottom} />
              <text className="chart-year" x={x(2025.35)} y={chart.bottom + 25} textAnchor="middle">May 2025</text>
              <text className="chart-target-label" x={x(2025.35)} y={chart.top + 20} textAnchor="start">Law enacted</text>
              <circle className="chart-point" cx={x(2026.8)} cy={y(1100)} r="7" />
              <text className="chart-value" x={x(2026.8)} y={y(1100) - 20} textAnchor="middle">1,100 publicly owned</text>
              <text className="chart-year" x={x(2026.8)} y={chart.bottom + 25} textAnchor="middle">Oct 2026</text>
              <line className="chart-target-line" x1={x(2035)} x2={x(2035)} y1={y(2120)} y2={chart.bottom} />
              <circle className="chart-point chart-point-target" cx={x(2035)} cy={y(2120)} r="8" />
              <text className="chart-value chart-target-value" x={x(2035)} y={y(2120) - 20} textAnchor="end">2,120 target</text>
              <text className="chart-year" x={x(2035)} y={chart.bottom + 25} textAnchor="middle">2035</text>
              <text className="chart-y-title" transform="rotate(-90 18 190)" x="18" y="190" textAnchor="middle">Bathrooms</text>
            </svg>
          </div>
          <figcaption>The October 2026 count covers publicly owned bathrooms. The legal target covers all public bathrooms, including privately owned facilities. These are different scopes; no count is available here for the date the law was enacted. Sources: <a href={strategyUrl}>A Right to Go, October 2026</a> and <a href={lawUrl}>Local Law 58 of 2025</a>.</figcaption>
        </figure>
      </section>

      <section className="progress-table-section" aria-labelledby="progress-table-heading">
        <div><p className="kicker">What the figures mean</p><h2 id="progress-table-heading">Reported numbers</h2><p>Operational status does not mean a bathroom is open at every hour or in every season.</p></div>
        <div className="progress-table-wrap"><table className="progress-table"><caption>City-reported inventory and legal target</caption><thead><tr><th scope="col">Date</th><th scope="col">Bathrooms</th><th scope="col">Measure</th></tr></thead><tbody><tr><th scope="row">May 2025</th><td>—</td><td>Law enacted; no baseline count plotted</td></tr><tr><th scope="row">Oct 2026</th><td>1,100</td><td>Publicly owned inventory</td></tr><tr><th scope="row">Oct 2026</th><td>998</td><td>Operational within that inventory, including seasonal facilities during their operating season</td></tr><tr><th scope="row">2035</th><td>2,120</td><td>Legal target for all public bathrooms</td></tr></tbody></table></div>
      </section>

      <section className="progress-pipeline" aria-labelledby="pipeline-heading">
        <div><p className="kicker">Projects underway</p><h2 id="pipeline-heading">What the funded pipeline adds</h2><p>The city projects <strong>46 net new bathrooms by 2030</strong>: 41 new Parks bathrooms and five automatic public toilets. That would bring its publicly accessible count to about <strong>1,146, or approximately 1,150</strong>. These are projected additions, not completed bathrooms or a forecast that the 2035 goal will be met.</p><p><a className="text-link" href={strategyUrl}>Read the city strategy and project table</a></p></div>
        <Image className="pipeline-pigeon" src="/loo-york-times-logo-transparent.png" alt="The Loo York Times pigeon reading on a toilet" width={180} height={180} />
      </section>
    </main>
  );
}
