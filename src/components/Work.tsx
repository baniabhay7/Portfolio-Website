import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    name: "UttarakhandMatches",
    category: "Client Project · Matrimonial",
    overview:
      "Matrimonial platform built for a real-world Uttarakhand client, with secure authentication, user management, database operations, and Netlify Functions.",
    tech: "React · Supabase · PostgreSQL · Netlify",
    image: "/images/projects/uttarakhand-matches.svg",
  },
  {
    name: "E-Commerce Platform",
    category: "Full-Stack · E-Commerce",
    overview:
      "Full-stack store with product CRUD and a responsive React storefront. Built raw SQL queries on PostgreSQL without an ORM, with bot detection and token-bucket rate limiting via Arcjet.",
    tech: "PostgreSQL · Express · React · Node.js · Tailwind · Zustand · Arcjet",
    image: "/images/projects/ecommerce.svg",
  },
  {
    name: "AI Code Reviewer",
    category: "AI · Developer Tool",
    overview:
      "AI tool that reviews submitted code and suggests improvements for quality, security, and performance. Uses custom Gemini prompts with syntax-highlighted, Markdown results.",
    tech: "React · Node.js · Express · Google Gemini API",
    image: "/images/projects/ai-code-review.svg",
  },
  {
    name: "Real-Time Chat",
    category: "MERN · Real-Time",
    overview:
      "Real-time messaging app with online presence, JWT auth via HTTP-only cookies, and REST APIs for users, messages, and profiles. Images are stored on Cloudinary.",
    tech: "MongoDB · Express · React · Node.js · Socket.io · Cloudinary",
    image: "/images/projects/realtime-chat.svg",
  },
];

const Work = () => {
  useGSAP(() => {
    const getTranslateX = () => {
      const box = document.getElementsByClassName("work-box");
      const container = document.querySelector(".work-container");
      if (!box.length || !container) return 0;
      const rectLeft = container.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding =
        parseInt(window.getComputedStyle(box[0]).padding) / 2 || 0;
      return rect.width * box.length - (rectLeft + parentWidth) + padding;
    };

    let translateX = getTranslateX();
    let resizeTimer: number | undefined;

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        translateX = getTranslateX();
        ScrollTrigger.getById("work")?.refresh();
      }, 200);
    };

    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${Math.max(1, translateX)}`,
          scrub: 0.5,
          pin: true,
          pinSpacing: true,
          pinType: ScrollTrigger.isTouch ? "fixed" : "transform",
          invalidateOnRefresh: true,
          id: "work",
          onRefresh: () => {
            translateX = getTranslateX();
          },
        },
      })
      .to(".work-flex", { x: () => -translateX, ease: "none", duration: 1 });

    window.addEventListener("resize", handleResize);
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Overview</h4>
                <p>{project.overview}</p>
                <h4>Tech stack</h4>
                <p>{project.tech}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
