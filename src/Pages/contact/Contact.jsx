import React from 'react';
import './Contact.css';

export default function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-card">
        {/* Page header with icon */}
        <div className="contact-header">
          <div className="email-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/>
            </svg>
          </div>
          <h2>Contact Us</h2>
          <p>Contact us for more information and get notified when we publish something new.</p>
        </div>

        {/* Contact form */}
        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="email">Email Address:</label>
            <div className="input-with-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/>
              </svg>
              <input 
                type="email" 
                id="email" 
                placeholder="Enter your email address" 
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message:</label>
            <textarea 
              id="message" 
              rows="4" 
              placeholder="Write your message here..." 
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}