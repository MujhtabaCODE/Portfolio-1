// ─────────────────────────────────────────────────────────────
// All portfolio content lives here.
//
// PHOTOS: put files in /public and set the path, e.g.
//   portrait: "/me.jpg"
//   image:    "/projects/overload.jpg"
// While a project image is null, a code-drawn visual is shown instead.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Syed Mujhtaba",
  first: "Syed",
  last: "Mujhtaba",
  role: "Software engineer",
  location: "Jaipur, Rajasthan",
  email: "syedmujhtaba5@gmail.com",
  github: "https://github.com/MujhtabaCODE",
  linkedin: null as string | null, // add the LinkedIn URL here
  resume: "/Syed_Mujhtaba_Resume.pdf" as string | null,
  portrait: null as string | null, // e.g. "/me.jpg"
  heroVideo: null as string | null,
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  status: string;
  pitch: string;
  points: string[];
  stack: string[];
  image: string | null;
  live: string | null;
  repo: string | null;
  visual: "fraud" | "heatmap" | "browsers";
};

export const projects: Project[] = [
  {
    slug: "fraud-detection",
    name: "Fraud Detection",
    kind: "Machine learning",
    status: "In progress",
    pitch:
      "A classifier that picks fraudulent payments out of more than a million real transactions, tuned so that as few frauds as possible slip through.",
    points: [
      "Preprocessing, feature engineering and EDA on a 1M+ row Kaggle dataset",
      "Handles severe class imbalance, where fraud is a tiny fraction of rows",
      "Tuning and evaluation focused on cutting false negatives",
    ],
    stack: ["Python", "Pandas", "scikit-learn", "Jupyter"],
    image: null,
    live: null,
    repo: "https://github.com/MujhtabaCODE/Fraud-Detection-using-Machine-Learning",
    visual: "fraud",
  },
  {
    slug: "overload",
    name: "Overload",
    kind: "Fitness & habit tracker",
    status: "2026",
    pitch:
      "A workout and habit tracker built around progressive overload, with a GitHub-style heatmap that makes skipping a day visible.",
    points: [
      "Progressive overload logging for every lift",
      "Streaks and progress indicators that reward consistency",
      "Runs fully in the browser with client-side persistence",
    ],
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    image: null,
    live: null,
    repo: "https://github.com/MujhtabaCODE/Overload-Stats-checker",
    visual: "heatmap",
  },
  {
    slug: "front-end",
    name: "Front-end sites",
    kind: "Web design",
    status: "3 sites",
    pitch:
      "Three responsive website front ends, designed and built mobile-first with semantic HTML and CSS that stays easy to change.",
    points: [
      "Mobile-first layouts that hold up across screen sizes",
      "Semantic structure for accessibility and readability",
      "Maintainable CSS, organised for future updates",
    ],
    stack: ["HTML", "CSS", "Responsive design"],
    image: null,
    live: null,
    repo: null,
    visual: "browsers",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C++", "Python", "JavaScript"] },
  { group: "Web", items: ["HTML", "CSS", "JavaScript", "Responsive design"] },
  { group: "Data", items: ["MySQL", "Machine learning", "Jupyter Notebook"] },
  {
    group: "Core",
    items: ["Data structures & algorithms", "DBMS", "Operating systems", "Computer networks", "Cloud computing"],
  },
  {
    group: "Tools",
    items: ["GitHub", "VS Code", "PyCharm", "IntelliJ IDEA", "Photoshop", "SketchUp"],
  },
];

export const recognition = [
  {
    title: "Student Council",
    detail: "JECRC University, chosen after 3 interview rounds",
  },
  {
    title: "Google Cloud",
    detail: "Cloud Computing Foundations, Skills Boost",
  },
  {
    title: "Innov8 Hackathon",
    detail: "Participant",
  },
];

export const education = {
  school: "JECRC University, Jaipur",
  degree: "B.Tech in Computer Science and Engineering",
  years: "2023 to 2027",
  cgpa: "8.11",
};
