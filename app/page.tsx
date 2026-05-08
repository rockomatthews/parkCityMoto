import Image from "next/image";
import pcMotoLogo from "../docs/pcMoto.png";

const capex = [
  { label: "Motocross track/site/civil", value: 950, color: "var(--moto-orange)" },
  { label: "Structures/utilities", value: 430, color: "var(--sand)" },
  { label: "Fleet/PPE/shop", value: 235, color: "var(--pine)" },
  { label: "Permitting/design", value: 210, color: "var(--sky)" },
  { label: "Launch systems", value: 155, color: "var(--clay)" },
  { label: "Working capital", value: 350, color: "var(--stone)" }
];

const revenueMix = [
  { label: "Lessons + rentals", value: 598 },
  { label: "Rental practice", value: 170 },
  { label: "Track passes", value: 176 },
  { label: "Memberships", value: 188 },
  { label: "Private coaching", value: 126 },
  { label: "Camps", value: 171 },
  { label: "Groups", value: 179 },
  { label: "Ancillary", value: 80 }
];

const scenarios = [
  {
    name: "Lean Launch",
    capex: "$1.76M",
    use: "Lease or option a smaller parcel, prove training demand, keep track scope tight.",
    risk: "Works only if entitlement and infrastructure are favorable."
  },
  {
    name: "Standard Launch",
    capex: "$3.32M",
    use: "Recommended: real academy, rental fleet, motocross track with jumps, maintenance equipment, working capital.",
    risk: "Still tight, but gives the business enough oxygen to operate professionally."
  },
  {
    name: "Flagship",
    capex: "$7.51M+",
    use: "Land purchase, larger track system, stronger buffers, event and expansion upside.",
    risk: "Only sensible with a land sponsor or real estate thesis."
  }
];

const fleet = [
  ["Youth 110cc", "4", "$11.2K"],
  ["Beginner 125cc", "6", "$21.6K"],
  ["Big wheel 125cc", "4", "$16.0K"],
  ["Adult trail 230cc", "6", "$34.8K"],
  ["Coach/backup", "2", "$13.0K"]
];

const risks = [
  ["Zoning/conditional use", "Very high", "High", "Pre-screen parcels and position as managed motocross training."],
  ["Noise and dust", "Very high", "High", "Buffers, operating-hour limits, watering, track orientation."],
  ["Insurance", "High", "Medium-high", "Training-first model, waivers, documented safety controls."],
  ["Under-utilization", "High", "Medium", "Pre-sales, hotel partners, camps, groups, memberships."],
  ["Bike downtime", "Medium", "High", "Simple fleet, mechanic, spare bikes, parts reserve."]
];

const imageNeeds = [
  "Beginner rider on groomed dirt with Wasatch-style mountain backdrop",
  "Instructor coaching a first-time rider before engine start",
  "Clean lineup of Honda CRF / Yamaha TT-R / Kawasaki KLX style trail bikes",
  "Youth or family training moment with full safety gear",
  "Aerial or elevated view of a groomed motocross track with jumps",
  "Park City summer/fall mountain landscape"
];

