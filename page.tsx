export default function HomePage() {
  const services = [
    {
      title: "Safety Assessment",
      description:
        "Comprehensive assessment of roadway, intersection, pedestrian, bicyclist, truck, and operational safety conditions to identify risks, contributing factors, and priority improvement needs.",
      bullets: [
        "Crash data analysis",
        "Contributing factor identification",
        "Systemic safety screening",
      ],
    },
    {
      title: "Treatment Evaluation",
      description:
        "Evidence-based evaluation of existing and proposed safety treatments to understand effectiveness, implementation needs, and expected safety benefits.",
      bullets: [
        "Countermeasure effectiveness review",
        "Before-and-after evaluation",
        "Performance and benefit assessment",
      ],
    },
    {
      title: "Transportation Safety Consulting",
      description:
        "Technical consulting for agencies, engineering teams, and organizations seeking practical, research-informed solutions for roadway safety improvement and project decision support.",
      bullets: [
        "Technical guidance",
        "Decision-support recommendations",
        "Report development and presentations",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Understand the Safety Challenge",
      text: "We begin by identifying the project context, key safety issues, available data, and desired outcomes for the client.",
    },
    {
      step: "02",
      title: "Analyze Conditions and Risk",
      text: "We assess crash data, roadway, operational, and environmental conditions to identify patterns, contributing factors, and priority risks.",
    },
    {
      step: "03",
      title: "Evaluate Treatments",
      text: "We compare potential treatments and assess likely effectiveness, feasibility, implementation needs, and expected safety benefits.",
    },
    {
      step: "04",
      title: "Deliver Actionable Guidance",
      text: "We provide clear findings and practical recommendations that support planning, design, funding, and safety investment decisions.",
    },
  ];

  const focusAreas = [
    "Roadway and intersection safety",
    "Crash pattern and contributing factor analysis",
    "Safety countermeasure evaluation",
    "Systemic and proactive safety approaches",
    "Pedestrian and bicyclist safety",
    "Large truck and vulnerable road user safety",
  ];

  const projects = [
    {
      title: "SDMO Crash Identification & Analysis",
      description:
        "Developed a structured methodology using national crash datasets to identify potential non-compliance with Slow Down Move Over laws and analyze contributing factors.",
    },
    {
      title: "Senior Driver Intersection Safety Study",
      description:
        "Conducted statewide analysis of crashes involving drivers aged 80–99 to identify patterns, collision types, and roadway and environmental risk factors at intersections.",
    },
    {
      title: "CMV Blind Spot & VR Training Development",
      description:
        "Led development of VR-based educational tools to improve commercial motor vehicle driver awareness of blind spots and interactions with pedestrians and bicyclists.",
    },
    {
      title: "Pedestrian Safety Education Programs",
      description:
        "Developed age-appropriate safety materials including VR, videos, and outreach tools to improve pedestrian safety among children and older adults.",
    },
    {
      title: "Daylight Saving & Crash Risk Analysis",
      description:
        "Analyzed temporal crash patterns before and after daylight saving time changes to assess impacts on drowsy driving and safety outcomes.",
    },
    {
      title: "Safety Countermeasure Evaluation Studies",
      description:
        "Evaluated effectiveness of safety treatments using crash data and performance measures to support evidence-based decision-making.",
    },
  ];

  return (
    <main className="site">
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">
              Transportation Safety • Safety Assessment • Treatment Evaluation
            </div>
            <img
              src="/logo.png"
              alt="KO & LEE CONSULTING ENGINEERING, LLC logo"
              className="hero-logo"
            />
            <h1>KO &amp; LEE CONSULTING ENGINEERING, LLC</h1>
            <p className="lead">
              Helping clients make better safety decisions through expert safety
              assessment, treatment evaluation, and data-driven transportation
              safety consulting.
            </p>
            <p className="muted">
              We support public agencies, engineering teams, local governments,
              and organizations that need practical, evidence-based insight to
              understand safety issues, evaluate countermeasures, and move
              projects forward with confidence.
            </p>
            <div className="button-row">
              <a href="#services" className="button button-primary">Explore Services</a>
              <a href="#contact" className="button button-secondary">Contact Us</a>
            </div>
          </div>

          <div className="panel">
            <div className="panel-logo-wrap">
              <img
                src="/logo.png"
                alt="KO & LEE CONSULTING ENGINEERING, LLC logo emblem"
                className="panel-logo"
              />
            </div>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-label">Core Service</div>
                <div className="stat-value">Safety Assessment</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Core Service</div>
                <div className="stat-value">Treatment Evaluation</div>
              </div>
              <div className="stat-card stat-card-wide">
                <div className="stat-label">What We Deliver</div>
                <div className="stat-value">Clear analysis, practical recommendations, and decision-ready safety insight</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container two-col">
          <div>
            <p className="section-label">About the Company</p>
            <h2>Specialized expertise for transportation safety improvement</h2>
          </div>
          <div className="text-stack">
            <p>
              KO &amp; LEE CONSULTING ENGINEERING, LLC provides specialized support
              in transportation safety assessment, treatment evaluation, and
              technical consulting. Our work is centered on understanding safety
              problems, reviewing conditions and data, and identifying practical
              strategies that improve outcomes.
            </p>
            <p>
              Our work reflects deep experience in crash analysis, safety
              countermeasure evaluation, systemic safety approaches, and
              transportation safety research. We help clients translate technical
              findings into clear, actionable recommendations.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="section section-alt">
        <div className="container">
          <div className="section-intro">
            <p className="section-label">Services</p>
            <h2>What we do</h2>
            <p>
              Our services are designed for clients seeking focused technical
              expertise in safety analysis, treatment evaluation, systemic safety
              planning, and improvement strategy.
            </p>
          </div>

          <div className="card-grid three-col">
            {services.map((service) => (
              <div key={service.title} className="card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="bullet-list">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="section-label">Focus Areas</p>
            <h2>How we create value</h2>
            <p className="section-copy">
              Our work helps clients understand safety issues more clearly and
              make stronger decisions about safety investments, countermeasures,
              and project direction.
            </p>
          </div>
          <div className="mini-grid">
            {focusAreas.map((area) => (
              <div key={area} className="mini-card">{area}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-intro">
            <p className="section-label">Our Approach</p>
            <h2>A clear process from diagnosis to recommendation</h2>
          </div>
          <div className="card-grid four-col">
            {process.map((item) => (
              <div key={item.step} className="card">
                <div className="step">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section section-alt">
        <div className="container">
          <div className="section-intro">
            <p className="section-label">Recent Projects</p>
            <h2>Representative work</h2>
            <p>
              Selected projects demonstrating expertise in transportation safety
              assessment, crash analysis, and treatment evaluation.
            </p>
          </div>
          <div className="card-grid three-col">
            {projects.map((project) => (
              <div key={project.title} className="card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact-wrap">
          <div>
            <p className="section-label">Get in Touch</p>
            <h2>Let’s discuss your safety project</h2>
            <p className="section-copy">
              KO &amp; LEE CONSULTING ENGINEERING, LLC is available to support
              transportation safety-related projects involving safety assessment,
              treatment evaluation, crash analysis, and improvement planning.
            </p>
          </div>
          <div className="contact-card">
            <div>
              <div className="contact-label">Company</div>
              <div className="contact-value">KO &amp; LEE CONSULTING ENGINEERING, LLC</div>
            </div>
            <div>
              <div className="contact-label">Primary Services</div>
              <div className="contact-value">Safety Assessment • Treatment Evaluation</div>
            </div>
            <div>
              <div className="contact-label">Email</div>
              <div className="contact-value">myungko114@gmail.com</div>
            </div>
            <div>
              <div className="contact-label">Contact</div>
              <div className="contact-value">Email available for project inquiries</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        © 2026 KO &amp; LEE CONSULTING ENGINEERING, LLC. All rights reserved.
      </footer>
    </main>
  );
}
