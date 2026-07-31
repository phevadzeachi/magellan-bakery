function Contact() {
  return (
<section className="contact" id="contact">
      <h2>📍 კონტაქტი</h2>

      <div className="contact-container">

        <div className="contact-info">

          <p><strong>📍 მისამართი:</strong><br />
          ბათუმი, აბუსერიძის ქ. 32-34</p>

          <p><strong>📞 ტელეფონი:</strong><br />
          +995 571 77 20 06<br />
+995 574 22 10 76</p>

          <p><strong>🕒 სამუშაო საათები:</strong><br />
          ყოველდღე 09:00 - 23:00</p>

          <p><strong>📧 ელფოსტა:</strong><br />
          phevadzeachi@gmail.com</p>

        </div>

        <div className="contact-map">
          <a
            href="https://www.google.com/maps/place/%E1%83%9B%E1%83%90%E1%83%92%E1%83%94%E1%83%9A%E1%83%90%E1%83%9C%E1%83%98+Magellan/@41.633551,41.6112435,17z/data=!3m1!4b1!4m6!3m5!1s0x4067855af76f77b1:0xdc356b01a54903f!8m2!3d41.633551!4d41.6138184!16s%2Fg%2F11yds_54cn?entry=ttu&g_ep=EgoyMDI2MDcyNi4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noreferrer"
            className="map-button"
          >
            📍 გახსენი Google Maps-ში
          </a>
        </div>

      </div>

    </section>
  );
}

export default Contact;