import { INotification } from "@/components/notification/Notification";
import { Notification } from "@/components/notification/index";
import * as styles from "@/styles/layout/_Contacts.module.scss";
import emailjs from "@emailjs/browser";
import { emailJS } from "@/config/emailJS";
import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const [notification, setNotification] = useState<INotification | null>(null);
  const form = useRef<HTMLFormElement | null>(null);
  const formContainerRef = useRef<HTMLDivElement | null>(null);

  const validateForm = (): string[] => {
    const errors: string[] = [];
    if (!form.current) return errors;

    const formData = new FormData(form.current);
    const name = formData.get("name")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const message = formData.get("message")?.toString().trim() || "";

    if (name.length < 2) {
      errors.push("Name must be at least 2 characters.");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push("Invalid email format. example@mail.com.");
    }
    if (message.length < 10) {
      errors.push("Message must be at least 10 characters.");
    }
    return errors;
  };

  const handleOnSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = validateForm();
    if (errors.length > 0) {
      setNotification({ message: errors.join(" "), type: "error" });
      return;
    }

    if (form.current) {
      emailjs
        .sendForm(emailJS.SERVICE_ID, emailJS.TEMPLATE_ID, form.current, {
          publicKey: emailJS.PUBLIC_KEY,
        })
        .then(
          () => {
            setNotification({
              message: "Email sent successfully!",
              type: "success",
            });
            form.current?.reset();
          },
          () => {
            setNotification({
              message: "Error sending email. Try again.",
              type: "error",
            });
            form.current?.reset();
          },
        );
    }
  };

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 5000);
    return () => clearTimeout(timer);
  }, [notification]);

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

    if (formContainerRef.current) {
      observer.observe(formContainerRef.current);
    }

    return () => {
      if (formContainerRef.current) {
        observer.unobserve(formContainerRef.current);
      }
    };
  }, []);

  return (
    <section id="contacts" className={`${styles.contacts} container section`}>
      <h2 className={styles.contacts__title}>Get in Touch</h2>

      <Notification
        notification={notification !== null}
        message={notification?.message || ""}
        type={notification?.type || "error"}
      />

      <div ref={formContainerRef}>
        <form ref={form} onSubmit={handleOnSubmit}>
          <label htmlFor="name">Name</label>
          <input required type="text" id="name" name="name" />

          <label htmlFor="email">Email</label>
          <input required type="email" id="email" name="email" />

          <label htmlFor="message">Message</label>
          <textarea required name="message" id="message"></textarea>

          <button className={styles.contacts__btn} type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
