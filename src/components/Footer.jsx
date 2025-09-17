function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        <div>
          <h3>Sunrise Public School</h3>
          <p>
            123 Learning Lane<br />
            Greenfield, CA 91010
          </p>
          <p>
            <strong>Phone:</strong> (555) 123-4567<br />
            <strong>Email:</strong> admissions@sunrisepublic.edu
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#academics">Academic Programs</a></li>
            <li><a href="#admissions">Admissions Process</a></li>
            <li><a href="#news">Latest News</a></li>
            <li><a href="#events">Upcoming Events</a></li>
          </ul>
        </div>

        <div>
          <h4>Office Hours</h4>
          <p>
            Monday - Friday: 8:30am - 5:00pm<br />
            Saturday: 9:00am - 12:00pm
          </p>
          <p>We welcome school tours by appointment.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <small>&copy; {year} Sunrise Public School. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;