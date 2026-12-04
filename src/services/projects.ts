import { uuid } from "@/utils/uuid";
import Battleship from "@/assets/images/battleship.webp";
import Blog from "@/assets/images/blog-site.webp";
import Calculate from "@/assets/images/calc.webp";
import Converter from "@/assets/images/CC.webp";
import ContactApi from "@/assets/images/ContactApi.webp";
import Drum from "@/assets/images/drum.webp";
import EtchASketch from "@/assets/images/etch-a-sketch.webp";
import Flower from "@/assets/images/flower.webp";
import Music from "@/assets/images/music-player.webp";
import Pomodoro from "@/assets/images/pomodoro.webp";
import Quote from "@/assets/images/quote.webp";
import Hosting from "@/assets/images/raid.webp";
import rti from "@/assets/images/rti.png";
import Rti24 from "@/assets/images/rti24.webp";
import Stopwatch from "@/assets/images/stopwatch.webp";
import Todo from "@/assets/images/todo.webp";
import Travel from "@/assets/images/travel.webp";
import Travia from "@/assets/images/travia.webp";
import Weather from "@/assets/images/weather-site.webp";

type Tools = string[];

interface IProjects {
  id: string;
  title: string;
  img: string;
  desc: string;
  tools: Tools;
  link?: string;
  repo?: string;
}

