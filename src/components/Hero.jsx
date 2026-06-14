import { useState, useEffect } from 'react';

const roles = ['Full Stack Developer', 'Backend Engineer', 'Java & Spring Specialist'];

function Hero() {
  const [roleText, setRoleText] = useState('');
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    let isMounted = true;
    let currentRoleIdx = 0;

    const runTypewriter = async () => {
      // Delay initial start
      await new Promise(resolve => setTimeout(resolve, 800));
      if (!isMounted) return;

      // Show skills row after initial delay
      setTimeout(() => {
        if (isMounted) setSkillsVisible(true);
      }, 400); // 800ms + 400ms = 1200ms

      while (isMounted) {
        const fullText = roles[currentRoleIdx];

        // 1. Type characters
        for (let i = 0; i <= fullText.length; i++) {
          if (!isMounted) return;
          setRoleText(fullText.slice(0, i));
          await new Promise(resolve => setTimeout(resolve, 55));
        }

        // 2. Pause on complete string
        await new Promise(resolve => setTimeout(resolve, 2000));
        if (!isMounted) return;

        // 3. Erase characters
        for (let i = fullText.length; i >= 0; i--) {
          if (!isMounted) return;
          setRoleText(fullText.slice(0, i));
          await new Promise(resolve => setTimeout(resolve, 35));
        }

        // 4. Move to next role in cycle
        currentRoleIdx = (currentRoleIdx + 1) % roles.length;
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    };

    runTypewriter();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <div className="hero-columns">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <span className="tag">Open to work</span>
              <span className="tag-dot"></span>
            </div>

            <div className="terminal-block">
              <div className="terminal-header">
                <span className="t-dot" style={{ background: '#ff5f56' }}></span>
                <span className="t-dot" style={{ background: '#ffbd2e' }}></span>
                <span className="t-dot" style={{ background: '#27c93f' }}></span>
                <span className="t-title">yash@dev:~$</span>
              </div>
              <div className="terminal-body">
                <p className="t-line"><span className="t-prompt">$</span> whoami</p>
                <h1 className="t-output" id="typedName">Yash Gupta</h1>
                <p className="t-line"><span className="t-prompt">$</span> cat role.txt</p>
                <h2 className="t-output t-role" id="typedRole">{roleText}</h2>
                <p className="t-line"><span className="t-prompt">$</span> ls skills/</p>
                <div className={`t-skills ${skillsVisible ? 'visible' : ''}`} id="skillsRow">
                  <span>Java</span><span>Spring Boot</span><span>React</span>
                  <span>Kafka</span><span>Docker</span><span>MySQL</span>
                  <span>Node.js</span><span>Microservices</span>
                </div>
              </div>
            </div>

            <div className="hero-cta">
              <a href="#projects" className="btn-primary">View Work</a>
              <a href="#contact" className="btn-ghost">Get in touch</a>
              <a href="https://github.com/Yzxh7" target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="GitHub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/yzxh7/" target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-profile fade-up">
              <div className="profile-photo-container">
                <img src="/images/profile.jpeg" alt="Yash Gupta" className="profile-photo" id="profilePic" />
                <div className="profile-glow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">scroll<span className="scroll-line"></span></div>
    </section>
  );
}

export default Hero;
