import acharuli from "../assets/products/acharuli.jpg";
import imeruli from "../assets/products/imeruli.jpg";
import lobiani from "../assets/products/lobiani.jpg";
import guruli from "../assets/products/guruli.jpg";

import margarita from "../assets/products/margarita.jpg";
import peperoni from "../assets/products/peperoni.jpg";

import coldDrinks from "../assets/products/cold-drinks.jpg";
import coffee from "../assets/products/coffee.jpg";
import beer from "../assets/products/beer.jpg";
import compote from "../assets/products/compote.jpg";


function Products() {
  return (
  <section className="products" id="products">

      <h2>მაგელანის სპეციალური შეთავაზებები</h2>


      <div className="category">

        <h3>🥐 ტრადიციული ქართული ცომეული</h3>

        <div className="products-container">

          <div className="product-card">
            <img src={acharuli} alt="აჭარული ხაჭაპური" />
            <h4>აჭარული ხაჭაპური</h4>
          </div>

          <div className="product-card">
            <img src={imeruli} alt="იმერული ხაჭაპური" />
            <h4>იმერული ხაჭაპური</h4>
          </div>

          <div className="product-card">
            <img src={lobiani} alt="აჭარული ლობიანი" />
            <h4>აჭარული ლობიანი</h4>
          </div>

          <div className="product-card">
            <img src={guruli} alt="გურული ღვეზელი" />
            <h4>გურული ღვეზელი</h4>
          </div>

        </div>

      </div>



      <div className="category">

        <h3>🍕 პიცა</h3>

        <div className="products-container">

          <div className="product-card">
            <img src={margarita} alt="მარგარიტა" />
            <h4>მარგარიტა</h4>
          </div>

          <div className="product-card">
            <img src={peperoni} alt="პეპერონი" />
            <h4>პეპერონი</h4>
          </div>

        </div>

      </div>




      <div className="category">

        <h3>🥤 სასმელები</h3>

        <div className="products-container">

          <div className="product-card">
            <img src={coldDrinks} alt="ცივი სასმელები" />
            <h4>ცივი სასმელები</h4>
          </div>


          <div className="product-card">
            <img src={coffee} alt="ყავა" />
            <h4>ყავა</h4>
          </div>


          <div className="product-card">
            <img src={compote} alt="კომპოტი" />
            <h4>კომპოტი</h4>
          </div>


          <div className="product-card">
            <img src={beer} alt="ლუდი" />
            <h4>ჩამოსასხმელი ლუდი</h4>
          </div>

        </div>

      </div>


    </section>
  );
}

export default Products;