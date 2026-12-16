// Only include details that are intended for publication.
const profile = {
  name: "Yinhao Xu",
  github: "Loading-xy",
  affiliation: "The Hong Kong Polytechnic University (PolyU)",
  intro: "I write about my projects here, with notes on methods, results, and open questions."
};

// Copy a project object to add an entry. Use YYYY-MM-DD dates.
const projects = [
  {
    title: "Personal website",
    summary: "A searchable archive built with plain HTML, CSS, and JavaScript. GitHub Pages publishes the site whenever I update the project file.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "self", // Use an https:// address for other projects, or leave the field empty.
    notes: [
      {
        date: "2026-12-16",
        title: "Organizing notes by project and date",
        text: "I wanted to look up a note by project or by date without keeping two copies. Each entry lives with its project. A short script collects the entries and sorts them by date to produce this list."
      }
    ]
  }
];
