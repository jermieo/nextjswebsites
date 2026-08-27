export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">RexCab</p>
          <p>Reliable city &amp; outstation cab services, around the clock.</p>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <p>+91 98765 43210</p>
          <p>book@rexcab.com</p>
        </div>
        <div>
          <p className="footer-label">Hours</p>
          <p>24 / 7 dispatch</p>
          <p>Support: 6 AM – 11 PM</p>
        </div>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} RexCab. All rights reserved.
      </p>
    </footer>
  );
}
