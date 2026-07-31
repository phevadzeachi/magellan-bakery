import logo from "../assets/logo.png";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        <img src={logo} alt="Magellan" />
      </div>

      <nav>
        <a href="#home">მთავარი</a>
        <a href="#products">პროდუქცია</a>
        <a href="#about">ჩვენს შესახებ</a>
        <a href="#menu">მენიუ</a>
        <a href="#gallery">გალერეა</a>
        <a href="#contact">კონტაქტი</a>
      </nav>

    </header>
  );
}

export default Header;