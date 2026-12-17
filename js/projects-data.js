/* ==========================================================
   PROJECT CONTENT – edit this file to change the Projects page.

   categories : one or more of the filter ids below
   image      : the main picture (shown on the grid and at the top of the project page)
   images     : optional extra pictures – each one gets its own box on the project page
   skills     : bullet list in the "Skills learned" box
   outcome    : text in the "Outcome" box (the box is hidden if empty)
   date       : [big line, small line] shown in the "Date & duration" box
   links      : [{ label, url }] buttons shown in a "Links" box
   embeds     : [{ title, src, link, click }] iframes; click:true shows a button that loads the demo
   videos     : [{ src, poster, title, tall }] clips shown in their own boxes
   (outline and skills may be left out - e.g. the latte art page is pictures only)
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
    title: "Hand-Drill Teardown",
    categories: ["engineering", "research", "favorites"],
    image: "assets/projects/drill.jpg",
    alt: "Exploded CAD view of a hand drill and its parts",
    images: ["assets/projects/drill-exploded.jpg", "assets/projects/drill-function.jpg"],
    date: ["February 21, 2025", "1 month timeline"],
    embeds: [{ title: "Portfolio submission", src: "https://docs.google.com/document/d/1f5v9rIajwFTpBQIgokfPYWj07vDtMQPlm3axnu_o-_Y/preview", link: "https://docs.google.com/document/d/1f5v9rIajwFTpBQIgokfPYWj07vDtMQPlm3axnu_o-_Y/edit?usp=sharing", tall: true }],
    outline: "In a team of three, I was given an 8V battery-powered hand drill to tear down, analyze, and completely remake in SOLIDWORKS. As a team, we conducted background research, task analysis, user-centered design analysis, function structure diagramming, and complete decomposition with notation. From there, we thoroughly designed each part in CAD and assembled them to have a functional, “digital” drill!",
    skills: ["SOLIDWORKS", "Task Analysis", "Function Structure Diagramming", "Product Decomposition"],
    outcome: ""
  },
  {
    id: "nature-rx",
    title: "HERO NatureRx Workflow Design Project",
    categories: ["interface"],
    image: "assets/projects/nature-rx.jpg",
    alt: "Shoppers at a farm stand beside a sign reading “Fresh. Canned. Dried. Frozen. It’s HIP to be healthy!”",
    images: ["assets/projects/hero1.jpg", "assets/projects/hero2.jpg"],
    date: ["Spring 2026", "February - May, 4 months"],
    links: [{ label: "Open the Figma prototype", url: "https://www.figma.com/proto/Mv9egIYz54fOekxUvN38zX/HERO-Screens?node-id=53-2&m=draw&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=53%3A5&page-id=0%3A1&t=hW3Q4ealujBhy5Qw-1" }],
    embeds: [{ title: "Interactive prototype", src: "https://embed.figma.com/proto/Mv9egIYz54fOekxUvN38zX/HERO-Screens?node-id=53-2&m=draw&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=53%3A5&page-id=0%3A1&embed-host=share" }],
    outline: "Over the course of my Spring 2026 semester, I worked in a group of four students with a client to design a solution for the needs of their nonprofit organization. We worked with the HERO Nurturing Center, a nonprofit based in the Boston-area whose focus is on introducing nature as a form of healing to those who need it most. Under HERO\u2019s guidance, we identified a problem, conducted research, identified user needs, considered multiple solutions, designed an onboarding system, conducted usability testing, and practiced iterative design on our interface. We finished with a Figma interface targeted at those who might be recommended nature walks from their medical providers. They can find information, create an account, and sign up for nature walks, all in one place.",
    skills: ["Client-Driven Design", "Workflow Design", "Design Iteration", "Error Prevention", "Figma Interface Design"],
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
    title: "Publishing a Study on Engineering Education",
    categories: ["research", "favorites"],
    image: "assets/projects/irli-poster.jpg",
    alt: "Research poster titled “Understanding Students’ Learning Pathways in Machine Shops”",
    images: ["assets/projects/asee.jpg"],
    date: ["Published June 21, 2026", "Duration: May-August, 2025"],
    links: [{ label: "Read the paper", url: "https://peer.asee.org/transforming-academic-machine-shops-for-approachability-and-equity-identity-resources-for-learning-and-participation-in-traditionally-masculine-spaces" }],
    outline: "In the summer of 2025, I received a grant to participate as a summer scholar for Tufts\u2019 Institute for Research on Learning and Instruction. Over my time with them, I worked with a PhD student, Yume Xu, to co-author a paper studying learning in Boston-area university machine shops. We held focus groups across different institutions to gather data among students and faculty which we used to better understand how learning happens on the shop floor. Why are some engineering spaces predominantly white and male? Read my paper to find out more!",
    skills: ["Research study design", "Engineering education and communities of practice", "Mentored research", "Academic writing"],
    outcome: "Our paper was published in the ASEE PEER 2026 Conference"
  },
  {
    id: "airline-briefing",
    title: "Airline Safety Briefing Redesign",
    categories: ["interface"],
    image: "assets/projects/airline-briefing.jpg",
    alt: "Prototype welcome screen reading “Welcome Aboard, Laura” with seat and flight details",
    images: ["assets/projects/flightscreen.jpg"],
    links: [{ label: "Open the full demo in Figma", url: "https://www.figma.com/proto/UieW3Ir97MSQZbigbLCDzF/Escape-System-Design-Final-Touches?node-id=2-2&m=draw&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2%3A23&show-proto-sidebar=1&page-id=0%3A1&t=0MX8EPTGWgHJ6U32-1" }],
    embeds: [{ title: "Try the full demo", src: "https://embed.figma.com/proto/UieW3Ir97MSQZbigbLCDzF/Escape-System-Design-Final-Touches?node-id=2-2&m=draw&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2%3A23&show-proto-sidebar=1&page-id=0%3A1&embed-host=share", click: true }],
    outline: "In my computer interface design class at Tufts, I completely redesigned an in-flight safety briefing for a fictional airline! My task was to create an interactive safety briefing that fliers would actually want to complete. Using different tools in Figma, I made a fully interactive interface by hand to do just that. I conducted usability testing throughout the process on an iPad screen to iterate on my design.",
    skills: ["Interactive prototyping in Figma", "Wireframing", "Interface design", "Testing"],
    outcome: ""
  },
  {
    id: "sink-website",
    title: "Making a Website for a Student-Run CoffeeShop",
    categories: ["interface", "creative", "favorites"],
    image: "assets/projects/sink-website.jpg",
    alt: "The drinks menu page of the Sink coffee shop website, with a pixelated horse graphic",
    images: ["assets/projects/horse.jpg", "assets/projects/aboutus.jpg"],
    links: [{ label: "Visit tuftssink.com", url: "https://tuftssink.com/index.html" }],
    outline: "I coordinated the visual design for a new website for the student-run coffee shop I manage. This new site connects users to our menu, important resources, and serves as the bridge between us and student organizations for potential collaborations.",
    skills: ["Visual Design", "Creative Direction", "Coordinating Group Efforts", "Github Website Implementation"],
    outcome: ""
  },
  {
    id: "latte-art",
    title: "Latte Art",
    categories: ["latte"],
    image: "assets/projects/latte1.jpg",
    alt: "A latte with art in a blue cup",
    images: ["assets/projects/latte2.jpg", "assets/projects/latte3.jpg", "assets/projects/latte4.jpg", "assets/projects/latte5.jpg"],
    gallery: true
  },
  {
    id: "graphic-work",
    title: "Graphic Design for Work",
    categories: ["creative"],
    image: "assets/videos/we-are-online.jpg",
    alt: "Animated graphic reading \u201cWe are online\u201d over a handwritten word search",
    images: [],
    videos: [
      { src: "assets/videos/we-are-online.mp4", poster: "assets/videos/we-are-online.jpg", title: "\u201cWe are online\u201d" },
      { src: "assets/videos/open-late.mp4", poster: "assets/videos/open-late.jpg", title: "\u201cOpen late\u201d", tall: true }
    ],
    outline: "I\u2019ve made some graphics for my student-run coffee shop! These draw on my skills in Touchdesigner design software and feature animation as a primary element.",
    skills: ["Touchdesigner", "Animation", "Visual Design"],
    outcome: ""
  },
  {
    id: "graphic-fun",
    title: "Graphic Design for Fun",
    categories: ["creative", "latte"],
    image: "assets/videos/horses.jpg",
    alt: "A pixelated horse galloping over green fields and camouflage fabric",
    images: [],
    videos: [
      { src: "assets/videos/horses.mp4", poster: "assets/videos/horses.jpg", title: "Horses" },
      { src: "assets/videos/hair-touching.mp4", poster: "assets/videos/hair-touching.jpg", title: "Hair touching" },
      { src: "assets/videos/steam-outline.mp4", poster: "assets/videos/steam-outline.jpg", title: "Steam outline" },
      { src: "assets/videos/highway.mp4", poster: "assets/videos/highway.jpg", title: "Highway" }
    ],
    outline: "I\u2019ve been learning a visual design software called Touchdesigner. This lets me combine code blocks and visual effects to create graphics, effects, and interactive displays. Here are some projects I\u2019ve done!",
    skills: ["Touchdesigner", "Visual effects", "Interactive displays"],
    outcome: ""
  },
  {
    id: "em52-report",
    title: "Technical Report on Making",
    categories: ["research"],
    image: "assets/projects/em52-report.jpg",
    alt: "Title slide reading “Making and Creativity: Paths to a Better You”",
    images: [],
    outline: "I wrote an in-depth report for an engineering management and technical communication class as my final project. In it, I discuss the importance of making and creativity, review critical theory, and practice industry standards for professional formatting and communication.",
    embeds: [{ title: "The report", src: "assets/em52-technical-report.pdf", link: "assets/em52-technical-report.pdf", tall: true }],
    skills: ["Technical writing", "Reviewing critical theory", "Professional formatting and communication"],
    outcome: ""
  }
];
