import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Clock, Compass, ArrowRight, Sparkles } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* 1. HERO */}
      <section className="about-hero" aria-label="About Hero">
        <div className="about-hero-overlay"></div>
        <img
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1920&q=85"
          alt="Watchmaker at work in the HORVEX workshop"
          className="about-hero-bg"
        />
        <div className="container about-hero-container">
          <span className="subheading-luxury">Geneva, Switzerland · Est. 1924</span>
          <h1 className="about-hero-title heading-editorial">
            Over a Century of Watchmaking. <br />
            <span className="text-gold">Still Done by Hand.</span>
          </h1>
          <p className="about-hero-lead">
            HORVEX makes precise mechanical watches and accessories. No shortcuts. No mass production. Each piece is built in our Geneva workshop by experienced craftsmen.
          </p>
        </div>
      </section>

      {/* 2. PHILOSOPHY */}
      <section className="about-philosophy-section">
        <div className="container">
          <div className="philosophy-grid">
            <div className="philosophy-content">
              <span className="subheading-luxury">How We Work</span>
              <h2 className="philosophy-title heading-editorial">
                We Keep It Simple. <br />
                <span className="text-gold">And We Get It Right.</span>
              </h2>
              <p className="philosophy-p">
                Every HORVEX watch starts as raw steel or titanium. Our watchmakers mill, polish, assemble and regulate each movement by hand before it leaves the workshop.
              </p>
              <p className="philosophy-p">
                We do not add features to impress. We remove everything that is not needed, so what remains works perfectly for a long time.
              </p>

              <div className="philosophy-quote-box">
                <p className="quote-text">
                  "A mechanical watch tells you the time. It also reminds you that time is passing — and that matters."
                </p>
                <span className="quote-author">— Jean-Marc Vautier, Head of Manufacture</span>
              </div>
            </div>

            <div className="philosophy-media">
              <div className="media-frame">
                <img
                  src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=900&q=80"
                  alt="Close-up of a HORVEX movement under a loupe"
                  loading="lazy"
                />
              </div>
              <div className="media-stat-card">
                <span className="media-stat-val">1,000</span>
                <span className="media-stat-lbl">Hours of Testing Per Watch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR PILLARS */}
      <section className="about-pillars-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="subheading-luxury">Our Standards</span>
            <h2 className="section-title heading-editorial">What Every HORVEX Must Be</h2>
            <p className="section-subtitle">
              Four things we never compromise on, for every product we make.
            </p>
          </div>

          <div className="about-pillars-grid">
            <div className="about-pillar-card">
              <div className="pillar-icon-box">
                <Clock size={28} />
              </div>
              <h3 className="pillar-heading">Accurate</h3>
              <p className="pillar-text">
                Every movement is regulated in 5 positions across different temperatures. All watches meet or exceed COSC chronometer standards.
              </p>
            </div>

            <div className="about-pillar-card">
              <div className="pillar-icon-box">
                <ShieldCheck size={28} />
              </div>
              <h3 className="pillar-heading">Built to Last</h3>
              <p className="pillar-text">
                We use 316L surgical steel, Grade 5 aerospace titanium, and genuine 18k gold alloys. No plating that chips. No materials that corrode.
              </p>
            </div>

            <div className="about-pillar-card">
              <div className="pillar-icon-box">
                <Sparkles size={28} />
              </div>
              <h3 className="pillar-heading">Hand Finished</h3>
              <p className="pillar-text">
                Internal bridges and edges are hand-finished using diamond paste. The result is a movement that looks as good as it performs.
              </p>
            </div>

            <div className="about-pillar-card">
              <div className="pillar-icon-box">
                <Award size={28} />
              </div>
              <h3 className="pillar-heading">Serviceable for Life</h3>
              <p className="pillar-text">
                Every watch we make can be fully serviced decades from now. We design for longevity, not planned obsolescence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TIMELINE */}
      <section className="about-timeline-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="subheading-luxury">Our History</span>
            <h2 className="section-title heading-editorial">Key Milestones</h2>
            <p className="section-subtitle">
              One hundred years of making watches in Geneva.
            </p>
          </div>

          <div className="timeline-wrap">
            <div className="timeline-item">
              <span className="timeline-year">1924</span>
              <div className="timeline-content">
                <h4>Workshop Founded</h4>
                <p>Henri de Horvex opens an independent watchmaking workshop on the banks of the Rhône, making pocket chronometers for sailors and merchants.</p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-year">1968</span>
              <div className="timeline-content">
                <h4>High-Frequency Movement</h4>
                <p>HORVEX unveils Calibre 36,000, winning first prize at the Neuchâtel Astronomical Observatory precision trials.</p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-year">1994</span>
              <div className="timeline-content">
                <h4>Iconic Case Design</h4>
                <p>Introduction of the geometric octagonal case with alternating brushed and polished surfaces — the look HORVEX is still known for today.</p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-year">2018</span>
              <div className="timeline-content">
                <h4>Vanguard Flying Tourbillon</h4>
                <p>Launch of our in-house flying tourbillon in titanium and DLC — the most complex movement we have ever made.</p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-year">Today</span>
              <div className="timeline-content">
                <h4>100 Years & Still Independent</h4>
                <p>Still family-owned and Geneva-based. Now shipping to customers in over 60 countries through our online store.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="about-cta-section">
        <div className="container text-center">
          <span className="subheading-luxury">Ready to Browse?</span>
          <h2 className="about-cta-title heading-editorial">
            See Our Full Collection
          </h2>
          <p className="about-cta-desc">
            Watches, sunglasses, rings and bracelets — all made to the same standard.
          </p>
          <div className="about-cta-buttons">
            <Link to="/shop" className="btn btn-primary">
              <span>Shop Now</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
