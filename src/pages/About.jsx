import './About.css';

const About = () => (
  <main className="about-main container py-5">
    <h1 className="display-4 fw-bold">About Me</h1>
    <section className="mt-4">
      <p className="lead">Hello! My name is [Khairunnisa Ghina Nashirah]. I am a web developer with a passion for building beautiful and functional web applications. I love learning new technologies and collaborating on exciting projects.</p>
      <ul className="list-group list-group-flush mt-4">
        <li className="list-group-item"><strong>Location:</strong> [Depok]</li>
        <li className="list-group-item"><strong>Skills:</strong> React, JavaScript, CSS, HTML</li>
        <li className="list-group-item"><strong>Hobbies:</strong> Coding, Reading, Traveling</li>
      </ul>
    </section>
  </main>
);

export default About;