function money(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

function StatCard({
  value,
  label,
  note
}: {
  value: string;
  label: string;
  note: string;
}) {
  return (
    <div className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
      <p>{note}</p>
    </div>
  );
}

function SectionHeading({
  kicker,
  title,
  children
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <span>{kicker}</span>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function StackChart() {
  const total = capex.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <span>Standard launch capex</span>
          <strong>{money(total * 1000)}</strong>
        </div>
        <p>Excludes land purchase. Includes working capital.</p>
      </div>
      <div className="stack-bar" aria-label="Standard launch capital stack">
        {capex.map((item) => (
          <div
            key={item.label}
            style={{
              width: `${(item.value / total) * 100}%`,
              background: item.color
            }}
            title={`${item.label}: $${item.value}K`}
          />
        ))}
      </div>
      <div className="legend-grid">
        {capex.map((item) => (
          <div key={item.label} className="legend-item">
            <span style={{ background: item.color }} />
            <p>{item.label}</p>
            <strong>${item.value}K</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function RevenueBars() {
  const max = Math.max(...revenueMix.map((item) => item.value));

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <span>Base annual revenue</span>
          <strong>$1.69M</strong>
        </div>
        <p>Training and rentals drive the flywheel.</p>
      </div>
      <div className="bar-list">
        {revenueMix.map((item) => (
          <div key={item.label} className="bar-row">
            <div className="bar-meta">
              <span>{item.label}</span>
              <strong>${item.value}K</strong>
            </div>
            <div className="bar-track">
              <div style={{ width: `${(item.value / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrackDiagram() {
  return (
    <div className="track-card" aria-label="Facility concept diagram">
      <div className="track-outline">
        <div className="track-loop loop-one">Motocross track with jumps</div>
        <div className="track-loop loop-two">Skills yard</div>
        <div className="track-loop loop-three">Youth loop</div>
        <div className="range-block">150 x 200 ft beginner range</div>
        <div className="pit-block">Check-in, PPE, shop, staging</div>
      </div>
      <p>
        The facility is designed as a progression system: check in, gear up,
        learn controls, prove competency, then move to skills and full
        motocross track zones with jumps.
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-bg" />
        <nav className="nav">
          <div className="nav-brand">
            <Image src={pcMotoLogo} alt="Park City Moto logo" priority />
            <strong>Park City Moto</strong>
          </div>
          <div className="nav-links">
            <a href="#financials">Investor model</a>
            <a href="/business-plan">Business plan</a>
          </div>
        </nav>
        <div className="hero-logo">
          <Image
            src={pcMotoLogo}
            alt="Park City Moto logo"
            priority
            sizes="(max-width: 980px) 70vw, 42vw"
          />
        </div>
        <div className="hero-content">
          <div className="eyebrow">Business plan + investor preview</div>
          <h1>Park City needs a safer way into dirt biking.</h1>
          <p>
            A real motocross track facility with jumps, rentals, beginner
            coaching, controlled track time, youth camps, memberships, and
            premium group experiences built for the Park City market.
          </p>
          <div className="hero-actions">
            <a href="#model" className="primary-button">
              See the model
            </a>
            <a href="/business-plan" className="secondary-button">
              Read the plan
            </a>
          </div>
        </div>
        <div className="hero-panel">
          <span>Base case revenue</span>
          <strong>$1.69M</strong>
          <p>Year 1 stabilized run-rate with tight break-even discipline.</p>
        </div>
      </section>

      <section className="stats-wrap">
        <StatCard value="$3.32M" label="Standard launch" note="Leased or optioned site, not land purchase." />
        <StatCard value="22" label="Opening bikes" note="Training fleet feeding real motocross tracks." />
        <StatCard value="204" label="Open days" note="Spring, summer, fall, and shoulder-season programming." />
        <StatCard value="$1.61M" label="Break-even revenue" note="Jumps and grooming raise fixed costs." />
      </section>

      <section className="section two-column" id="model">
        <SectionHeading kicker="The wedge" title="Real motocross, managed like a school.">
          The investable concept is a controlled academy: rent the right bike,
          fit the gear, learn in a safe range, then progress into managed track
          time on real motocross tracks with berms, rhythm sections, tabletops,
          and jumps. Existing tracks serve riders who already ride. This creates
          new riders.
        </SectionHeading>
        <div className="proof-card">
          <h3>Market gap</h3>
          <p>
            Park City has ADV motorcycle training and bicycle dirt jumps.
            Nearby motocross tracks exist for existing riders. The missing
            product is turnkey dirt bike instruction, rentals, and motocross
            track access for first-timers, families, and premium groups.
          </p>
          <ul>
            <li>Turnkey: bike, gear, coaching, track, waiver, booking.</li>
            <li>Park City premium: family, group, hotel, and local membership.</li>
            <li>Lower-risk design: progression zones before main track time.</li>
          </ul>
        </div>
      </section>

      <section className="section" id="track">
        <SectionHeading kicker="Facility concept" title="A progression system in dirt.">
          The site is organized around controlled rider progression, not maximum
          chaos. The beginner range, youth loop, skills yard, and full motocross
          track can operate as separate zones or scheduled cohorts.
        </SectionHeading>
        <TrackDiagram />
      </section>

      <section className="section split-visual">
        <div>
          <SectionHeading kicker="Fleet" title="Simple bikes. Better margins. Safer learning.">
            The opening fleet should use reliable training and trail bikes:
            Honda CRF110F/125F class bikes, Yamaha TT-R or Kawasaki KLX adult
            trail bikes, and backup/coach bikes. The bikes stay approachable,
            but the destination is a proper motocross track with jumps.
          </SectionHeading>
          <div className="fleet-table">
            {fleet.map(([tier, units, budget]) => (
              <div key={tier}>
                <span>{tier}</span>
                <strong>{units} units</strong>
                <em>{budget}</em>
              </div>
            ))}
          </div>
        </div>
        <div className="image-placeholder">
          <span>Image needed</span>
          <h3>Clean rental fleet lineup</h3>
          <p>
            Honda CRF / Yamaha TT-R / Kawasaki KLX style bikes, staged with
            helmets and mountain outdoor context.
          </p>
        </div>
      </section>

      <section className="section chart-grid" id="financials">
        <SectionHeading kicker="Investor economics" title="The money works only if the model stays disciplined.">
          This is a high fixed-cost business. The plan is intentionally tight:
          premium instruction, recurring memberships, camps, and group events
          must absorb land, insurance, payroll, and maintenance.
        </SectionHeading>
        <StackChart />
        <RevenueBars />
      </section>

      <section className="section scenario-grid">
        {scenarios.map((scenario) => (
          <article key={scenario.name} className="scenario-card">
            <span>{scenario.name}</span>
            <strong>{scenario.capex}</strong>
            <p>{scenario.use}</p>
            <em>{scenario.risk}</em>
          </article>
        ))}
      </section>

      <section className="section two-column">
        <div className="metric-card">
          <span>Break-even logic</span>
          <strong>$1.611M</strong>
          <p>
            Annual revenue needed at an 88.5% contribution margin to cover
            $1.426M in fixed operating expenses.
          </p>
          <div className="breakeven-bar">
            <span style={{ width: "70%" }}>Conservative</span>
            <span style={{ width: "93%" }}>Break-even</span>
            <span style={{ width: "100%" }}>Base</span>
          </div>
        </div>
        <div className="metric-card dark">
          <span>Year 3 target</span>
          <strong>$362K EBITDA</strong>
          <p>
            Base Year 3 reaches 15.8% EBITDA margin if memberships, camps, and
            groups mature while jump grooming and fixed cost growth stay controlled.
          </p>
        </div>
      </section>

      <section className="section">
        <SectionHeading kicker="Risk" title="The hard part is not demand. It is permission.">
          Land, zoning, neighbor opposition, insurance, dust, water, and safety
          are the underwriting risks. The business plan treats them as core
          workstreams, not footnotes.
        </SectionHeading>
        <div className="risk-table">
          {risks.map(([risk, severity, probability, mitigation]) => (
            <div key={risk}>
              <strong>{risk}</strong>
              <span>{severity}</span>
              <span>{probability}</span>
              <p>{mitigation}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section image-section">
        <SectionHeading kicker="Images to gather" title="The site is ready for real source images.">
          Until images are gathered, the site uses diagrams, gradients, and data
          displays. These are the highest-value visuals to collect first.
        </SectionHeading>
        <div className="shot-grid">
          {imageNeeds.map((need) => (
            <div key={need}>
              <span />
              <p>{need}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <span>Next step</span>
        <h2>Secure land viability before spending like a track exists.</h2>
        <p>
          The strongest investor path is a land-use fatal-flaw screen, insurance
          indications, dealer fleet quotes, and a pre-sales waitlist. The online
          preview proves the plan before the first machine moves dirt.
        </p>
        <a href="/business-plan">Open investor packet</a>
      </section>
    </main>
  );
}
