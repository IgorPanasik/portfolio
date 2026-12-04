import ArrowUpIcon from "@/assets/icons/arrow-up.svg";
import GithubIcon from "@/assets/icons/github.svg";
import GlobeIcon from "@/assets/icons/globe.svg";
import TagsIcon from "@/assets/icons/tags.svg";
import { projects } from "@/services/projects";
import * as styles from "@/styles/layout/_Projects.module.scss";
import { useEffect, useRef, useState } from "react";

export default function Projects() {
  const [visibleProjects, setVisibleProjects] = useState(9);

  const projectRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (window.innerWidth <= 768) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          } else {
            entry.target.classList.remove(styles.visible);
          }
        });
      },
      { threshold: 0.1 },
    );

    projectRefs.current.forEach((project) => {
      if (project) observer.observe(project);
    });

    return () => {
      projectRefs.current.forEach((project) => {
        if (project) observer.unobserve(project);
      });
    };
  }, [visibleProjects]);

  const showMoreProjects = () => {
    const firstListItem = projectRefs.current[0];

    if (visibleProjects >= projects.length) {
      setVisibleProjects(9);
      setTimeout(() => {
        if (firstListItem) {
          const topPosition = firstListItem.offsetTop - 100;
          window.scrollTo({ top: topPosition, behavior: "smooth" });
        }
      }, 0);
    } else {
      setVisibleProjects((prevCount) => prevCount + 9);
    }
  };

  return (
    <section id="projects" className={`${styles.projects} container section`}>
      <div className={styles.projects__content}>
        <h2 className={styles.projects__title}>Projects</h2>

        <ul className={styles.projects__list}>
          {projects.slice(0, visibleProjects).map((project, index) => (
            <li
              key={project.id}
              className={`${styles["projects__list-item"]}`}
              ref={(el) => {
                projectRefs.current[index] = el;
              }}
            >
              <img
                src={project.img}
                alt={project.title}
                loading="lazy"
                decoding="async"
              />
              <h3 className={styles.projects__subtitle}>{project.title}</h3>
              <p className={styles.projects__desc}>{project.desc}</p>

              <div className={styles.projects__bottom}>
                <ul className={styles["projects__list-tools"]}>
                  {project.tools.map((tool, i) => (
                    <li key={i}>
                      <TagsIcon className={styles.icon} />
                      {tool}
                    </li>
                  ))}
                </ul>
                <div className={styles.projects__links}>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} site`}
                    >
                      <GlobeIcon className={styles.icon} />
                      Site
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} source code`}
                    >
                      <GithubIcon className={styles.icon} />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={showMoreProjects}
          className={styles.projects__button}
        >
          {visibleProjects >= projects.length && (
            <ArrowUpIcon className={styles.icon} />
          )}
          {visibleProjects >= projects.length ? "To Up" : "Load More"}
        </button>
      </div>
    </section>
  );
}
