/* =====================================================================
   SITE CONTENT — EDIT EVERYTHING HERE
   ---------------------------------------------------------------------
   • To add an app: copy one { ... } block inside apps, paste it after
     the last one (keep the comma between blocks), and change the text.
   • To add a client: same thing inside clients.
   • id must be unique, lowercase, no spaces (it becomes the page link).
   • status: "live", "beta" or "dev".
   • icon: leave "" to show a coloured tile with the first letter, or put
     an image path like "images/ischys.png" once the site is hosted.
   ===================================================================== */
const SITE = {
  studio: {
    name: "Purple Goose Studios",
    tagline: "Independent studio building native apps",
    heroTitle: "Bespoke Apps and Software Solutions",
    heroText: "Purple Goose Studios is a small app studio building native products, and helping businesses turn ideas into apps.",
    email: "purplegoosestudios@outlook.com",
    year: 2026,

    // Optional: paste a Formspree (or similar) endpoint URL here once the site
    // is on your own domain and the contact form will send messages to you.
    // Leave empty to show just the email address.
    formEndpoint: ""
  },
 
  about: {
    intro: "Purple Goose Studios is a small UK-based app studio making native apps for iPhone and Apple Watch.",
    story: [
      "We build in Swift and Kotlin, so each app feels native to the platform it lives on instead of bolted on after the fact.",
      "The studio stays intentionally small, which means you deal directly with the person building the app from the first idea through launch and updates."
    ],
    team: [
      { name: "Connor Bray", role: "Co-founder · iOS lead", linkedin: "https://www.linkedin.com/in/connor-bray-bb519b358/" },
      { name: "Jacob James", role: "Co-founder", linkedin: "https://www.linkedin.com/in/jacobjames1322/" }
    ],
    services: [
      { title: "iOS & watchOS apps", text: "Native SwiftUI apps with SwiftData storage, widgets and Apple Watch companions." },
      { title: "Backends", text: "Supabase auth, databases, realtime data, edge functions and push notifications." },
      { title: "Android Apps", text: "Native Kotlin apps with Jetpack Compose, Room storage, widgets and Wear OS companions." }
    ]
  },
 
  apps: [
    {
      id: "ischys",
      name: "Ischys",
      tagline: "Track everything in the gym.",
      status: "dev",
      color: "#B23A1F",
      color2: "#E0892F",
      icon: "",
      platforms: ["iOS", "watchOS"],
      description: [
        "Ischys is a strength-training log that turns your lifts into a ranking for each muscle group. Named after the Greek word for strength, it moves each muscle through seven tiers, from Mortal up to Olympian, with a secret prestige tier for anyone who maxes one out.",
        "Log sets from your iPhone or straight from your Apple Watch mid-workout, and watch your body map light up as you progress."
      ],
      features: [
        "Per-muscle ranking across seven Greek-myth tiers",
        "Interactive front and back body map",
        "120 built-in exercises plus your own routines",
        "Warm-up and intensity flags on every set",
        "Apple Watch companion with rest timer and haptics"
      ],
      stack: "SwiftUI · SwiftData · WatchConnectivity",
      link: ""
    },
    {
      id: "swindle",
      name: "Swindle Scorecard",
      tagline: "The golf tracker for all golf needs.",
      status: "beta",
      color: "#0B6E4F",
      color2: "#5CB88A",
      icon: "",
      platforms: ["iOS"],
      description: [
        "Swindle replaces the paper scorecard. Create a competition, invite your group, and everyone's scores update on a live leaderboard as the round goes on.",
        "It keeps scoring even with no signal on the course and syncs the moment you're back online. Handicaps flow straight into open competitions."
      ],
      features: [
        "Live leaderboards during the round",
        "Offline-first scoring that syncs later",
        "Competition invites with push notifications",
        "Automatic handicap updates",
        "A built-in mini golf mini-game"
      ],
      stack: "SwiftUI · Supabase",
      link: ""
    }
  ],
 
  clients: [
    {
      name: "Swanline",
      industry: "Packaging",
      year: "2026",
      services: ["Tailored App Creation, Tweaking, Monitoring, Maintenance, Private App"],
      description: "Cleaning app which makes it easier to keep track of your cleaning schedule and tasks, across multiple units and locations. User friendly for all age ranges and abilities. Keeps all logged information through the cloud, easily accessible for any audit purposes. Private information only for company access.",
      quote: "5 star service",
      link: ""
    }
  ]
};
/* ======================= END OF CONTENT ============================ */
 
 
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const STATUS = { live: "On the App Store", beta: "In beta", dev: "In development" };
 
