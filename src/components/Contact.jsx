
import { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  CalendarDays
} from 'lucide-react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    date: '',
    message: ''
  });

  useEffect(() => {
    const elements = document.querySelectorAll('.contact-heading, .contact-info-card, .contact-form');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your appointment request has been received.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: '',
      date: '',
      message: ''
    });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>We're Here to Help You Stay Healthy.</h2>
          <p>
            Have a question or need medical assistance?
            Reach out to our team or request an appointment.
          </p>
        </div>

        <div className="contact-layout">

          <div className="contact-info">
            <div className="contact-info-card">
              <div className="contact-info-icon"><Phone /></div>
              <div>
                <h3>Call Us</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon"><Mail /></div>
              <div>
                <h3>Email Us</h3>
                <p>care@careplus.com</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon"><MapPin /></div>
              <div>
                <h3>Visit Us</h3>
                <p>Your clinic address goes here</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon"><Clock /></div>
              <div>
                <h3>Working Hours</h3>
                <p>Mon – Sat: 9:00 AM – 8:00 PM</p>
              </div>
            </div>

            <div className="contact-note">
              <CalendarDays size={24} />
              <div>
                <h3>Your Health Matters</h3>
                <p>Our team is ready to assist you with your healthcare needs.</p>
              </div>
              <ArrowUpRight className="contact-note-arrow" />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-title">
              <span>BOOK AN APPOINTMENT</span>
              <h3>Let's Get You the Care You Need.</h3>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Department</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select department</option>
                  <option value="General Medicine">General Medicine</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Diagnostics">Diagnostics</option>
                  <option value="Emergency Care">Emergency Care</option>
                  <option value="Women & Child Care">Women & Child Care</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Preferred Appointment Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label>Message (Optional)</label>
              <textarea
                name="message"
                placeholder="Tell us how we can help..."
                rows="3"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="contact-submit">
              Request Appointment
              <ArrowUpRight size={19} />
            </button>

            <p className="form-disclaimer">
              Our team will contact you to confirm your appointment.
            </p>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
