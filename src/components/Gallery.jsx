import gallery1 from "../assets/gallery/gallery1.jpg";
import gallery2 from "../assets/gallery/gallery2.jpg";
import gallery3 from "../assets/gallery/gallery3.jpg";
import gallery4 from "../assets/gallery/gallery4.jpg";
import gallery5 from "../assets/gallery/gallery5.jpg";
import gallery6 from "../assets/gallery/gallery6.jpg";
import gallery7 from "../assets/gallery/gallery7.jpg";
import gallery8 from "../assets/gallery/gallery8.jpg";
import gallery9 from "../assets/gallery/gallery9.jpg";
import gallery10 from "../assets/gallery/gallery10.jpg";
import gallery11 from "../assets/gallery/gallery11.jpg";
import gallery12 from "../assets/gallery/gallery12.jpg";


function Gallery() {
  return (
<section className="gallery" id="gallery">
      <h2>📸 გალერეა</h2>

      <div className="gallery-container">

        <img src={gallery1} alt="Magellan" />
        <img src={gallery2} alt="Magellan" />
        <img src={gallery3} alt="Magellan" />
        <img src={gallery4} alt="Magellan" />

        <img src={gallery5} alt="Magellan" />
        <img src={gallery6} alt="Magellan" />
        <img src={gallery7} alt="Magellan" />
        <img src={gallery8} alt="Magellan" />

        <img src={gallery9} alt="Magellan" />
        <img src={gallery10} alt="Magellan" />
        <img src={gallery11} alt="Magellan" />
        <img src={gallery12} alt="Magellan" />

      </div>

    </section>
  );
}

export default Gallery;