import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { from_name: formData.name, email: formData.email, message: formData.message },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      await supabase
        .from('contact_submissions')
        .insert([{ name: formData.name, email: formData.email, message: formData.message }]);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className={`${styles.contactContainer} animate-fade-in-up`}>
      <div className={styles.sectionHeader}>
        <h2><span className={styles.cyanText}>Get In</span> <span className={styles.purpleText}>Touch</span></h2>
        <p>Have a project in mind or just want to chat? I'd love to hear from you.</p>
        <div className={styles.underline}></div>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.infoColumn}>
          <div className={`card-glass ${styles.mainInfoCard}`}>
            <h3>Let's create something amazing together</h3>
            <p>
              I'm always open to discussing new projects, creative ideas, 
              or opportunities to be part of your vision. Feel free to reach out!
            </p>
          </div>

          <div className={`card-glass ${styles.detailCard}`}>
            <div className={styles.iconBox}>
              <Mail size={20} className={styles.cyanText} />
            </div>
            <div className={styles.detailText}>
              <span className={styles.detailLabel}>Email</span>
              <span className={styles.detailValue}>ianmwangimacharia49@gmail.com</span>
            </div>
          </div>

          <div className={`card-glass ${styles.detailCard}`}>
            <div className={styles.iconBox}>
              <MapPin size={20} className={styles.cyanText} />
            </div>
            <div className={styles.detailText}>
              <span className={styles.detailLabel}>Location</span>
              <span className={styles.detailValue}>Nairobi, Kenya</span>
            </div>
          </div>

          <div className={`card-glass ${styles.detailCard}`}>
            <div className={styles.iconBox}>
              <Clock size={20} className={styles.cyanText} />
            </div>
            <div className={styles.detailText}>
              <span className={styles.detailLabel}>Availability</span>
              <span className={styles.detailValue}>Open to opportunities</span>
            </div>
          </div>
        </div>

        <div className={styles.formColumn}>
          <form className={`card-glass ${styles.contactForm}`} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Tell me about your project..." value={formData.message} onChange={handleChange} required></textarea>
            </div>
            
            {status === 'success' && (
              <p className={styles.successMsg}>
                <CheckCircle size={16} /> Message sent! I&apos;ll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className={styles.errorMsg}>
                <AlertCircle size={16} /> Something went wrong. Try emailing me directly.
              </p>
            )}
            <button type="submit" className={styles.submitBtn} disabled={status === 'submitting'}>
              <Send size={18} /> {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
