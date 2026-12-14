
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <span className="hero-tag">
          YOUR HEALTH, OUR PRIORITY
        </span>

        <h1>
          Better Health,
          <span> Better Life.</span>
        </h1>

        <p>
          Experience quality healthcare with trusted doctors,
          modern facilities and compassionate care.
          Your wellbeing is our priority.
        </p>

        <div className="hero-buttons">
          <button className="hero-primary-btn">
            Book Appointment →
          </button>

          <button className="hero-secondary-btn">
            Explore Services
          </button>
        </div>

        <div className="hero-trust">
          <span>✓ Expert Doctors</span>
          <span>✓ Quality Care</span>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900"
          alt="Professional healthcare doctor"
        />
      </div>

    </section>
  );
}

export default Hero;
