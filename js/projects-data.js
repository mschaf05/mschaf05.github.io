/* ==========================================================
   PROJECT CONTENT – edit this file to change the Projects page.

   categories : one or more of the filter ids below
   image      : the main picture (shown on the grid and at the top of the project page)
   images     : optional extra pictures – each one gets its own box on the project page
   skills     : bullet list in the "Skills learned" box
   outcome    : text in the "Outcome" box (the box is hidden if empty)
   ========================================================== */

window.MS_FILTERS = [
  { id: "all",         label: "Show all" },
  { id: "engineering", label: "Engineering design" },
  { id: "interface",   label: "Interface design" },
  { id: "creative",    label: "Creative design" },
  { id: "research",    label: "Research" },
  { id: "latte",       label: "Latte art & fun" },
  { id: "favorites",   label: "Favorites" }
];

window.MS_PROJECTS = [
  {
    id: "drill",
    title: "Drill Teardown Project (ME40)",
    categories: ["engineering", "research"],
    image: "assets/projects/drill.jpg",
    alt: "Exploded CAD view of a hand drill and its parts",
    images: [],
    outline: "In a team of three, I was given an 8V battery-powered hand drill to tear down, analyze, and completely remake in SOLIDWORKS. As a team, we conducted background research, task analysis, user-centered design analysis, function structure diagramming, and complete decomposition with notation. From there, we thoroughly designed each part in CAD and assembled them to have a functional, “digital” drill!",
    skills: ["SOLIDWORKS and CAD modeling", "Background research", "Task analysis", "User-centered design analysis", "Function structure diagramming", "Decomposition with notation"],
    outcome: ""
  },
  {
    id: "nature-rx",
    title: "HERO NatureRx Workflow Design Project",
    categories: ["interface"],
    image: "assets/projects/nature-rx.jpg",
    alt: "Shoppers at a farm stand beside a sign reading “Fresh. Canned. Dried. Frozen. It’s HIP to be healthy!”",
    images: [],
    outline: "Over the course of my Spring 2026 semester, I worked in a group of four students with a client to design a solution for the needs of their nonprofit organization.",
    skills: ["Working with a client", "Workflow design", "Group collaboration"],
    outcome: "Our project was awarded a seed grant to continue development from the Tisch College Community Research Center at Tufts."
  },
  {
    id: "lego-sorter",
    title: "LEGO Sorter Fabrication Project",
    categories: ["engineering"],
    image: "assets/projects/lego-sorter.jpg",
    alt: "A fabricated circular LEGO-sorting device with teal bins on a photo table",
    images: [],
    outline: "In a team of three, I worked with a special-needs client to ideate, design, and fabricate a LEGO-sorting device for my Engineering Design class. We took time to outline user needs, engineering requirements, and build something original from the ground up.",
    skills: ["Ideation and design", "Fabrication", "Outlining user needs and engineering requirements", "Working with a client"],
    outcome: ""
  },
  {
    id: "irli-poster",
    title: "IRLI Engineering Education Research Paper",
    categories: ["research"],
    image: "assets/projects/irli-poster.jpg",
    alt: "Research poster titled “Understanding Students’ Learning Pathways in Machine Shops”",
    images: [],
    outline: "I worked under the mentorship and guidance of a graduate student in education at Tufts University to conduct a study on the resources that university machine shops afford to students to learn and create. I took specific focus in engineering undergraduate education and communities of practice.",
    skills: ["Research study design", "Engineering education and communities of practice", "Mentored research", "Academic writing"],
    outcome: "Our paper was recently submitted and approved to the 2026 ASEE annual conference."
  },
  {
    id: "airline-briefing",
    title: "Airline Safety Briefing Redesign",
    categories: ["interface"],
    image: "assets/projects/airline-briefing.jpg",
    alt: "Prototype welcome screen reading “Welcome Aboard, Laura” with seat and flight details",
    images: [],
    outline: "For my Computer Interface Design class final project, I spent three weeks designing, testing, and building an interactive prototype of an interactive safety briefing concept for an airline to use. All work was done through Figma using its design tools and wireframing capabilities.",
    skills: ["Interactive prototyping in Figma", "Wireframing", "Interface design", "Testing"],
    outcome: ""
  },
  {
    id: "sink-website",
    title: "Sink Website",
    categories: ["interface", "creative"],
    image: "assets/projects/sink-website.jpg",
    alt: "The drinks menu page of the Sink coffee shop website, with a pixelated horse graphic",
    images: [],
    outline: "I coordinated the visual design for a new website for the student-run coffee shop I manage. This new site connects users to our menu, important resources, and serves as the bridge between us and student organizations for potential collaborations.",
    skills: ["Visual design", "Website design", "Coordinating visual design"],
    outcome: ""
  },
  {
    id: "em52-report",
    title: "EM52 Creativity and Making Technical Report",
    categories: ["research"],
    image: "assets/projects/em52-report.jpg",
    alt: "Title slide reading “Making and Creativity: Paths to a Better You”",
    images: [],
    outline: "I wrote an in-depth report for an engineering management and technical communication class as my final project. In it, I discuss the importance of making and creativity, review critical theory, and practice industry standards for professional formatting and communication.",
    skills: ["Technical writing", "Reviewing critical theory", "Professional formatting and communication"],
    outcome: ""
  }
];
