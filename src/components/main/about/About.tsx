import Codewars from "@/assets/codewars.svg";
import EnvelopeIcon from "@/assets/icons/envelope.svg";
import GithubIcon from "@/assets/icons/github.svg";
import LinkedinIcon from "@/assets/icons/linkedin.svg";
import RegisteredIcon from "@/assets/icons/registered.svg";
import TelegramIcon from "@/assets/icons/telegram.svg";
import * as styles from "@/styles/layout/_About.module.scss";
import { useEffect, useState } from "react";
export const About = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (window.innerWidth <= 768) {
      return;
    }
    setAnimate(true);
  }, []);
  return (
    <section
      id="about"
      className={`${styles.about} container section ${
        animate ? styles.animate : ""
      }`}
    >
      <div className={styles.about__describe}>
        <h1 className={styles.about__title}>Frontend Developer</h1>
        <div className={styles.about__wrapper}>
          <p className={styles.about__text}>
            I am actively involved in web development, constantly striving to
            improve my skills. I am communicative and open to learning, eager to
            contribute to real-world projects and collaborate effectively within
            a team. Building digital experiences with modern technologies.
            Focused on creating elegant solutions to complex problems. Rank on
            Codewars 5 kyu.
          </p>
        </div>
      </div>

      <div className={styles.about__links}>
        <a
          className={styles["about__links-item"]}
          target="_blank"
          href="https://github.com/IgorPanasik"
          aria-label="Link for Github"
          rel="noopener noreferrer"
        >
          <GithubIcon className={styles.icon} />
        </a>
        <a
          className={styles["about__links-item"]}
          target="_blank"
          href="https://www.linkedin.com/in/igor-panasik-351174252/"
          rel="noopener noreferrer"
          aria-label="Link for Linkedin"
        >
          <LinkedinIcon className={styles.icon} />
        </a>
        <a
          className={styles["about__links-item"]}
          target="_blank"
          href="mailto:panasik.igor.com@gmail.com"
          rel="noopener noreferrer"
          aria-label="Link for Google e-mail"
        >
          <EnvelopeIcon className={styles.icon} />
        </a>
        <a
          className={styles["about__links-item"]}
          target="_blank"
          href="https://rabota.by/resume/5263589dff0db379b40039ed1f75396b4e5048"
          rel="noopener noreferrer"
          aria-label="Link for Rabota.by"
        >
          <RegisteredIcon className={styles.icon} />
        </a>
        <a
          className={styles["about__links-item"]}
          target="_blank"
          href="tg://resolve?domain=The_ManWhoLaughs"
          rel="noopener noreferrer"
          aria-label="Link for Telegram"
        >
          <TelegramIcon className={styles.icon} />
        </a>
        <a
          className={styles["about__links-item"]}
          target="_blank"
          href="https://www.codewars.com/users/IgorPanasik"
          rel="noopener noreferrer"
          aria-label="Link for CodeWars"
        >
          <Codewars className={styles.codewars} />
        </a>
      </div>
    </section>
  );
};
