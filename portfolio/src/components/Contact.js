function Contact() {
  return (
    <section id="contact" className="bg-light">
      <div className="container">
        <h2 className="text-center">Contact Me</h2>
        <form className="mx-auto" style={{ maxWidth: "500px" }}>
          <input type="text" className="form-control mb-3" placeholder="Your Name" />
          <input type="email" className="form-control mb-3" placeholder="Your Email" />
          <textarea className="form-control mb-3" rows="4" placeholder="Your Message"></textarea>
          <button type="submit" className="btn btn-primary w-100">Send</button>
        </form>
      </div>
    </section>
  );
}
export default Contact;
