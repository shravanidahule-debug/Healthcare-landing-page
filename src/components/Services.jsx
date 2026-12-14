
import { useEffect } from 'react';
import {
  HeartPulse,
  Stethoscope,
  Microscope,
  Activity,
  Ambulance,
  Baby,
  ArrowUpRight
} from 'lucide-react';

import './Services.css';

const services = [
  {
    number: '01',
    title: 'General Medicine',
    description: 'Comprehensive medical care for everyday health needs and preventive checkups.',
    icon: Stethoscope
  },
  {
    number: '02',
    title: 'Cardiology',
    description: 'Specialized heart care focused on diagnosis, prevention and treatment.',
    icon: HeartPulse
  },
  {
    number: '03',
    title: 'Diagnostics',
    description: 'Reliable diagnostic services to support accurate medical decisions.',
    icon: Microscope
  },
  {
    number: '04',
    title: 'Emergency Care',
    description: 'Prompt medical attention and support when every moment matters.',
    icon: Ambulance
  },
  {
    number: '05',
    title: 'Women & Child Care',
    description: 'Thoughtful healthcare support for women, mothers and children.',
    icon: Baby
  },
  {
    number: '06',
    title: 'Health & Wellness',
    description: 'Preventive care and guidance to help you maintain a healthier lifestyle.',
    icon: Activity
  }
];

function Services() {

  useEffect(() => {
    const elements = document.querySelectorAll('.service-card');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services-section" id="services">

      <div className="services-container">

        <div className="services-heading">
          <span>OUR SERVICES</span>
          <h2>Healthcare That Covers Every Need</h2>
          <p>
            From everyday consultations to specialized care,
            we are here to support your health at every step.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.number}>

                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={27} />
                  </div>
                  <span className="service-number">{service.number}</span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact" className="service-link">
                  Learn More
                  <ArrowUpRight size={17} />
                </a>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Services;
