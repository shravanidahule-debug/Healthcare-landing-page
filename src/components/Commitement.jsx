
import { useEffect } from 'react';
import {
  HeartHandshake,
  Stethoscope,
  Microscope,
  ShieldCheck
} from 'lucide-react';

import './Commitement.css';

function Commitment() {

  useEffect(() => {
    const elements = document.querySelectorAll(
      '.commitment-heading, .commitment-main, .commitment-card'
    );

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
    <section className="commitment-section" id="about">

      {/* Section Heading */}
      <div className="commitment-heading">
        <span>WHY CHOOSE US</span>

        <h2>Our Commitment to Better Healthcare</h2>

        <p>
          We are dedicated to providing quality healthcare with
          compassion, trust and excellence.
        </p>
      </div>

      {/* Commitment Cards Layout */}
      <div className="commitment-layout">

        {/* Main Large Card */}
        <div className="commitment-main">

          <span className="commitment-number">01</span>

          <div className="commitment-main-icon">
            <HeartHandshake size={32} />
          </div>

          <h3>Care That Puts You First</h3>

          <p>
            Your health and wellbeing are at the heart of everything
            we do. We focus on personalized care and a comfortable
            healthcare experience.
          </p>

        </div>

        {/* Right Side Cards */}
        <div className="commitment-cards">

          <div className="commitment-card">

            <div className="commitment-icon">
              <Stethoscope size={25} />
            </div>

            <span>02</span>

            <h3>Expert Medical Team</h3>

            <p>
              Experienced professionals dedicated to your health.
            </p>

          </div>

          <div className="commitment-card">

            <div className="commitment-icon">
              <Microscope size={25} />
            </div>

            <span>03</span>

            <h3>Modern Facilities</h3>

            <p>
              Advanced technology for better healthcare services.
            </p>

          </div>

          <div className="commitment-card">

            <div className="commitment-icon">
              <ShieldCheck size={25} />
            </div>

            <span>04</span>

            <h3>Patient First Approach</h3>

            <p>
              Compassionate care with trust and transparency.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Commitment;