function iconHTML(app, size = "") {
  if (app.icon) return `<div class="icon ${size}" style="background-image:url('${esc(app.icon)}')" role="img" aria-label="${esc(app.name)} icon"></div>`;
  const bg = `linear-gradient(145deg, ${esc(app.color || "#555")}, ${esc(app.color2 || app.color || "#888")})`;
  return `<div class="icon ${size}" style="background:${bg}" aria-hidden="true">${esc((app.name || "?")[0])}</div>`;
}
const chips = (arr) => `<div class="chips">${(arr || []).map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>`;
const status = (s) => `<span class="status ${esc(s)}">${esc(STATUS[s] || s)}</span>`;
 
const PAGES = [
  ["home", "Home"], ["apps", "Apps"], ["clients", "Clients"], ["about", "About"], ["contact", "Contact"], ["privacy", "Privacy"]
];
 
function appCard(a) {
  return `<a class="app-card" href="#app-${esc(a.id)}">
    ${iconHTML(a, "sm")}
    <div class="body">
      ${status(a.status)}
      <h3>${esc(a.name)}</h3>
      <p>${esc(a.tagline)}</p>
      ${chips(a.platforms)}
    </div>
  </a>`;
}
 
const views = {
  home() {
    const s = SITE.studio;
    const shelf = SITE.apps.slice(0, 6).map(a => `<a href="#app-${esc(a.id)}">${iconHTML(a)}<span>${esc(a.name)}</span></a>`).join("");
    const pad = Math.max(0, 3 - (SITE.apps.length % 3 || 3));
    const empties = SITE.apps.length < 6 ? Array.from({ length: pad }, () => `<a href="#contact" aria-label="Your app"><div class="icon placeholder">+</div><span>Your app?</span></a>`).join("") : "";
    return `
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">Independent app studio · Est. ${esc(s.year)}</span>
          <h1>${s.heroTitle}</h1>
          <p class="lede">${esc(s.heroText)}</p>
          <div class="actions"><a class="btn primary" href="#apps">See our apps</a><a class="btn" href="#contact">Start a project</a></div>
        </div>
        <div class="shelf" aria-label="Our apps">${shelf}${empties}</div>
      </section>
      <section class="section-head">
        <span class="eyebrow">What we do</span>
        <h2>${esc(s.tagline)}</h2>
      </section>
      <section class="services">${SITE.about.services.map(x => `<div class="service"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join("")}</section>
      <section class="section-head"><span class="eyebrow">Latest apps</span></section>
      <section class="app-grid" style="margin-top:-40px">${SITE.apps.slice(0, 3).map(appCard).join("")}</section>`;
  },
 
  apps() {
    return `
      <section class="section-head">
        <span class="eyebrow">${SITE.apps.length} ${SITE.apps.length === 1 ? "app" : "apps"}</span>
        <h1>Our apps</h1>
        <p class="lede">Products we design, build and run ourselves.</p>
      </section>
      <section class="app-grid">${SITE.apps.map(appCard).join("")}</section>`;
  },
 
  app(id) {
    const a = SITE.apps.find(x => x.id === id);
    if (!a) return views.apps();
    return `
      <a class="back" href="#apps">← All apps</a>
      <section class="detail-head">
        ${iconHTML(a, "lg")}
        <div class="meta">
          ${status(a.status)}
          <h1>${esc(a.name)}</h1>
          <p class="lede">${esc(a.tagline)}</p>
          ${a.link ? `<div class="actions"><a class="btn primary" href="${esc(a.link)}" target="_blank" rel="noopener">Download</a></div>` : ""}
        </div>
      </section>
      <section class="detail-body">
        <div class="prose">
          ${(a.description || []).map(p => `<p>${esc(p)}</p>`).join("")}
          ${a.features?.length ? `<h2 style="font-size:1.3rem;margin-top:12px">Features</h2><ul class="features">${a.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
        </div>
        <dl class="spec">
          <div><dt>Status</dt><dd>${esc(STATUS[a.status] || a.status)}</dd></div>
          <div><dt>Platforms</dt><dd>${esc((a.platforms || []).join(", "))}</dd></div>
          ${a.stack ? `<div><dt>Built with</dt><dd>${esc(a.stack)}</dd></div>` : ""}
        </dl>
      </section>`;
  },
 
  clients() {
    return `
      <section class="section-head">
        <span class="eyebrow">Client work</span>
        <h1>Who we build for</h1>
        <p class="lede">Alongside our own apps, we take on a small number of client projects each year.</p>
      </section>
      <section class="client-list">
        ${SITE.clients.map(c => `
          <article class="client">
            <div class="who">
              <span class="year">${esc(c.year)} · ${esc(c.industry)}</span>
              <h3>${c.link ? `<a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.name)}</a>` : esc(c.name)}</h3>
              ${chips(c.services)}
            </div>
            <div class="what">
              <p>${esc(c.description)}</p>
              ${c.quote ? `<blockquote>${esc(c.quote)}</blockquote>` : ""}
            </div>
          </article>`).join("")}
      </section>
      <section class="actions"><a class="btn primary" href="#contact">Work with us</a></section>`;
  },
 
  about() {
    const ab = SITE.about;
    return `
      <section class="section-head">
        <span class="eyebrow">About</span>
        <h1>${esc(SITE.studio.name)}</h1>
      </section>
      <section class="about-grid">
        <div class="prose"><p class="lede" style="color:var(--ink)">${esc(ab.intro)}</p>${ab.story.map(p => `<p>${esc(p)}</p>`).join("")}</div>
        <dl class="spec">
          <div><dt>Founded</dt><dd>${esc(SITE.studio.year)}</dd></div>
          <div><dt>Apps</dt><dd>${SITE.apps.length}</dd></div>
          <div><dt>Platforms</dt><dd>${esc([...new Set(SITE.apps.flatMap(a => a.platforms || []))].join(", "))}</dd></div>
        </dl>
      </section>
      <section class="section-head"><span class="eyebrow">The team</span></section>
      <section class="team" style="margin-top:-40px">
        ${ab.team.map(p => `<div class="person"><div class="avatar">${esc(p.name[0])}</div><h3>${esc(p.name)}</h3><span class="role">${esc(p.role)}</span><p>${esc(p.bio)}</p>${p.linkedin ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ""}</div>`).join("")}
      </section>
      <section class="section-head"><span class="eyebrow">Services</span></section>
      <section class="services" style="margin-top:-40px">${ab.services.map(x => `<div class="service"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join("")}</section>`;
  },
 
  privacy() {
    return `
      <section class="section-head">
        <span class="eyebrow">Legal</span>
        <h1>Privacy Policy</h1>
        <p class="lede">Effective date: 01/10/2026 · Last updated: 11/10/2026</p>
      </section>
      <section class="policy-card">
        <div class="policy-contents">
          <h2>1. Who we are</h2>
          <p>Purple Goose Studios is a business partnership based in the United Kingdom. We develop and publish mobile applications and related digital services.</p>
          <p>This Privacy Policy explains how we collect, use, store, share and protect personal information when you use an application published by Purple Goose Studios (“our apps”). This policy applies to our apps unless a particular app provides a separate or supplementary privacy notice.</p>
          <p>Contact: <a href="mailto:${esc(SITE.studio.email)}">${esc(SITE.studio.email)}</a><br>Telephone: 07484853753</p>

          <h2>2. Information we may collect</h2>
          <p>The information collected depends on the app you use and the features you choose to access. Depending on the app, this may include:</p>
          <ul>
            <li>Information you provide, such as your name, email address, username, messages, feedback or other information you submit.</li>
            <li>Account information, such as login details and account preferences, where an app offers accounts.</li>
            <li>App activity and diagnostics, such as app interactions, crash reports, performance information and technical error logs.</li>
            <li>Device and technical information, such as device type, operating system, app version, language settings, IP address and identifiers used for security or analytics.</li>
            <li>Purchases and subscriptions, including subscription status and purchase information processed by the relevant app store or payment provider.</li>
            <li>Permissions-based information such as photos, camera, microphone, location or files, only where the relevant app offers a feature that needs this access and you grant permission.</li>
            <li>Support communications you provide when contacting us for assistance.</li>
          </ul>
          <p>We do not necessarily collect every category listed above. The information collected will depend on the app’s actual features, settings and integrated services. Please do not submit sensitive personal information through an app unless the relevant feature specifically requests it and explains why it is needed.</p>

          <h2>3. How we use information</h2>
          <p>Where applicable, we use personal information to:</p>
          <ul>
            <li>provide and operate our apps and their features;</li>
            <li>create and manage user accounts;</li>
            <li>save preferences and user-generated content;</li>
            <li>process or verify purchases and subscriptions;</li>
            <li>respond to questions, feedback and support requests;</li>
            <li>diagnose errors, maintain security and improve app performance;</li>
            <li>understand how our apps are used, where analytics are enabled;</li>
            <li>prevent fraud, misuse and other harmful activity;</li>
            <li>comply with applicable legal obligations; and</li>
            <li>provide advertising or personalised content, where an app includes these features and the relevant legal requirements are met.</li>
          </ul>
          <p>We will not use personal information for purposes that are incompatible with the purposes explained to you.</p>

          <h2>4. Legal basis for processing</h2>
          <p>Where UK data protection law requires a lawful basis, we may process personal information on one or more of the following grounds:</p>
          <ul>
            <li>Contract: where processing is necessary to provide a service you request.</li>
            <li>Legitimate interests: where we have a legitimate business or security purpose that does not override your rights.</li>
            <li>Consent: where you have given consent, such as for certain optional analytics, advertising or device permissions.</li>
            <li>Legal obligation: where processing is necessary to comply with the law.</li>
          </ul>
          <p>Where we rely on consent, you can withdraw it at any time. Withdrawal does not affect processing that took place before consent was withdrawn.</p>

          <h2>5. Sharing information with third parties</h2>
          <p>We may share information with third parties where necessary to operate an app or provide a requested feature. Depending on the app, these may include hosting, cloud storage and database providers; authentication and account-management services; analytics and crash-reporting providers; advertising networks and attribution providers; payment, billing and subscription providers; customer-support tools; Apple, Google and other relevant app distribution platforms; and professional advisers, regulators, law enforcement or other parties where legally required.</p>
          <p>Third-party providers may process information under their own privacy policies and contractual arrangements. We will take appropriate steps to ensure that personal information is handled lawfully. We do not authorise third parties to use personal information we provide to them for purposes outside the agreed service, unless otherwise disclosed or permitted by law.</p>

          <h2>6. Advertising and analytics</h2>
          <p>Some apps may use analytics tools to understand app performance and usage. Some may also display advertisements or use advertising measurement services. Where these features are present, the relevant providers may collect technical information, device identifiers, app activity or other information described in their own privacy notices. Where required by law or app-store rules, we will request consent or provide appropriate controls before enabling relevant tracking or data collection.</p>

          <h2>7. Data storage and international transfers</h2>
          <p>Personal information may be stored on our systems or on systems operated by our service providers. Depending on the services used, information may be processed in the United Kingdom or other countries. Where personal information is transferred internationally, we will use appropriate safeguards where required by applicable data protection law. We take reasonable technical and organisational measures to protect information against unauthorised access, loss, misuse, alteration or disclosure. However, no electronic storage or transmission method can be guaranteed to be completely secure.</p>

          <h2>8. How long we keep information</h2>
          <p>We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including providing the app, maintaining security, resolving disputes and meeting legal obligations. Retention periods depend on the type of information and the app. When information is no longer required, we will delete it or anonymise it where appropriate, subject to any legal retention requirements. Some information may remain temporarily in secure backups before being removed through normal deletion processes.</p>

          <h2>9. Your privacy rights</h2>
          <p>Depending on your circumstances and applicable law, you may have the right to:</p>
          <ul>
            <li>request access to your personal information;</li>
            <li>request correction of inaccurate information;</li>
            <li>request deletion of your personal information;</li>
            <li>request restriction of certain processing;</li>
            <li>object to processing based on legitimate interests;</li>
            <li>request a copy of certain information in a portable format;</li>
            <li>withdraw consent where processing relies on consent; and</li>
            <li>complain to the relevant data protection authority.</li>
          </ul>
          <p>To exercise a right, contact us using the details in Section 1. We may need to verify your identity before responding.</p>

          <h2>10. Account and data deletion</h2>
          <p>If an app allows you to create an account, you can request account deletion through any deletion feature provided within that app or by contacting us at <a href="mailto:${esc(SITE.studio.email)}">${esc(SITE.studio.email)}</a>. When an account is deleted, we will delete or anonymise associated personal information within a reasonable period, unless we are legally required or otherwise permitted to retain particular information. Deleting an account may not automatically cancel a subscription purchased through Apple or Google. You may need to cancel that subscription separately through the relevant app store. If an app does not offer accounts, this section applies only to any personal information that can otherwise be identified and deleted.</p>

          <h2>11. Children’s privacy</h2>
          <p>Our apps are not intended for children unless the relevant app listing and features expressly state otherwise. We do not knowingly collect personal information from children in circumstances where such collection is prohibited or where the required permissions or consent have not been obtained. If you believe a child has provided personal information inappropriately, contact us at <a href="mailto:${esc(SITE.studio.email)}">${esc(SITE.studio.email)}</a>. We will investigate and take appropriate steps where necessary. Apps intended for children or families may require additional privacy protections and a separate review of applicable laws and app-store requirements.</p>

          <h2>12. Links and third-party services</h2>
          <p>An app may contain links to websites or services operated by other organisations. We are not responsible for the privacy practices of those third parties. Please review their privacy policies before providing information to them.</p>

          <h2>13. Changes to this policy</h2>
          <p>We may update this Privacy Policy to reflect changes to our apps, services, legal requirements or data-handling practices. We will publish the updated policy and revise the “Last updated” date. Where required, we will provide additional notice or obtain consent before making material changes.</p>
        </div>
      </section>`;
  },

  contact() {
    const s = SITE.studio;
    const form = s.formEndpoint ? `
      <form id="contactForm">
        <label for="cf-name">Name<input id="cf-name" name="name" required></label>
        <label for="cf-email">Email<input id="cf-email" name="email" type="email" required></label>
        <label for="cf-msg">Tell us about your project<textarea id="cf-msg" name="message" required></textarea></label>
        <button class="btn primary" type="submit">Send message</button>
        <p class="form-msg" id="formMsg" aria-live="polite"></p>
      </form>` : `
      <div class="prose">
        <h2 style="font-size:1.4rem">What to include</h2>
        <ul class="features">
          <li>What the app should do, in a sentence or two</li>
          <li>Which platforms you need: iPhone or Apple Watch</li>
          <li>Any timeline or launch date you're working to</li>
        </ul>
      </div>`;
    return `
      <section class="section-head">
        <span class="eyebrow">Contact</span>
        <h1>Got an app in mind?</h1>
        <p class="lede">Send us a message and we'll reply within two working days.</p>
      </section>
      <section class="contact-grid">
        <div class="contact-card">
          <span class="eyebrow">Email</span>
          <div class="email-row"><span class="email" id="emailText">${esc(s.email)}</span><button class="copy" id="copyBtn" type="button">Copy</button></div>
          ${s.social?.length ? `<span class="eyebrow" style="margin-top:8px">Elsewhere</span><div class="links">${s.social.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗️</a>`).join("")}</div>` : ""}
        </div>
        ${form}
      </section>`;
  }
};
 
