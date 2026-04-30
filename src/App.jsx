import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="flex justify-between items-center py-4 border-neon border-b-0" style={{ borderBottom: '1px solid var(--green)' }}>
      <div className="p-4 font-bold text-xl">{'>'} PRASAD_DEV</div>
      
      <div className="md-flex hidden p-4 cursor-pointer text-xl" onClick={() => setIsOpen(!isOpen)}>
        [≡]
      </div>
      
      <ul className="flex gap-4 p-4 md-hidden" style={{ listStyle: 'none' }}>
        <li><a href="#services" className="hover:text-white">01_SERVICES</a></li>
        <li><a href="#projects" className="hover:text-white">02_PROJECTS</a></li>
        <li><a href="#experience" className="hover:text-white">03_EXPERIENCE</a></li>
        <li><a href="#stack" className="hover:text-white">04_STACK</a></li>
        <li><a href="#contact" className="hover:text-white">05_CONTACT</a></li>
      </ul>
      <div className="p-4 md-hidden">
        <a href="#contact" className="btn hard-shadow">EXECUTE_PROJECT.EXE</a>
      </div>

      {isOpen && (
        <div className="mobile-nav-menu">
          <div className="flex justify-between items-center mb-8">
            <div className="font-bold text-xl">{'>'} PRASAD_DEV</div>
            <div className="cursor-pointer text-xl" onClick={() => setIsOpen(false)}>[X]</div>
          </div>
          <ul className="flex col gap-8 text-xl" style={{ listStyle: 'none' }}>
            <li><a href="#services" onClick={() => setIsOpen(false)}>{'>'} 01_SERVICES</a></li>
            <li><a href="#projects" onClick={() => setIsOpen(false)}>{'>'} 02_PROJECTS</a></li>
            <li><a href="#experience" onClick={() => setIsOpen(false)}>{'>'} 03_EXPERIENCE</a></li>
            <li><a href="#stack" onClick={() => setIsOpen(false)}>{'>'} 04_STACK</a></li>
            <li><a href="#contact" onClick={() => setIsOpen(false)}>{'>'} 05_CONTACT</a></li>
          </ul>
          <div className="mt-auto pt-8">
             <a href="#contact" className="btn hard-shadow w-full text-center" onClick={() => setIsOpen(false)}>EXECUTE_PROJECT.EXE</a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="py-16 my-8 border-neon p-8 hard-shadow terminal-box flex col">
    <div className="mb-4" style={{ color: '#00FF00' }}>● STATUS: AVAILABLE_FOR_WORK</div>
    <h1 className="hero-title">
      BUILD.<br/>
      DEPLOY.<br/>
      SCALE.
    </h1>
    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
      FULL STACK SYSTEMS<br className="md-hidden" />
      ENGINEERED FOR REAL-WORLD APPLICATIONS.
    </h2>
    <p style={{ maxWidth: '800px', marginBottom: '2rem', lineHeight: '1.6' }}>
      Full Stack Developer specializing in React.js, Node.js, and scalable backend systems.<br className="md-hidden" />
      Experienced in building production-ready applications including ride-sharing platforms,<br className="md-hidden" />
      AI-based systems, and full-stack web solutions.
    </p>
    <div className="p-4 border-neon inline-block md-w-full md-text-center" style={{ backgroundColor: 'var(--bg)' }}>
      {'>'} CGPA: 8.43 | FULL STACK CERTIFIED | PUNE, INDIA
    </div>
  </section>
);

const fullLogs = [
  '> initializing_prasad.dev ...',
  '> loading_modules ...',
  '> react.js .......... OK',
  '> node.js ........... OK',
  '> mongodb ........... OK',
  '> docker ............ OK',
  '> aws_basics ........ OK',
  '> loading_projects ...',
  '> saarathi_app ...... ACTIVE',
  '> printmax_system ... ACTIVE',
  '> freedom_game ...... DEPLOYED',
  '> system_ready',
  '> awaiting_client_input_'
];

const TerminalLog = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < fullLogs.length) {
        setLogs(fullLogs.slice(0, currentLog + 1));
        currentLog++;
      } else {
        clearInterval(interval);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="mb-16">
      <div className="terminal-box mobile-scroll border-neon hard-shadow" style={{ minHeight: '300px' }}>
        <div style={{ display: 'flex', gap: '5px', marginBottom: '15px' }}>
          <div style={{width: 10, height: 10, backgroundColor: 'red'}}></div>
          <div style={{width: 10, height: 10, backgroundColor: 'yellow'}}></div>
          <div style={{width: 10, height: 10, backgroundColor: 'green'}}></div>
        </div>
        {logs.map((log, index) => {
          const isLast = index === logs.length - 1;
          const showCursor = isLast && log.includes('awaiting');
          return (
            <div key={index} className="mb-2">
              {log}{showCursor ? <span className="blink">█</span> : ''}
            </div>
          );
        })}
        {logs.length === 0 && <span className="blink">█</span>}
      </div>
    </section>
  );
};

