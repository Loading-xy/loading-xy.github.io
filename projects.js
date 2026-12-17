// Only include details that are intended for publication.
const profile = {
  name: "Yinhao Xu",
  github: "Loading-xy",
  affiliation: "The Hong Kong Polytechnic University (PolyU)",
  intro: "I study aviation engineering at PolyU. My projects focus on radio positioning for UAV navigation and mountain rescue. In summer 2025, I joined the maintenance engineering team at Donghai Airlines as an intern."
};

// Copy a project object to add an entry. Use YYYY-MM-DD dates.
const projects = [
  {
    title: "Cooperative positioning for three UAVs",
    course: "AAE4203", year: "2026", article: "positioning.html",
    summary: "I presented the numerical results of our group’s MATLAB study. We compared GNSS positioning with two ways of adding range measurements between aircraft, then examined which direction accounted for most of the error.",
    tags: ["MATLAB", "GNSS", "UWB", "Weighted least squares"],
    terms: "Guidance and Navigation Monte Carlo simulation",
    notes: []
  },
  {
    title: "Testing metals, composites and bonded joints",
    course: "AAE3103 / IC381", year: "2025", article: "materials.html",
    summary: "I used a universal testing machine to examine tensile, bending and joint failures. A comparison with a separate ENG2001 lab shows why the choice of reference area matters when converting force to stress.",
    tags: ["Material testing", "Fatigue", "Fracture analysis"],
    terms: "TM5042 ENG2001 Industrial Centre aircraft manufacturing processes tensile compression shear",
    notes: []
  },
  {
    title: "Hydraulic redundancy on the Boeing 737-800",
    course: "AAE2003", year: "2025", article: "hydraulics.html",
    summary: "For my individual aircraft systems report, I traced the pressure and return paths through the hydraulic circuit and compared the roles of the two main systems and the standby system.",
    tags: ["Aircraft systems", "Hydraulics", "Heat transfer"],
    notes: []
  },
  {
    title: "Route planning on a weighted grid",
    course: "AAE1001", year: "2024", article: "routing.html",
    summary: "Our group compared A*, D* and LQR-RRT*. I revisited the Python exercise with an interactive example that shows when a longer path becomes the cheaper one.",
    tags: ["Python", "A* search", "Path planning"],
    terms: "artificial intelligence data analytics D* LQR-RRT*",
    notes: []
  },
  {
    title: "Parametric CAD for a robot arm base",
    course: "AAE2101 / IC2105", year: "2024", article: "cad.html",
    summary: "I modelled a base component in SOLIDWORKS. The exercise linked dimensions in a sketch to solid features, mirrored cuts and edge treatments.",
    tags: ["SOLIDWORKS", "Engineering drawing", "3D modelling"],
    terms: "TM8060 Industrial Centre Computer Aided Design Fundamental machining fillet chamfer shell",
    notes: []
  },
  {
    title: "Search and Rescue System Based on Sky-LTE", featured: true,
    summary: "Our team studied how to locate missing hikers beyond mobile coverage using a compact LTE base station. In four prototype trials, the final position estimates were approximately 5–9 m from the known target.",
    tags: ["UAVs", "LTE", "Mountain rescue"],
    url: "https://www.polyu.edu.hk/aae/news-and-events/news/2025/20250531_the-11th-innovation-and-entrepreneurship-competition/?sc_lang=en",
    article: "sky-lte.html",
    linkLabel: "PolyU announcement",
    award: "Third Prize in Information Technology, 11th Hong Kong University Students Innovation and Entrepreneurship Competition",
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

// Standalone notes. Keep each index unique and use dates in YYYY-MM-DD format.
const standaloneNotes = [{
    date:'2025-08-09',index:'placement',p:{title:'Donghai Airlines',tags:['WIE','internship','Shenzhen','maintenance']},
    title:'Reading a wiring diagram with the maintenance team',
    text:'At a morning briefing during my Boeing 737NG placement, I learned how engineers investigated a cockpit indication. They traced the signal through the circuit and isolated one section at a time. The wiring diagram helped explain how the same indication could point to several possible faults.',
    href:'cv.html#experience'
  }];