function render() {
  const hash = (location.hash || "#home").slice(1);
  let page = hash, html;
  if (hash.startsWith("app-")) { page = "apps"; html = views.app(hash.slice(4)); }
  else if (views[hash] && hash !== "app") html = views[hash]();
  else { page = "home"; html = views.home(); }
  $("#app").innerHTML = `<div class="view">${html}</div>`;
  document.querySelectorAll("#nav a").forEach(a => a.setAttribute("aria-current", a.dataset.page === page ? "page" : "false"));
  document.title = page === "privacy" ? `${SITE.studio.name} · Privacy Policy` : SITE.studio.name;
  window.scrollTo(0, 0);
  wire();
}
 
function wire() {
  const copy = $("#copyBtn");
  if (copy) copy.addEventListener("click", () => {
    const text = SITE.studio.email;
    const done = () => { copy.textContent = "Copied"; setTimeout(() => copy.textContent = "Copy", 1800); };
    const fallback = () => { const r = document.createRange(); r.selectNodeContents($("#emailText")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); copy.textContent = "Selected"; };
    try { navigator.clipboard.writeText(text).then(done, fallback); } catch { fallback(); }
  });
  const form = $("#contactForm");
  if (form) form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = $("#formMsg");
    msg.textContent = "Sending…";
    try {
      const res = await fetch(SITE.studio.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!res.ok) throw new Error();
      form.reset(); msg.textContent = "Thanks, your message is on its way. We'll reply soon.";
    } catch {
      msg.textContent = `That didn't send. Please email us at ${SITE.studio.email} instead.`;
    }
  });
}
 
$("#brandName").textContent = SITE.studio.name;
$("#brandMark").textContent = SITE.studio.name[0];
$("#nav").innerHTML = PAGES.map(([id, label]) => `<a href="#${id}" data-page="${id}">${label}</a>`).join("");
$("#footLeft").textContent = `© ${SITE.studio.year} ${SITE.studio.name}`;
$("#footRight").innerHTML = `<a href="#privacy">Privacy Policy</a> · <a href="mailto:${esc(SITE.studio.email)}">${esc(SITE.studio.email)}</a>`;
document.title = SITE.studio.name;
addEventListener("hashchange", render);
render();
