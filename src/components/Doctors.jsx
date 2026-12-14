
import { useEffect } from 'react';
import { ArrowUpRight, CalendarDays, Stethoscope } from 'lucide-react';
import './Doctors.css';

const doctors = [
  {
    name: 'Dr. Emily Carter',
    specialty: 'Cardiologist',
    qualification: 'MBBS, MD (Cardiology)',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700',
    experience: 'Heart Care'
  },
  {
    name: 'Dr. James Wilson',
    specialty: 'General Physician',
    qualification: 'MBBS, MD (Medicine)',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=700',
    experience: 'General Medicine'
  },
  {
    name: 'Dr. Sophia Miller',
    specialty: 'Dermatologist',
    qualification: 'MBBS, MD (Dermatology)',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700',
    experience: 'Skin Care'
  }
];

function Doctors() {

  useEffect(() => {
    const elements = document.querySelectorAll('.doctor-card, .doctors-heading');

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
    <section className="doctors-section" id="doctors">

      <div className="doctors-container">

        <div className="doctors-heading">
          <span>MEET OUR SPECIALISTS</span>
          <h2>Care Led by Experienced Professionals</h2>
          <p>
            Meet our medical team dedicated to providing thoughtful,
            patient-focused healthcare.
          </p>
        </div>

        <div className="doctors-grid">

          {doctors.map((doctor, index) => (
            <div className="doctor-card" key={doctor.name}>

              <div className="doctor-image">
                <img src={doctor.image} alt={doctor.name} />

                <span className="doctor-specialty">
                  {doctor.specialty}
                </span>

                <div className="doctor-image-overlay">
                  <span>Meet Your Doctor</span>
                </div>
              </div>

              <div className="doctor-info">

                <span className="doctor-number">
                  0{index + 1} / OUR TEAM
                </span>

                <h3>{doctor.name}</h3>

                <p className="doctor-qualification">
                  {doctor.qualification}
                </p>

                <div className="doctor-divider"></div>

                <div className="doctor-bottom">
                  <span>
                    <Stethoscope size={16} />
                    {doctor.experience}
                  </span>

                  <a href="#contact" aria-label={`Book appointment with ${doctor.name}`}>
                    <ArrowUpRight size={19} />
                  </a>
                </div>

              </div>
            </div>
          ))}

        </div>

        <div className="doctors-footer">
          <p>Looking for the right specialist?</p>
          <a href="#contact">
            <CalendarDays size={17} />
            Book an Appointment
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Doctors;
