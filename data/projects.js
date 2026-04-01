/*
 * Selected projects data source.
 * Keep this file focused on data only for easy maintenance.
 */

window.projects = [
	{
		title: "Financial Document Intelligence Pipeline",
		subtitle: "OCR + LLM workflow for financial documents",
		description: "A practical pipeline for extracting and structuring key fields from invoices and related documents.",
		techStack: ["Python", "OCR", "LLM", "Docker"],
		highlight: "Designed for noisy real-world samples such as occlusions and low-clarity handwriting.",
		githubUrl: "TODO_GITHUB_URL_1",
		demoUrl: "",
		featured: true
	},
	{
		title: "Meeting Insight Extraction Workspace",
		subtitle: "Prompt-based quality inspection and content extraction",
		description: "A workspace concept for quality-checking meeting transcripts and extracting structured insights.",
		techStack: ["Prompt Engineering", "LLM", "Product Design"],
		highlight: "Focuses on turning long meeting records into concise and auditable outputs.",
		githubUrl: "TODO_GITHUB_URL_2",
		demoUrl: "TODO_DEMO_URL_2",
		featured: true
	},
	{
		title: "AI Service Deployment Starter",
		subtitle: "Model deployment baseline for business scenarios",
		description: "A deployment baseline for serving AI capabilities with maintainable runtime and integration patterns.",
		techStack: ["Python", "Model Deployment", "Linux Shell", "Docker"],
		highlight: "Organizes deployment and service integration into a reusable starter structure.",
		githubUrl: "TODO_GITHUB_URL_3",
		demoUrl: "",
		featured: true
	},
	{
		title: "Intent Routing for High-Volume Queries",
		subtitle: "Text similarity and retrieval-assisted routing",
		description: "A routing concept for prioritizing representative user intents under high query volume.",
		techStack: ["Python", "SBERT", "Vector Retrieval"],
		highlight: "Supports faster response planning by grouping and prioritizing similar user requests.",
		githubUrl: "TODO_GITHUB_URL_4",
		demoUrl: "",
		featured: false
	}
];
