function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-3 h-100">
              <h5 className="fw-bold">QR Generator</h5>
              <p>
                Generate QR codes instantly for links, text, or any information.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3 h-100">
              <h5 className="fw-bold">To-Do List App</h5>
              <p>
                A task manager app to add, update, and track daily tasks for
                better productivity.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3 h-100">
              <h5 className="fw-bold">Stopwatch</h5>
              <p>
                A simple stopwatch app to start, stop, and record lap times
                accurately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Projects;