export const projects: IProjects[] = [
  {
    id: uuid(),
    title: "Contact Management System.",
    img: ContactApi,
    desc: 'Full-stack CRUD application for managing contacts.Full-stack CRUD app built with C#, ASP.NET Core Web API, EF Core, and Vanilla JS. Features modular architecture, client/server validation, DTO pattern, and a responsive Bootstrap UI. Created to explore the .NET ecosystem beyond frontend. Note: Run locally with "dotnet run" (see README)',
    tools: [
      "C#",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "SQLite",
      "JavaScript (ES6+)",
      "Bootstrap 5",
    ],
    repo: "https://github.com/IgorPanasik/contacts-crud-app",
  },

  {
    id: uuid(),
    title: "Astra Funeral Home",
    img: Rti24,
    desc: "Optimized commercial landing page. Bilingual, cross-browser, and cross-platform compatible with full deployment.",
    tools: ["HTML", "CSS", "JavaScript", "emailJS", "postCSS", "BEM", "Vite"],
    link: "https://rti24.by",
  },

  {
    id: uuid(),
    title: "Battleship Game — Vanilla JS Architecture & UI Showcase",
    img: Battleship,
    desc: "A classic tactical naval combat game built from scratch using Modern JavaScript (ES6+), CSS3, and HTML5. This project was developed as a comprehensive educational capstone, transitioning from a single-file application into a highly decoupled, modular enterprise-grade architecture.This implementation was built as part of the JavaScript path from The Odin Project curriculum. Original Lesson Specification: The Odin Project - Battleship",
    tools: ["HTML", "css", "JavaScript", "babel", "jest", "webpack", "eslint"],
    link: "https://igorpanasik.github.io/battleship-odin/",
    repo: "https://github.com/IgorPanasik/battleship-odin",
  },

  {
    id: uuid(),
    title: "Ritual Transport International",
    img: rti,
    desc: "Modern and simple, beautiful Multilanguages website a funeral services. Full Responsive.",
    tools: ["HTML", "css", "JavaScript", "emailJS", "postCSS", "vite"],
    link: "https://rtillc.by/",
  },

  {
    id: uuid(),
    title: "The Weather",
    img: Weather,
    desc: "Modern weather application. with geolocation and the ability to find out the weather for 5 days. Full Responsive.",
    tools: ["React.js", "Scss", "Vite", "Third-party APIs"],
    link: "https://igorpanasik.github.io/weather-app-react.js/",
    repo: "https://github.com/IgorPanasik/weather-app-react.js",
  },

  {
    id: uuid(),
    title: "The Currency Converter",
    img: Converter,
    desc: "Modern and simple the Currency Converter using APIs as well as various preferred style libraries. Full Responsive.",
    tools: [
      "React.js",
      "Tailwindcss",
      "Vite",
      "Third-party APIs",
      "TypeScript",
      "Zod",
    ],
    link: "https://igorpanasik.github.io/currency-converter-react.js/",
    repo: "https://github.com/IgorPanasik/currency-converter-react.js",
  },

  {
    id: uuid(),
    title: "The Modern ToDo",
    img: Todo,
    desc: "This project provides a clean and user-friendly interface for managing your tasks, enhanced with smooth animations for a delightful user experience. Full Responsive.",
    tools: ["Webpack", "SWC", "React", "TS", "PostCss", "Scss"],
    link: "https://igorpanasik.github.io/modern-todo-list/",
    repo: "https://github.com/IgorPanasik/modern-todo-list",
  },

  {
    id: uuid(),
    title: "Etch-A-Sketch",
    img: EtchASketch,
    desc: "Interactive drawing app built with HTML, CSS, and JavaScript. Hover to draw on a 16x16 grid, resize the grid up to 100x100, and reset the canvas. Random RGB colors and progressive darkening.",
    tools: ["HTML", "CSS", "JavaScript"],
    link: "https://igorpanasik.github.io/Etch-A-Sketch-odin/",
    repo: "https://github.com/IgorPanasik/Etch-A-Sketch-odin",
  },

  {
    id: uuid(),
    title: "The Stopwatch App",
    img: Stopwatch,
    desc: "Modern and simple stopwatch application, intuitive and fully responsive.",
    tools: ["React.js", "Scss", "Vite"],
    link: "https://igorpanasik.github.io/stopwatch-react.js/",
    repo: "https://github.com/IgorPanasik/stopwatch-react.js",
  },

  {
    id: uuid(),
    title: "The Pomodoro Timer",
    img: Pomodoro,
    desc: "Modern Pomodoro timer application, with the ability to change the mode and with a sound signal. Full Responsive.",
    tools: ["React.js", "Scss", "Vite"],
    link: "https://igorpanasik.github.io/pomodoro-timer-react.js/",
    repo: "https://github.com/IgorPanasik/pomodoro-timer-react.js",
  },

  {
    id: uuid(),
    title: "The Drum Machine",
    img: Drum,
    desc: "Modern, exciting drum machine with different melodies and settings. Full Responsive.",
    tools: ["React.js", "Scss", "Vite"],
    link: "https://igorpanasik.github.io/drum-machine-react.js/",
    repo: "https://github.com/IgorPanasik/drum-machine-react.js",
  },

  {
    id: uuid(),
    title: "The Music App",
    img: Music,
    desc: "A modern and simple application for listening to music, intuitive and fully responsive.",
    tools: ["React.js", "Scss", "Vite"],
    link: "https://igorpanasik.github.io/music-player-react.js/",
    repo: "https://github.com/IgorPanasik/music-player-react.js",
  },

  {
    id: uuid(),
    title: "The Blog",
    img: Blog,
    desc: "A fullstack website is analogous to a blog, which has a database of users as well as their articles. Full Responsive.",
    tools: [
      "MongoDb",
      "Firebase",
      "Node.js",
      "Vite",
      "Netlify",
      "Express.js",
      "React.js",
      "Scss",
    ],
    link: "https://blog-app-panasik-igor.netlify.app/",
    repo: "https://github.com/IgorPanasik/blog-app",
  },

  {
    id: uuid(),
    title: "The Random Quote App",
    img: Quote,
    desc: "Modern and simple random quote app, intuitive and fully responsive.",
    tools: ["React.js", "Scss", "Vite"],
    link: "https://igorpanasik.github.io/random-quote-machine-react.js/",
    repo: "https://github.com/IgorPanasik/random-quote-machine-react.js",
  },

  {
    id: uuid(),
    title: "The Calculate App",
    img: Calculate,
    desc: "Modern and simple calculator application, intuitive and fully responsive.",
    tools: ["React.js", "Scss", "Vite"],
    link: "https://igorpanasik.github.io/calculator-react.js/",
    repo: "https://github.com/IgorPanasik/calculator-react.js",
  },

  {
    id: uuid(),
    title: "The Raid Hosting",
    img: Hosting,
    desc: "Modern and simple, beautiful website for game hosting. Full Responsive.",
    tools: ["HTML", "Scss", "JavaScript"],
    link: "https://igorpanasik.github.io/raidHostGame/",
    repo: "https://github.com/IgorPanasik/raidHostGame",
  },

  {
    id: uuid(),
    title: "The Travel Website",
    img: Travia,
    desc: "Modern and simple, beautiful Multipages website for Travel. Full Responsive.",
    tools: ["HTML", "Scss", "JavaScript"],
    link: "https://igorpanasik.github.io/MultipagesTravelWebsite/pages/destinations.html",
    repo: "https://github.com/IgorPanasik/MultipagesTravelWebsite",
  },

  {
    id: uuid(),
    title: "The Travel Blog",
    img: Travel,
    desc: "Modern and simple, beautiful Multipages website for Travel. Full Responsive.",
    tools: ["HTML", "Scss", "JavaScript"],
    link: "https://igorpanasik.github.io/Travel/",
    repo: "https://github.com/IgorPanasik/Travel",
  },

  {
    id: uuid(),
    title: "The Flower Shop",
    img: Flower,
    desc: "Modern and simple, beautiful Multipages website a Flower shop. Full Responsive.",
    tools: ["HTML", "Scss", "JavaScript"],
    link: "https://igorpanasik.github.io/FlowerShop/",
    repo: "https://github.com/IgorPanasik/FlowerShop",
  },
];
