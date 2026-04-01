/*
 * Core UI behaviors for the static portfolio page:
 * 1) Mobile navigation toggle
 * 2) Active nav link update on scroll
 * 3) Selected projects rendering from data/projects.js
 */

(function bootstrap() {
	const header = document.querySelector(".site-header");
	const nav = document.querySelector("#site-nav");
	const navToggle = document.querySelector(".nav-toggle");
	const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
	const sections = Array.from(document.querySelectorAll("main section[id]"));
	const projectsGrid = document.querySelector("#projects-grid");
	const yearElement = document.querySelector("#year");
	const backToTopButton = document.querySelector("#back-to-top");
	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	requestAnimationFrame(function onReadyFrame() {
		document.body.classList.add("is-loaded");
	});

	if (yearElement) {
		yearElement.textContent = String(new Date().getFullYear());
	}

	if (navToggle && nav) {
		navToggle.addEventListener("click", function onToggleMenu() {
			const expanded = navToggle.getAttribute("aria-expanded") === "true";
			navToggle.setAttribute("aria-expanded", String(!expanded));
			nav.classList.toggle("open");
		});
	}

	navLinks.forEach(function onLinkBind(link) {
		link.addEventListener("click", function onLinkClick(event) {
			const targetId = link.getAttribute("href");
			if (targetId && targetId.startsWith("#")) {
				event.preventDefault();
				const target = document.querySelector(targetId);
				if (target) {
					const headerHeight = header ? header.offsetHeight : 0;
					const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 10;
					window.scrollTo({
						top: Math.max(0, top),
						behavior: reduceMotion ? "auto" : "smooth"
					});
				}
			}

			if (nav && nav.classList.contains("open")) {
				nav.classList.remove("open");
			}
			if (navToggle) {
				navToggle.setAttribute("aria-expanded", "false");
			}
		});
	});

	function markActiveLink(activeId) {
		navLinks.forEach(function markActive(link) {
			const isActive = link.getAttribute("href") === "#" + activeId;
			link.classList.toggle("active", isActive);
		});
	}

	if ("IntersectionObserver" in window) {
		const sectionObserver = new IntersectionObserver(
			function onSectionIntersect(entries) {
				entries.forEach(function onEntry(entry) {
					if (entry.isIntersecting) {
						markActiveLink(entry.target.id);
					}
				});
			},
			{
				rootMargin: "-40% 0px -45% 0px",
				threshold: 0.01
			}
		);

		sections.forEach(function observeSection(section) {
			sectionObserver.observe(section);
		});
	} else {
		window.addEventListener(
			"scroll",
			function onScrollHighlight() {
				const scrollY = window.scrollY;
				let activeId = "";

				sections.forEach(function findActive(section) {
					const top = section.offsetTop - 120;
					const bottom = top + section.offsetHeight;
					if (scrollY >= top && scrollY < bottom) {
						activeId = section.id;
					}
				});

				markActiveLink(activeId);
			},
			{ passive: true }
		);
	}

	markActiveLink("hero");

	if (backToTopButton) {
		window.addEventListener(
			"scroll",
			function onScrollTopButton() {
				const shouldShow = window.scrollY > 560;
				backToTopButton.classList.toggle("visible", shouldShow);
			},
			{ passive: true }
		);

		backToTopButton.addEventListener("click", function onBackToTop() {
			window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
		});
	}

	function renderProjects() {
		if (!projectsGrid) {
			return;
		}

		const projectList = Array.isArray(window.projects) ? window.projects : [];
		const displayList = projectList
			.slice()
			.sort(function byFeatured(first, second) {
				const firstScore = first && first.featured ? 1 : 0;
				const secondScore = second && second.featured ? 1 : 0;
				return secondScore - firstScore;
			});

		if (displayList.length === 0) {
			projectsGrid.innerHTML = "<p>No projects added yet. Update data/projects.js.</p>";
			return;
		}

		const cards = displayList
			.map(function toCard(project) {
				const tech = Array.isArray(project.techStack) ? project.techStack.join(" / ") : "";
				const hasDemo = Boolean(project.demoUrl) && !project.demoUrl.startsWith("TODO");
				const hasGithub = Boolean(project.githubUrl) && !project.githubUrl.startsWith("TODO");
				const featuredBadge = project.featured ? '<span class="featured-badge">Featured</span>' : "";
				const githubButton = hasGithub
					? '<a href="' + project.githubUrl + '" target="_blank" rel="noopener">GitHub</a>'
					: '<a class="is-disabled" aria-disabled="true" tabindex="-1">GitHub</a>';
				const demoButton = hasDemo
					? '<a href="' + project.demoUrl + '" target="_blank" rel="noopener">Demo</a>'
					: "";
				const subtitle = project.subtitle ? '<p class="meta">' + project.subtitle + "</p>" : "";
				const highlight = project.highlight
					? '<p><strong>Highlight:</strong> ' + project.highlight + "</p>"
					: "";

				return (
					'<article class="project-card">' +
					featuredBadge +
					"<h3>" + (project.title || "Untitled Project") + "</h3>" +
					subtitle +
					'<p class="project-description">' + (project.description || "No description yet.") + "</p>" +
					'<p class="meta">' + tech + "</p>" +
					highlight +
					'<div class="project-links">' +
					githubButton +
					demoButton +
					"</div>" +
					"</article>"
				);
			})
			.join("");

		projectsGrid.innerHTML = cards;
	}

	renderProjects();
})();
