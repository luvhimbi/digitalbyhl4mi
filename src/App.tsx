import './App.css';

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg sticky-top bg-white shadow-sm py-3">
        <div className="container-fluid px-4 px-lg-5">
          <a className="navbar-brand brand-logo" href="#">Hlami</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto gap-3">
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#services">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#portfolio">Portfolio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <section className="hero-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 hero-content">
              <h1 className="hero-title text-white">Reliable Shirinda</h1>
              <p className="hero-subtitle text-light">Digital Marketing & Model Influencer</p>
              <p className="hero-tagline">"Elevating brands through data-driven creativity and striking visual aesthetics."</p>
              <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
                <a href="#contact" className="btn btn-primary rounded-pill px-4 shadow-sm">Elevate Your Brand</a>
                <a href="#portfolio" className="btn btn-outline-light rounded-pill px-4 shadow-sm" style={{ borderColor: 'rgba(255,255,255,0.5)' }}>Explore My Work</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-padding bg-cream">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 mb-5 mb-lg-0">
              <div className="about-image-wrapper">
                <img src="/images/profile-headshot.jpg" alt="Reliable Shirinda" />
              </div>
            </div>
            <div className="col-lg-6 offset-lg-1">
              <span className="section-label">Discover My Story</span>
              <h2 className="mb-3">About Me</h2>
              <div className="divider mx-0 mb-4"></div>
              <p className="lead text-dark mb-4" style={{ fontWeight: 400 }}>
                Hello, I'm Reliable Shirinda. I am a Digital Marketing Agent with 7 years of specialized experience in social media editing and content creation.
              </p>
              <p className="text-muted mb-5">
                I specialize in delivering measurable growth for fashion brands by bridging the gap between data analytics and creative content. Beyond the lens of a marketer, I am also a professional model specializing in optical wear and tall women's fashion. As a distinguished beauty queen, I proudly hold the titles of <strong>Miss Vhembe North East Circuit</strong> and <strong>Miss Mopani TVET PHB Campus</strong>. This dual perspective allows me to craft campaigns that are both visually stunning and strategically sound.
              </p>
              <div className="row">
                <div className="col-4">
                  <div className="stat-item">
                    <div className="stat-number">7+</div>
                    <div className="stat-label">Years Exp</div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="stat-item border-start border-end">
                    <div className="stat-number">100%</div>
                    <div className="stat-label">Commitment</div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="stat-item">
                    <div className="stat-number">2x</div>
                    <div className="stat-label">Perspective</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-padding" style={{ backgroundColor: '#fff' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">My Expertise</span>
            <h2>What I Do</h2>
            <div className="divider"></div>
            <p className="text-muted">A comprehensive approach to digital growth and visual storytelling.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="service-card p-4 text-center border shadow-sm">
                <div className="service-icon"><i className="bi bi-camera-video"></i></div>
                <h4 className="mt-3">Video Editing</h4>
                <p className="text-muted mt-3">Dynamic Cuts, Speed Ramping, Multi-cam Sync. <br/><small className="text-primary-brown fw-bold">Tools: CapCut, Premiere Pro, InShot</small></p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="service-card p-4 text-center border shadow-sm">
                <div className="service-icon"><i className="bi bi-stars"></i></div>
                <h4 className="mt-3">Visual Aesthetics</h4>
                <p className="text-muted mt-3">Color Grading (Lut implementation), Lighting Design, Set Styling. <br/><small className="text-primary-brown fw-bold">Tools: Lightroom, Prequel, Tezza</small></p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="service-card p-4 text-center border shadow-sm">
                <div className="service-icon"><i className="bi bi-graph-up-arrow"></i></div>
                <h4 className="mt-3">Engagement Tactics</h4>
                <p className="text-muted mt-3">Viral Hook Strategy, Trending Audio Sourcing, Community Management. <br/><small className="text-primary-brown fw-bold">Tools: TikTok Creative Center, Instagram Insights</small></p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="service-card p-4 text-center border shadow-sm">
                <div className="service-icon"><i className="bi bi-journal-richtext"></i></div>
                <h4 className="mt-3">Creative Workflow</h4>
                <p className="text-muted mt-3">Scripting/Storyboarding, Voiceover Production, Closed Captioning. <br/><small className="text-primary-brown fw-bold">Tools: Descript, Submagic, ChatGPT</small></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section-padding bg-cream">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">Visual Impact</span>
            <h2>My Portfolio</h2>
            <div className="divider"></div>
            <p className="text-muted">A curated selection of my modeling and visual creation work.</p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div id="portfolioCarousel" className="carousel slide portfolio-carousel-wrapper" data-bs-ride="carousel">
                <div className="carousel-indicators">
                  {Array.from({ length: 11 }).map((_, index) => (
                    <button key={index} type="button" data-bs-target="#portfolioCarousel" data-bs-slide-to={index} className={index === 0 ? "active" : ""} aria-current={index === 0 ? "true" : "false"} aria-label={`Slide ${index + 1}`}></button>
                  ))}
                </div>
                <div className="carousel-inner">
                  {Array.from({ length: 11 }).map((_, index) => {
                    const imgNum = index + 1;
                    // Images 2 & 3 are tall portraits – anchor to top so the face shows
                    const position = (imgNum === 2 || imgNum === 3) ? 'top center' : 'center';
                    return (
                      <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`} style={{ height: '80vh', minHeight: '600px', backgroundColor: 'var(--bg-cream)' }}>
                        <img src={`/images/portfolio-${imgNum}.jpg`} className="d-block w-100" alt={`Portfolio ${imgNum}`} style={{ height: '100%', objectFit: 'cover', objectPosition: position }} />
                      </div>
                    );
                  })}
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#portfolioCarousel" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true" style={{ filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.9))' }}></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#portfolioCarousel" data-bs-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true" style={{ filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.9))' }}></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-padding bg-white">
        <div className="container text-center">
          <span className="section-label">Let's Connect</span>
          <h2 className="mb-3" style={{ color: 'var(--primary-color)' }}>Ready to Elevate Your Brand?</h2>
          <div className="divider"></div>
          <p className="lead mb-4 text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>Whether you need a dynamic digital marketing strategy or a professional model for your next campaign, I'm here to bring your vision to life.</p>
          
          <div className="mb-5">
            <p className="fs-5 fw-medium mb-3" style={{ color: 'var(--text-dark)' }}>Email: <a href="mailto:reliablemangi@gmail.com" target="_blank" rel="noopener noreferrer" className="text-primary-brown text-decoration-none" style={{ fontWeight: 600 }}>reliablemangi@gmail.com</a></p>
            <a href="mailto:reliablemangi@gmail.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg rounded-pill px-5 shadow-lg" style={{ padding: '15px 40px', fontSize: '1.1rem', letterSpacing: '1px' }}>Start A Conversation</a>
          </div>
          
          <div className="mt-5 pt-4 border-top" style={{ borderColor: 'rgba(0,0,0,0.1) !important' }}>
            <h5 className="mb-4 text-uppercase" style={{ letterSpacing: '3px', color: '#888', fontSize: '0.85rem' }}>Follow My Journey</h5>
            <div className="d-flex justify-content-center gap-4 flex-wrap">
              <a href="https://www.tiktok.com/@hl4mi_?_r=1&_t=ZS-95grtLYGvvW" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="bi bi-tiktok"></i>
              </a>
              <a href="https://www.instagram.com/hl4mi_?igsh=MTgzeHpoZno2NHN4dA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://www.facebook.com/share/1Sr9BcYUhe/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="http://www.youtube.com/@Hlamisolomons27" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Reliable Shirinda. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
