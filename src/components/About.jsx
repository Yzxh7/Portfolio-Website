function About() {
  return (
    <section id="about" className="about reveal">
      <div className="section-inner">
        <p className="section-tag">// about</p>
        <div className="about-grid">
          <div className="about-left">
            <h2>Building systems<br /><em>that scale.</em></h2>
            <p>I'm a software developer with a PG-DAC from CDAC SunBeam, Pune and a B.Tech in Computer Science. My focus is backend systems — clean architecture, distributed services, and APIs that don't break under load.</p>
            <p>I've shipped production features during my internship at Priyam Innovations, built microservices platforms from scratch, and I'm genuinely excited about the craft of software engineering.</p>
            <p>Ex-Cricket Captain (U19 Regional). I bring the same team-first mindset to code reviews as I did to the pitch.</p>
          </div>
          <div className="about-right">
            <div className="stat-row">
              <div className="stat">
                <span className="stat-num">CDAC</span>
                <span className="stat-label">PG-DAC Certified</span>
              </div>
              <div className="stat">
                <span className="stat-num">B.Tech</span>
                <span className="stat-label">Computer Science</span>
              </div>
              <div className="stat">
                <span className="stat-num">3+</span>
                <span className="stat-label">Production projects</span>
              </div>
            </div>
            <div className="tech-grid">
              <div className="tech-col">
                <p className="tech-cat">Backend</p>
                <ul>
                  <li>Java / Spring Boot</li>
                  <li>Node.js / Express</li>
                  <li>J2EE</li>
                  <li>REST APIs</li>
                </ul>
              </div>
              <div className="tech-col">
                <p className="tech-cat">Infrastructure</p>
                <ul>
                  <li>Docker</li>
                  <li>Kafka / RabbitMQ</li>
                  <li>MySQL / MongoDB</li>
                  <li>Git / GitHub</li>
                </ul>
              </div>
              <div className="tech-col">
                <p className="tech-cat">Frontend</p>
                <ul>
                  <li>React.js</li>
                  <li>NestJS</li>
                  <li>Tailwind CSS</li>
                  <li>JWT / RBAC</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
