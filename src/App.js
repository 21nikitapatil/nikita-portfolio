import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import profile from "./images/prof.jpeg";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #020617, #020024)",
        color: "white",
        padding: "60px",
        fontFamily: "Arial",
      }}
    >
      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "80px",
        }}
      >
        <div style={{ maxWidth: "60%" }}>
          <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>
            Nikita Patil
          </h1>
          <p style={{ fontSize: "18px", color: "#cbd5f5" }}>
            Computer Science Student | AI/ML, DSA, OOPs, DBMS, SQL
          </p>
          <p style={{ marginTop: "20px", lineHeight: "1.6", color: "#e5e7eb" }}>
            Passionate Computer Science student with strong fundamentals in core
            computer science subjects and hands-on industry experience through
            software development internships and AI training.
          </p>
        </div>

        {/* PROFILE PHOTO */}
        <img
          src={profile}
          alt="Nikita Patil"
          style={{
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid #6366f1",
          }}
        />
      </motion.section>

      {/* ABOUT ME */}
      <section style={{ marginBottom: "60px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>About Me</h2>
        <p style={{ lineHeight: "1.8", color: "#e5e7eb" }}>
          I am a Computer Science student with a strong foundation in Artificial
          Intelligence, Machine Learning, Data Structures and Algorithms,
          Object-Oriented Programming, Database Management Systems, and SQL.
          <br /><br />
          I enjoy solving real-world problems using technology and continuously
          improving my technical skills through projects, internships, and
          industrial training.
        </p>
      </section>

      {/* PROJECTS */}
      <section style={{ marginBottom: "60px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Projects</h2>
        <ul style={{ lineHeight: "1.8", color: "#e5e7eb" }}>
          <li>
            <b>Image Sharpening System:</b> Developed an image processing solution
            to enhance image clarity and edge sharpness using filtering techniques,
            gaining hands-on experience in image processing.
          </li>
          <li>
            <b>Women Safety Analytics:</b> Designed an AI-based analytics system
            focusing on women safety by analyzing surveillance data and potential
            threat scenarios.
          </li>
          <li>
            <b>ReWear Community:</b> Built a community-driven platform to promote
            sustainable fashion by enabling users to share and exchange unused
            clothing items.
          </li>
        </ul>
      </section>

      {/* EXPERIENCE */}
      <section style={{ marginBottom: "60px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Experience</h2>
        <ul style={{ lineHeight: "1.8", color: "#e5e7eb" }}>
          <li>
            <b>Software Developer Intern – Capgemini:</b> Worked in a professional
            corporate environment, strengthening problem-solving and development
            practices.
          </li>
          <li>
            <b>Software Developer Intern – Sumago Infotech:</b> Contributed to
            application development and gained real-world project exposure.
          </li>
          <li>
            <b>Industrial Training – Intel (Generative AI):</b> Completed training
            on Generative AI and modern AI applications.
          </li>
        </ul>
      </section>

      {/* EDUCATION */}
      <section style={{ marginBottom: "60px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Education</h2>
        <ul style={{ lineHeight: "1.8", color: "#e5e7eb" }}>
          <li>
            <b>B.Tech – Computer Science & Business Systems:</b> Strong academic
            foundation in core computer science subjects.
          </li>
          <li>
            <b>Diploma – Computer Science:</b> Built solid fundamentals in
            programming and databases.
          </li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid #334155",
          paddingTop: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p>© 2026 Nikita Patil</p>

        {/* SOCIAL LINKS */}
        <div style={{ display: "flex", gap: "20px" }}>
          <a
            href="https://github.com/21nikitapatil"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white" }}
          >
            <Github />
          </a>

          <a
            href="https://www.linkedin.com/in/nikita-patil-53032b293/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white" }}
          >
            <Linkedin />
          </a>

          <a
            href="mailto:patilnikita2345@gmail.com"
            style={{ color: "white" }}
          >
            <Mail />
          </a>
        </div>
      </footer>
    </div>
  );
}
