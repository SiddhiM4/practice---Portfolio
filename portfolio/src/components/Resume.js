function Resume() {
  return (
    <section id="resume">
      <div className="container text-center">
        <h2>Resume</h2>
        <p className="mb-3">
          Download my resume to learn more about my background and experience.
        </p>
        <a
          href="/resume.pdf"
          download="Siddhi_Resume.pdf"
          className="btn btn-primary"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
export default Resume;
