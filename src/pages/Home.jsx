const Home = () => (
  <main className="container py-5">
    <div className="row justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="col-12 col-md-10 col-lg-8 text-center">
        <h1 className="display-3 fw-bold mb-3">Welcome to My Portfolio</h1>
        <p className="lead mb-4">Hi! I am a passionate developer. Explore my projects, learn more about me, or get in touch!</p>
        <div className="d-flex justify-content-center gap-3 mt-4">
          <a href="/projects" className="btn btn-primary btn-lg">View Projects</a>
          <a href="/about" className="btn btn-outline-primary btn-lg">About Me</a>
          <a href="/contact" className="btn btn-outline-secondary btn-lg">Contact</a>
        </div>
      </div>
    </div>
  </main>
);

export default Home;
