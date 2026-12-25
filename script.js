console.log("Kushal's portfolio JavaScript is running.");

const projects = [
 { title: "MVSS Automobiles ERP", description: "A workshop management platform bringing customer records, vehicles, job cards, estimates, inventory and billing into one workflow.", tags: ["Full-stack", "ERP", "JavaScript"], category: "javascript", link: "https://mvss-workshop.vercel.app/", linkText: "View live project" },
 { title: "WhatsApp Automation", description: "An exploration of automated customer communication workflows and API integration for faster business interactions.", tags: ["API Integration", "Automation", "JavaScript"], category: "javascript", link: "https://github.com/kushalvunnam/", linkText: "Explore on GitHub" },
 { title: "Personal Portfolio", description: "A responsive personal website presenting my background, skills, projects and development journey.", tags: ["HTML", "CSS", "Responsive Design"], category: "html-css", link: "https://portfoliotask-zeta.vercel.app/", linkText: "View live portfolio" }
];

const projectList = document.querySelector("#project-list");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

function renderProjects(filter = "all") {
 const visible = filter === "all" ? projects : projects.filter(project => project.category === filter);
 projectList.innerHTML = visible.map((project, index) => `
  <article class="project-card">
   <div class="project-visual ${index % 2 ? "sand" : "green"}">
    <small>${String(index + 1).padStart(2, "0")} — SELECTED PROJECT</small>
    <div class="visual-window"><span>&lt;/&gt;</span></div><b class="visual-arrow">↗</b>
   </div>
   <div class="project-info"><small class="kicker">${project.category === "html-css" ? "FRONTEND / DESIGN" : "DEVELOPMENT / TECHNOLOGY"}</small>
    <h3>${project.title}</h3><p>${project.description}</p>
    <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    <a class="text-link" href="${project.link}" target="_blank" rel="noopener noreferrer">${project.linkText} ↗</a>
   </div>
  </article>`).join("");
 if (!visible.length) projectList.innerHTML = '<p>No projects in this category yet.</p>';
}

filterButtons.forEach(button => button.addEventListener("click", () => {
 const filter = button.dataset.filter;
 filterButtons.forEach(item => {
  const active = item === button;
  item.classList.toggle("active", active);
  item.setAttribute("aria-pressed", String(active));
 });
 renderProjects(filter);
}));

menuToggle.addEventListener("click", () => {
 const open = navLinks.classList.toggle("open");
 menuToggle.classList.toggle("open", open);
 menuToggle.setAttribute("aria-expanded", String(open));
 menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
 navLinks.classList.remove("open");
 menuToggle.classList.remove("open");
 menuToggle.setAttribute("aria-expanded", "false");
 menuToggle.setAttribute("aria-label", "Open navigation menu");
}));
renderProjects();