const DataBar = () => (
  <section className="grid grid-cols-4 md-grid-cols-2 sm-grid-cols-1 gap-4 p-8 border-neon mb-16 hard-shadow">
    <div className="text-center p-4">
      <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>3+</div>
      <div>PROJECTS_BUILT</div>
    </div>
    <div className="text-center p-4">
      <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>3</div>
      <div>INTERNSHIPS</div>
    </div>
    <div className="text-center p-4">
      <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>10+</div>
      <div>TECH_STACKS</div>
    </div>
    <div className="text-center p-4">
      <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{'<'}24H</div>
      <div>RESPONSE_TIME</div>
    </div>
  </section>
);

const ServicesGrid = () => {
  const services = [
    { id: '01', title: 'FRONTEND_SYSTEMS', items: ['React.js UI Development', 'Responsive & optimized interfaces', 'Tailwind / Bootstrap styling'] },
    { id: '02', title: 'BACKEND_SYSTEMS', items: ['Node.js + Express APIs', 'Authentication systems', 'MongoDB / PostgreSQL'] },
    { id: '03', title: 'FULL_STACK_SOLUTIONS', items: ['End-to-end app development', 'Deployment & hosting', 'Performance optimization'] },
    { id: '04', title: 'API & INTEGRATION', items: ['REST API integration', 'Postman testing', 'Real-time data handling'] },
    { id: '05', title: 'CLOUD & DEVOPS', items: ['Docker basics', 'AWS fundamentals', 'Deployment pipelines'] },
    { id: '06', title: 'SYSTEM DESIGN', items: ['Database schema design', 'Scalable architecture', 'Role-based access systems'] },
  ];

  return (
    <section id="services" className="mb-24">
      <h2 className="section-title">{'['} SERVICES {']'}</h2>
      <div className="grid grid-cols-3 lg-grid-cols-2 md-grid-cols-1 gap-4">
        {services.map(s => (
          <div key={s.id} className="border-neon p-8 hard-shadow terminal-box hover:bg-green hover:text-black transition-colors group" style={{ transition: 'all 0.2s' }}>
            <div className="mb-4" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{s.id} — {s.title}</div>
            <ul style={{ listStyleType: 'square', paddingLeft: '20px' }}>
              {s.items.map((item, i) => <li key={i} className="mb-2">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'SAARTHI (Ride Sharing System)',
      stack: 'REACT | NODE | MONGODB | REST API',
      points: [
        'Built full-stack ride booking system',
        'Implemented authentication & role-based access',
        'Real-time ride tracking & booking system'
      ]
    },
    {
      title: 'PRINTMAX (AI Printing Platform)',
      stack: 'FIREBASE | JS | CLOUD APIs',
      points: [
        'AI-based print request system',
        'Location-based shop integration',
        'Payment + token workflow system'
      ]
    },
    {
      title: 'FREEDOM (Horror Game - UE5)',
      stack: 'C++ | BLUEPRINTS | AI SYSTEMS',
      points: [
        'AI enemy behavior',
        '3D environment + lighting',
        'Performance optimization systems'
      ]
    }
  ];

  return (
    <section id="projects" className="mb-24">
      <h2 className="section-title">{'['} CORE_PROJECTS {']'}</h2>
      <div className="flex col gap-8">
        {projects.map((p, i) => (
          <div key={i} className="border-neon p-8 hard-shadow flex col md-col justify-between" style={{ backgroundColor: 'var(--bg-panel)' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>{'>'} {p.title}</div>
            <div className="mb-4 p-2 border-neon inline-block" style={{ backgroundColor: 'var(--bg)', width: 'fit-content' }}>
              STACK: {p.stack}
            </div>
            <ul style={{ listStyleType: 'square', paddingLeft: '20px' }}>
              {p.points.map((pt, idx) => <li key={idx} className="mb-2">{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

const Experience = () => {
  const exp = [
    {
      company: 'PRAGO INFOTECH', role: 'FULL STACK INTERN',
      points: ['Built React UI for ride-sharing platform', 'Integrated APIs for booking & tracking', 'Backend logic using Node.js + MongoDB']
    },
    {
      company: 'MINDCORAL INFOTECH', role: 'GAME DEVELOPER',
      points: ['Developed gameplay systems using UE5', 'Implemented AI behavior and mechanics']
    },
    {
      company: 'NATRAJ SERVICES', role: 'FULL STACK INTERN',
      points: ['Worked on education platform', 'Built UI + backend + authentication systems']
    }
  ];

  return (
    <section id="experience" className="mb-24">
      <h2 className="section-title">{'['} EXPERIENCE_LOG {']'}</h2>
      <div className="grid grid-cols-1 gap-4">
        {exp.map((e, i) => (
          <div key={i} className="border-neon p-8 hard-shadow terminal-box">
            <div className="flex justify-between items-center flex-wrap gap-4 mb-4">
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{e.company}</div>
              <div className="p-2 border-neon">{e.role}</div>
            </div>
            <ul style={{ listStyleType: 'square', paddingLeft: '20px' }}>
              {e.points.map((pt, idx) => <li key={idx} className="mb-2">{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

const TechStack = () => (
  <section id="stack" className="mb-24">
    <h2 className="section-title">{'['} MODULES_LOADED {']'}</h2>
    <div className="grid grid-cols-4 lg-grid-cols-2 md-grid-cols-1 gap-4">
      <div className="border-neon p-4 text-center hard-shadow terminal-box">
        <div className="mb-4" style={{borderBottom: '1px solid var(--green)', paddingBottom: '0.5rem'}}>LANGUAGES</div>
        <div>JAVA | C++ | JAVASCRIPT</div>
      </div>
      <div className="border-neon p-4 text-center hard-shadow terminal-box">
        <div className="mb-4" style={{borderBottom: '1px solid var(--green)', paddingBottom: '0.5rem'}}>FRONTEND</div>
        <div>REACT | HTML | CSS | TAILWIND</div>
      </div>
      <div className="border-neon p-4 text-center hard-shadow terminal-box">
        <div className="mb-4" style={{borderBottom: '1px solid var(--green)', paddingBottom: '0.5rem'}}>BACKEND</div>
        <div>NODE | EXPRESS</div>
      </div>
      <div className="border-neon p-4 text-center hard-shadow terminal-box">
        <div className="mb-4" style={{borderBottom: '1px solid var(--green)', paddingBottom: '0.5rem'}}>DATABASES</div>
        <div>MONGODB | POSTGRESQL | SQL</div>
      </div>
    </div>
    <div className="mt-4 border-neon p-4 text-center hard-shadow terminal-box" style={{ marginTop: '1rem' }}>
      <div className="mb-2" style={{fontWeight: 'bold'}}>TOOLS:</div>
      <div>GIT | DOCKER | POSTMAN | FIGMA</div>
    </div>
  </section>
);

const Process = () => {
  const steps = [
    '01_ANALYZE_REQUIREMENTS',
    '02_DESIGN_SYSTEM',
    '03_BUILD_FULL_STACK',
    '04_TEST_AND_OPTIMIZE',
    '05_DEPLOY_AND_SUPPORT'
  ];

  return (
    <section className="mb-24">
      <h2 className="section-title">{'['} SYSTEM_WORKFLOW {']'}</h2>
      <div className="flex col">
        {steps.map((step, i) => (
          <React.Fragment key={i}>
            <div className="border-neon p-4 hard-shadow mb-2" style={{ backgroundColor: 'var(--bg-panel)' }}>
              {'>'} {step} <span className="blink" style={{float: 'right'}}>[ OK ]</span>
            </div>
            {i < steps.length - 1 && <div className="process-line">│</div>}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="mb-24 text-center py-16 p-8 border-neon hard-shadow flex col items-center justify-center gap-4" style={{ backgroundColor: 'var(--green)', color: 'var(--bg)' }}>
    <h2 className="w-full text-center" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--bg)', margin: 0 }}>
      UPGRADE YOUR DIGITAL PRODUCT.<span className="blink" style={{color: 'var(--bg)'}}>NOW</span>
    </h2>
    <a href="#contact" className="btn-solid hard-shadow md-w-full" style={{ backgroundColor: 'var(--bg)', color: 'var(--green)', borderColor: 'var(--bg)' }}>
      START_PROJECT.EXE
    </a>
  </section>
);

const Contact = () => (
  <section id="contact" className="mb-24">
    <h2 className="section-title">{'['} CONTACT_TERMINAL {']'}</h2>
    <div className="border-neon p-8 hard-shadow terminal-box" style={{ fontSize: '1.2rem', lineHeight: '2' }}>
      <div>{'>'} EMAIL: prasadbhagyawant.scoe.it@gmail.com</div>
      <div>{'>'} PHONE: +91-7972695747</div>
      <div>{'>'} LOCATION: PUNE, INDIA</div>
      <div>{'>'} LINKEDIN: prasad-bhagyawant-71606736b</div>
      <div className="mt-8 pt-8 text-center" style={{ borderTop: '1px dashed var(--green)', marginTop: '2rem' }}>
        SYSTEM OFFLINE. END OF STREAM. <span className="blink">█</span>
      </div>
    </div>
  </section>
);

function App() {
  return (
    <div className="container">
      <Navbar />
      <Hero />
      <TerminalLog />
      <DataBar />
      <ServicesGrid />
      <Projects />
      <Experience />
      <TechStack />
      <Process />
      <CTA />
      <Contact />
    </div>
  );
}

export default App;
