import React from 'react';

const strengths = [
  {
    number: '01',
    title: 'Front-end development',
    description: 'Building responsive, accessible interfaces that feel considered on every screen.',
    tags: ['React', 'JavaScript', 'CSS'],
  },
  {
    number: '02',
    title: 'Interface design',
    description: 'Turning complex ideas into clear layouts, useful interactions, and cohesive visual systems.',
    tags: ['UI design', 'Prototyping', 'Design systems'],
  },
  {
    number: '03',
    title: 'Creative problem solving',
    description: 'Bringing curiosity, care, and a detail-first mindset to the work from start to finish.',
    tags: ['Collaboration', 'Accessibility', 'Iteration'],
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function App() {
  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="wordmark" href="#home" aria-label="Trevan Davis, home">
            <span className="wordmark-mark">T<span>D</span></span>
            <span>Trevan Davis</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#expertise">Expertise</a>
            <a className="nav-contact" href="#contact">Get in touch <ArrowIcon /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> A little introduction</p>
            <h1>Thoughtful work.<br /><span>Made for people.</span></h1>
            <p className="hero-description">
              Hey, I’m <strong>Trevan Davis</strong> — a creative developer who cares about making the web feel a little more human.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#about">A bit about me <ArrowIcon /></a>
              <a className="text-link" href="#expertise">What I bring <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Curious by nature. Thoughtful by design.</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract illustration representing creativity and the web" role="img">
            <div className="art-grid" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-disc"><span>TD</span></div>
            <div className="art-spark spark-one">✳</div>
            <div className="art-spark spark-two">✳</div>
            <div className="art-caption"><span>DESIGN</span><i /> <span>DEVELOP</span><i /> <span>REFINE</span></div>
            <div className="art-side-note">A HUMAN<br />APPROACH TO<br />DIGITAL THINGS</div>
          </div>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-band-inner">
            <span className="section-index">01 / THE SHORT VERSION</span>
            <p>I believe good digital experiences should feel <em>clear, considered,</em> and a joy to use.</p>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="section-heading">
            <p className="eyebrow">A little about me</p>
            <h2>Equal parts curious<br />and <span>detail-oriented.</span></h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">I enjoy bringing good ideas to life on the web.</p>
            <p>
              My approach blends thoughtful design with practical front-end development. I like asking the right questions, sweating the small details, and making sure the final experience works beautifully for the people using it.
            </p>
            <p>
              When I’m not at my desk, I’m usually finding inspiration in everyday details and collecting ideas for what to learn next.
            </p>
            <a className="text-link about-link" href="#contact">Say hello <ArrowIcon /></a>
          </div>
        </section>

        <section className="expertise-section" id="expertise">
          <div className="section-wrap">
            <div className="expertise-heading">
              <div>
                <p className="eyebrow">How I can help</p>
                <h2>A few things<br /><span>I care about.</span></h2>
              </div>
              <p className="expertise-aside">A flexible mix of design thinking and hands-on making, shaped around the people and purpose behind the work.</p>
            </div>
            <div className="strength-list">
              {strengths.map((strength) => (
                <article className="strength-card" key={strength.number}>
                  <span className="strength-number">{strength.number}</span>
                  <div className="strength-content">
                    <h3>{strength.title}</h3>
                    <p>{strength.description}</p>
                    <ul className="tag-list" aria-label={`${strength.title} skills`}>
                      {strength.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                  <span className="strength-arrow" aria-hidden="true"><ArrowIcon /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow">Have something in mind?</p>
              <h2>Let’s make<br /><span>something meaningful.</span></h2>
              <p>I’m always happy to meet kind people and hear about good ideas.</p>
            </div>
            <a className="button button-light" href="mailto:hello@example.com">Start a conversation <ArrowIcon /></a>
            <span className="contact-spark" aria-hidden="true">✳</span>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">T<span>D</span></span>
          <span>Trevan Davis</span>
        </a>
        <p>Made with care, one detail at a time.</p>
        <a className="back-top" href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
