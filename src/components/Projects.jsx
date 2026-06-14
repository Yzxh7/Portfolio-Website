const projectsData = [
  {
    num: '01',
    year: '2025',
    title: 'Employee Task Management System',
    link: 'https://github.com/ritesh-dwivedii/Employee-Task-Managment-System.git',
    description: 'Distributed task management platform built on a microservices architecture. Features JWT authentication, real-time messaging via Kafka/RabbitMQ, and containerized deployment with Docker. Designed for horizontal scalability.',
    tags: ['Java', 'Spring Boot', 'Kafka', 'RabbitMQ', 'MySQL', 'React.js', 'Docker', 'Microservices']
  },
  {
    num: '02',
    year: '2026',
    title: 'Order Fulfillment Review Tool',
    link: 'https://github.com/Yzxh7/Order-Fulfillment-Review-Tool.git',
    description: 'Full-stack operations tool deployed on Render (backend) and Vercel (frontend). Queue-style review interface with bulk-resolve functionality, CSV/PDF export, and plain-English status translation. Built and shipped end-to-end.',
    tags: ['FastAPI', 'SQLite', 'React', 'Vite', 'Python', 'Vercel', 'Render']
  },
  {
    num: '03',
    year: '2023',
    title: 'Online Car Rental System',
    link: 'https://github.com/Yzxh7/Online-Car-Rental-System.git',
    description: 'Enterprise-grade vehicle rental platform built on J2EE. Handles booking lifecycle, fleet management, and customer account workflows with a relational MySQL backend. Clean MVC architecture with servlet-based routing.',
    tags: ['J2EE', 'Servlets', 'JSP', 'MySQL', 'MVC']
  }
];

function Projects() {
  return (
    <section id="projects" className="projects reveal">
      <div className="section-inner">
        <p className="section-tag">// selected work</p>
        <h2 className="section-heading">Projects</h2>

        <div className="project-list">
          {projectsData.map((project, index) => (
            <article key={index} className="project-item reveal-item">
              <div className="project-meta">
                <span className="proj-num">{project.num}</span>
                <span className="proj-year">{project.year}</span>
              </div>
              <div className="project-content">
                <div className="project-top">
                  <h3>{project.title}</h3>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="proj-link" 
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M7 17L17 7M17 7H7M17 7v10"/>
                    </svg>
                  </a>
                </div>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
