
import { useEffect } from 'react';
import {
  Award,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';

import './About.css';

function About() {

  useEffect(() => {
    const elements = document.querySelectorAll('.about-animate');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about-us">

      <div className="about-container">

        {/* Left Image Area */}
        <div className="about-image-area about-animate">

          <div className="about-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900"
              alt="Healthcare professional"
            />
          </div>

          <div className="about-experience-card">
            <Award size={28} />
            <div>
              <h3>Quality Care</h3>
              <p>Committed to your wellbeing</p>
            </div>
          </div>

          <div className="about-image-decoration"></div>

        </div>

        {/* Right Content Area */}
        <div className="about-content about-animate">

          <span className="about-tag">ABOUT CAREPLUS</span>

          <h2>
            Your Health Is Our
            <span> Greatest Priority.</span>
          </h2>

          <p className="about-description">
            At CarePlus, we believe that quality healthcare goes
            beyond treatment. It is about understanding people,
            building trust and making every patient feel cared for.
          </p>

          <p className="about-description">
            Our focus is to make healthcare accessible, comfortable
            and reliable through compassionate service and a
            patient-first approach.
          </p>

          {/* Highlights */}
          <div className="about-highlights">

            <div className="about-highlight">
              <div className="about-highlight-icon">
                <Stethoscope size={22} />
              </div>
              <div>
                <h4>Expert Medical Care</h4>
                <p>Dedicated healthcare professionals.</p>
              </div>
              <CheckCircle2 className="about-check" size={19} />
            </div>

            <div className="about-highlight">
              <div className="about-highlight-icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h4>Trusted & Reliable</h4>
                <p>Care built around trust and comfort.</p>
              </div>
              <CheckCircle2 className="about-check" size={19} />
            </div>

            <div className="about-highlight">
              <div className="about-highlight-icon">
                <HeartPulse size={22} />
              </div>
              <div>
                <h4>Patient First Approach</h4>
                <p>Your wellbeing always comes first.</p>
              </div>
              <CheckCircle2 className="about-check" size={19} />
            </div>

          </div>

          <a href="#services" className="about-button">
            Explore Our Services
            <ArrowUpRight size={18} />
          </a>

        </div>
      </div>
    </section>
  );
}

export default About;
