// All copy and every URL below are carried over unchanged from the original portfolio.

export const profile = {
  name: "Yashvardhan Singh Kothari",
  resume:
    "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/resume/Yashvardhan_Kothari_Resume.pdf",
  resumeName: "Yashvardhan_Kothari_Resume.pdf",
  github: "https://github.com/yashvskothari",
  linkedin: "https://linkedin.com/in/yashvardhansinghkothari",
  email: "mailto:yashkotjpr@gmail.com",
  photo:
    "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/profile.png",
};

export const roles = [
  "Power BI Developer",
  "Frontend Developer",
  "Data Analyst",
  "AI Enthusiast",
  "Problem Solver",
];

export const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;

export const skills = [
  { name: "HTML5", level: 90 },
  { name: "CSS3", level: 60 },
  { name: "JavaScript(ES6+)", level: 75 },
  { name: "React", level: 70 },
  { name: "Node.js", level: 40 },
  { name: "Express.js", level: 42 },
  { name: "Version Control", level: 74 },
  { name: "Power BI", level: 80 },
  { name: "SQL", level: 55 },
  { name: "C/C++", level: 70 },
];

export interface Project {
  title: string;
  desc: string;
  img: string;
  alt: string;
  live?: string;
  repo: string;
}

export const projects: Project[] = [
  {
    title: "Python based AI chatbot",
    desc: "Interactive AI chatbot built using Groq API key.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/python_chatbot.png",
    alt: "Python based AI chatbot screenshot",
    live: "https://fluxai-chat.vercel.app/",
    repo: "https://github.com/yashvskothari/Python-ChatBot.git",
  },
  {
    title: "CampusConnect",
    desc: "A full-stack student gig marketplace that connects students with part-time jobs, freelance opportunities, internships, and campus services through secure authentication, real-time applications, and a modern, responsive user experience.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/campus-connect.png",
    alt: "CampusConnect website screenshot",
    live: "https://campus-connect-free.vercel.app/",
    repo: "https://github.com/yashvskothari/CampusConnect.git",
  },
  {
    title: "Eternal Bharat",
    desc: "An educational website exploring the warriors, kingdoms, battles, and heritage of Bharat.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/Eternal-bharat.png",
    alt: "Eternal Bharat educational website screenshot",
    live: "https://Eternal-Bharat.vercel.app/",
    repo: "https://github.com/yashvskothari/Eternal-Bharat.git",
  },
  {
    title: "Sudoku Yokozuna",
    desc: "An educational website exploring the warriors, kingdoms, battles, and heritage of Bharat.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/sudoku.png",
    alt: "Sudoku website screenshot",
    live: "https://sudoku-yokozuna.vercel.app/",
    repo: "https://github.com/yashvskothari/sudoku-pro.git",
  },
  {
    title: "Spotify Dashboard",
    desc: "Interactive Power BI dashboard for Spotify analytics.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/spotify.png",
    alt: "Spotify analytics dashboard screenshot",
    repo: "https://github.com/yashvskothari/Spotify_Dashboard.git",
  },
  {
    title: "Blinkit Dashboard",
    desc: "Business Intelligence dashboard using Power BI.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/blinkit.png",
    alt: "Blinkit business intelligence dashboard screenshot",
    repo: "https://github.com/yashvskothari/Blinkit_Dashboard_PowerBI.git",
  },
  {
    title: "Country Comparison Dashboard",
    desc: "Compare six countries using interactive visuals.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/country_comparision.png",
    alt: "Country comparison dashboard screenshot",
    repo: "https://github.com/yashvskothari/country_comparision_Dashboard.git",
  },
  {
    title: "Loan Analysis Dashboard",
    desc: "SQL + Power BI analytics dashboard.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/loan_analysis.png",
    alt: "Loan analysis dashboard screenshot",
    repo: "https://github.com/yashvskothari/Loan_Analysis_Dashboard.git",
  },
  {
    title: "Personal Portfolio Website",
    desc: "A modern, responsive portfolio website to showcase my projects and technical journey.",
    img: "https://cdn.jsdelivr.net/gh/yashvskothari/Portfolio-assets/images/portfolio.png",
    alt: "Personal portfolio website screenshot",
    live: "https://portfolio-yashvardhan-kothari.vercel.app/",
    repo: "https://github.com/yashvskothari/Portfolio.git",
  },
];

export const education = [
  {
    title: "Bachelor's Degree",
    lines: ["B.Tech in Computer Science and Engineering", "JECRC University (2024-2028)"],
  },
  {
    title: "Higher Secondary Education",
    lines: ["84.00 %", "HSC (CBSE)", "Maheshwari Public School (2023)"],
  },
  {
    title: "Secondary Education",
    lines: ["93.50 %", "SSC (CBSE)", "Maheshwari Public School (2021)"],
  },
];
