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
    title: "Search and Rescue System Based on Sky-LTE",
    summary: "Our team studied how to locate missing hikers beyond mobile coverage using a compact LTE base station. In four prototype trials, the final position estimates were approximately 5–9 m from the known target.",
    tags: ["UAVs", "LTE", "Mountain rescue"],
    url: "https://www.polyu.edu.hk/aae/news-and-events/news/2025/20250531_the-11th-innovation-and-entrepreneurship-competition/?sc_lang=en",
    article: "sky-lte.html",
    linkLabel: "PolyU announcement",
    award: "Third Prize, 11th Hong Kong University Students Innovation and Entrepreneurship Competition",
    notes: [
      {
        date: "2025-05-31",
        title: "Sky-LTE field results and competition award",
        text: "PolyU announced our team’s Third Prize in a field of 44 teams. The project report compares four field trials and examines why the lowest error in a trial can differ from its final reading."
      }
    ]
  },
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
