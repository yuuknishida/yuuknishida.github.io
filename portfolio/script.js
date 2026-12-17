// Builds each page from the details in content.js. No need to edit this file.
const S = SITE;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pages = [["home","Home","index.html"],["about","About","about.html"],["resume","Resume","resume.html"],["projects","Projects","projects.html"],["skills","Skills","skills.html"],["contact","Contact","contact.html"]];
const page = document.body.dataset.page;
const tags = a => `<div class="tags">${a.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
const link = (url, label, cls = "btn") => url ? `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : "";
const img = (src, alt, cls = "") => `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" data-src="${esc(src)}">`;
const skillNames = S.skills.flatMap(g => g.items.map(i => i.name));

const views = {
home: () => `
  <section class="hero">
    <p class="eyebrow">${esc(S.degree)} · ${esc(S.major)} · ${esc(S.school)}</p>
    <h1>Hi, I'm ${esc(S.name)}</h1>
    <p class="lead">${esc(S.intro)}</p>
    <div class="actions"><a class="btn" href="projects.html">View my projects</a><a class="btn ghost" href="resume.html">View my resume</a></div>
  </section>
  <h2>What I'm looking for</h2><div class="card">${esc(S.lookingFor)}</div>
  <h2>My interests</h2>${tags(S.interests)}
  <h2>Explore</h2>
  <div class="grid">
    <a class="card" href="about.html"><h3>About →</h3><p>${esc(S.about[0] || "")}</p></a>
    <a class="card" href="resume.html"><h3>Resume →</h3><p>View or download my resume.</p></a>
    <a class="card" href="projects.html"><h3>Projects →</h3><p>${esc(S.projects.map(p => p.title).join(" · "))}</p></a>
    <a class="card" href="skills.html"><h3>Skills →</h3><p>${esc(skillNames.slice(0,6).join(" · "))}</p></a>
    <a class="card" href="contact.html"><h3>Contact →</h3><p>Connect with me on LinkedIn or GitHub.</p></a>
  </div>`,
about: () => `
  <h1>About me</h1>
  <p class="sub">${esc(S.degree)} in ${esc(S.major)} at ${esc(S.school)} · ${esc(S.graduation)} · ${esc(S.location)}</p>
  <div class="about"><div>${img(S.photo, "Photo of " + S.name, "photo")}</div><div>${S.about.map(p => `<p>${esc(p)}</p>`).join("")}</div></div>`,
resume: () => `
  <h1>Resume</h1>` + (S.resume ? `
  <div class="actions"><a class="btn" href="${esc(S.resume)}" download>Download PDF</a>${link(S.resume, "Open in new tab", "btn ghost")}</div>
  <iframe class="resume" src="${esc(S.resume)}" title="Resume"></iframe>` : `
  <div class="ph resume-ph"><div><b>Your resume will appear here</b><br>Add resume.pdf to the files folder, then set<br>resume: "files/resume.pdf" in content.js</div></div>`),
projects: () => `
  <h1>Projects</h1><p class="sub">A selection of things I've worked on.</p>` +
  S.projects.map(p => `
  <article class="card project">
    <div class="shots">${p.images.map(s => img(s, p.title + " screenshot")).join("")}</div>
    <div><div class="date">${esc(p.date)}</div><h3>${esc(p.title)}</h3><p class="desc">${esc(p.description)}</p>${tags(p.tools)}
    <div class="actions">${link(p.github, "GitHub")}${link(p.demo, "Live demo", "btn ghost")}</div></div>
  </article>`).join(""),
skills: () => `
  <h1>Skills</h1><p class="sub">What I know, and where I've used it.</p><br>
  <div class="grid">${S.skills.map(g => `<div class="card"><h3>${esc(g.category)}</h3>${g.items.map(i => `<div class="skill"><b>${esc(i.name)}</b><small>${esc(i.usedIn)}</small></div>`).join("")}</div>`).join("")}</div>`,
contact: () => `
  <h1>Let's connect</h1><p class="sub">I'm always happy to talk about opportunities.</p><br>
  <div class="grid">
    ${S.linkedin ? link(S.linkedin, "<h3>LinkedIn →</h3><p>See my experience and message me.</p>", "card") : ""}
    ${S.github ? link(S.github, "<h3>GitHub →</h3><p>Browse my code and repositories.</p>", "card") : ""}
    ${S.email ? `<a class="card" href="mailto:${esc(S.email)}"><h3>Email →</h3><p>${esc(S.email)}</p></a>` : ""}
  </div>`
};

document.body.innerHTML = `
  <nav><div class="nav-in"><a class="brand" href="index.html">${esc(S.name)}</a>
    <button class="menu" aria-expanded="false">Menu</button>
    <div class="links">${pages.map(([id,l,h]) => `<a href="${h}" class="${id===page?"active":""}">${l}</a>`).join("")}</div>
  </div></nav>
  <main>${views[page]()}</main>
  <footer>© ${new Date().getFullYear()} ${esc(S.name)}</footer>`;

document.querySelector(".menu").onclick = e => e.currentTarget.setAttribute("aria-expanded", document.querySelector(".links").classList.toggle("open"));
if (page !== "home") document.title = pages.find(p => p[0] === page)[1] + " | " + S.name;
else document.title = S.name + " | Portfolio";

// Show a placeholder box for any image that hasn't been added yet.
document.querySelectorAll("img[data-src]").forEach(el => {
  const swap = () => {
    const d = document.createElement("div");
    d.className = "ph " + el.className;
    d.textContent = "Add your image here: " + el.dataset.src;
    el.replaceWith(d);
  };
  if (el.complete && !el.naturalWidth) swap(); else el.addEventListener("error", swap);
});
