const projects = [
  {
    title: 'Project 1',
    description: 'A cool project about web development.',
    link: '#'
  },
  {
    title: 'Project 2',
    description: 'Another awesome project.',
    link: '#'
  },
  {
    title: 'Project 3',
    description: 'A fun project with React.',
    link: '#'
  }
];


const Projects = () => (
  <main className="container py-5">
    <h1 className="display-5 fw-bold mb-4">My Projects</h1>
    <div className="row g-4">
      {projects.map((project, idx) => (
        <div key={idx} className="col-12 col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h2 className="card-title h5">{project.title}</h2>
              <p className="card-text">{project.description}</p>
              <a href={project.link} className="btn btn-primary">View Project</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </main>
);

export default Projects;
