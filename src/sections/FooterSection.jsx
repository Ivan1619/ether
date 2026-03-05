export default function FooterSection() {
  return (
    <footer className="footer">
      <div className="footer-mandala" aria-hidden="true">
        <div className="footer-mandala-wrap">
          <div className="footer-mandala-shift footer-mandala-shift-top">
            <img className="footer-mandala-outer" src="/et.svg" alt="" />
          </div>
          <div className="footer-mandala-shift footer-mandala-shift-bottom">
            <img className="footer-mandala-outer footer-mandala-outer-bottom" src="/et.svg" alt="" />
          </div>
          <img className="footer-mandala-core" src="/ether-logo-test-1.svg" alt="" />
        </div>
      </div>
    </footer>
  );
}
