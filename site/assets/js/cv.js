// CV-only content for ovie.cc: appears in the CV (cv.pdf and when printing), not on the website.
// Kept out of index.html and blocked in robots.txt so search engines index only the website.
// Edit CV-only text here; website text lives in site/index.html. cv.pdf is rebuilt on every push.
(function () {
  var cv = {
    bio: `
      <p class="hero-bio print-only">
        I build resilient systems people depend on.
        Over ten years designing and scaling distributed systems across fintech and telecoms.
        Payment rails, mobile money and network infrastructure serving millions of customers.
        I lead teams, set technical direction and own products from architecture to production.
        I build AI-native, using agentic systems and LLM-powered workflows.
      </p>
      <p class="hero-bio print-only">
        Open to Senior or Staff Software / Product Engineer roles — remote or relocation.
        Focus: distributed systems, payments, identity and access management, and AI-native engineering.
      </p>
`,
    experience: `
    <section class="print-only">
      <h2 class="section-label work-section-label">Before</h2>
      <div class="timeline">

      <div class="work-entry print-only">
        <div class="work-meta">
          <span class="work-company">Moniepoint</span>
          <span class="work-period">Oct 2024 – Dec 2026</span>
        </div>
        <div class="sub-role">
          <div class="work-meta">
            <span class="sub-role-title">Senior Software Engineer · Nigeria · Remote</span>
            <span class="work-period">Apr 2026 – Dec 2026</span>
          </div>
          <p class="work-desc">
            As product engineer and technical lead, I built authorisation platforms serving millions of customers across three countries. These platforms processed thousands of requests per second with single-digit ms p99 latency. Built AI-native, from design to production. I helped establish organisation-wide engineering standards through platform RFCs and an observability guide adopted across all Java services.
          </p>
        </div>
        <div class="sub-role">
          <div class="work-meta">
            <span class="sub-role-title">Senior Software Engineer (Monieworld) · United Kingdom · Remote</span>
            <span class="work-period">Oct 2024 – Apr 2026</span>
          </div>
          <p class="work-desc">
            I owned onboarding, KYC, AML and referrals for Monieworld, a cross-border fintech app. I integrated identity verification and screening providers and built gamification and ongoing monitoring features. I redesigned background jobs for ~10x throughput.
          </p>
        </div>
      </div>

      <div class="work-entry">
        <div class="work-meta">
          <span class="work-company">Airtel Africa Digital Labs</span>
          <span class="work-period">Apr 2024 – Sep 2024</span>
        </div>
        <div class="work-role">Senior Software Engineer · Nigeria · Hybrid</div>
        <p class="work-desc">
          Led the backend team for Smartcash PSB, a mobile money platform processing millions of transactions a month. Set engineering standards and mentored engineers. Profiled and removed service-level bottlenecks, improving transaction processing speed by 30%.
        </p>
      </div>

      <div class="work-entry">
        <div class="work-meta">
          <span class="work-company">Interswitch</span>
          <span class="work-period">Oct 2021 – Mar 2024</span>
        </div>
        <div class="work-role">Software Engineer · Nigeria · On-site</div>
        <p class="work-desc">
          Owned core engineering on the Transfer Service, which moves money between Nigeria's banks and fintechs, processing millions of transactions monthly. Improved processing speed by 40% and cut resource usage by 30% while maintaining over 99% uptime.
        </p>
      </div>

      <div class="work-entry">
        <div class="work-meta">
          <span class="work-company">Fidelity Bank</span>
          <span class="work-period">Apr 2021 – Sep 2021</span>
        </div>
        <div class="work-role">Robotic Process Automation Developer · Nigeria · On-site</div>
        <p class="work-desc">
          Built automated anomaly detection on core banking systems, routing compliance exceptions without human triage, and automated reconciliation across product lines.
        </p>
      </div>

      <div class="work-entry">
        <div class="work-meta">
          <span class="work-company">VDT Communications</span>
          <span class="work-period">Jan 2017 – Mar 2021</span>
        </div>
        <div class="work-role">Software Engineer · Nigeria · On-site</div>
        <p class="work-desc">
          Founding engineer and team lead for SME Empower. Built the networking library, network-level APIs, billing engine, recharge pipeline and CRM from zero. Eliminated the need for third-party software procurement by building the platform in-house. Received the Excellence Award in 2018. Cut mean time to repair by 50% and kept service availability above 98%. Ran knowledge-sharing sessions for 200+ staff.
        </p>
      </div>

      <div class="work-entry">
        <div class="work-meta">
          <span class="work-company">Ogun State Property &amp; Investment Corp · NYSC</span>
          <span class="work-period">Jul 2015 – Dec 2016</span>
        </div>
        <div class="work-role">Software Developer · Nigeria · On-site</div>
        <p class="work-desc">
          Designed and delivered a full management platform from scratch, digitising a paper-based real estate operation into a platform for 50,000+ customer records.
        </p>
      </div>

      </div>
    </section>
`,
    competencies: `
    <div class="print-only" style="padding: 20px 0;">
      <h2 class="section-label">Competencies</h2>
      <div class="comp-rows">
        <div class="comp-row"><span class="comp-cat">Languages</span><span class="comp-list">Java (Spring Boot, WebFlux, Vert.x) · TypeScript / JavaScript · Python</span></div>
        <div class="comp-row"><span class="comp-cat">Architecture</span><span class="comp-list">Distributed Systems · Microservices · Reactive Systems · System Design · API Design (REST, gRPC) · Resilience Patterns · Multi-tier Caching · Offline-First</span></div>
        <div class="comp-row"><span class="comp-cat">Data &amp; Messaging</span><span class="comp-list">PostgreSQL · Cloud Spanner · MongoDB · Redis · Bigtable · Kafka · RabbitMQ</span></div>
        <div class="comp-row"><span class="comp-cat">Mobile</span><span class="comp-list">React Native · Expo</span></div>
        <div class="comp-row"><span class="comp-cat">Security &amp; Identity</span><span class="comp-list">Identity and Access Management · Authentication · Authorisation · End-to-End Encryption · Row-Level Security</span></div>
        <div class="comp-row"><span class="comp-cat">Cloud &amp; Operations</span><span class="comp-list">GCP · Azure · Supabase · Kubernetes (GKE) · Docker · CI/CD · Monitoring and Observability (Datadog, OpenTelemetry)</span></div>
        <div class="comp-row"><span class="comp-cat">Leadership</span><span class="comp-list">Technical Leadership &amp; Direction · Mentoring</span></div>
        <div class="comp-row"><span class="comp-cat">AI Engineering</span><span class="comp-list">AI-Native Engineering · Agentic Systems · LLM-Powered Workflows · Harness Engineering · Context Engineering · Multi-Agent Orchestration</span></div>
      </div>
    </div>
`
  };
  document.querySelectorAll('template[data-cv-slot]').forEach(function (slot) {
    var html = cv[slot.dataset.cvSlot];
    if (html) slot.outerHTML = html;
  });
})();
