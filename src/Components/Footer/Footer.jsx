import"./Footer.css"
export default function Footer() {
  return (
    <div>
      <footer className="px-5">
      <div className="footer-container">
      
      <div className="footer-logo">
        <h2>iConstruction</h2>
        <p>Innovating the digital landscape with elegant solutions and timeless design.</p>
        <div className="footer-social">
          <a href="#"><i className="fab fa-facebook"></i> </a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-linkedin"></i></a>
          <a href="#"><i className="fab fa-x-twitter"></i></a>
          <a href="#"><i className="fab fa-dribbble"></i></a>
        </div>
      </div>

      
      <div className="footer-links">
        <h3>Company</h3>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Our Team</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Newsroom</a></li>
        </ul>
      </div>

      
      <div className="footer-links">
        <h3>Services</h3>
        <ul>
          <li><a href="#">Web Development</a></li>
          <li><a href="#">UI/UX Design</a></li>
          <li><a href="#">Digital Strategy</a></li>
          <li><a href="#">Branding</a></li>
        </ul>
      </div>

      
      <div className="footer-links">
        <h3>Support</h3>
        <ul>
          <li><a href="#">Help Center</a></li>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Service</a></li>
        </ul>
      </div>

    
      <div className="footer-contact">
        <h3>Let's Connect</h3>
        <button>GET IN TOUCH</button>
      </div>
    </div>

  
  </footer>

    </div>
  )
}
