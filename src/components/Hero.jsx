import sea from "../assets/sea.jpg";

function Hero() {
  return (
    <section className="hero" id="home"
      style={{ backgroundImage: `url(${sea})` }}
    >
      <div className="hero-content">
        <h1>მაგელანი</h1>

        <p className="brand-en">
          Magellan Bakery
        </p>

        <p className="slogan">
          ადგილი, სადაც ტრადიციული გემო და თანამედროვე კულინარია ერთ სივრცეში ხვდება.
        </p>

      

       <a href="#menu" className="menu-button">
  მენიუს ნახვა
</a>
      </div>
    </section>
  );
}

export default Hero; 