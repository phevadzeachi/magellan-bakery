import wolt from "../assets/delivery/wolt.png";
import glovo from "../assets/delivery/glovo.png";

function Delivery() {
  return (
<section className="delivery" id="delivery">
          <h2>🚚 მიტანის სერვისი</h2>

      <p>
        შეუკვეთეთ თქვენი საყვარელი პროდუქცია სახლიდან გაუსვლელად.
        მაგელანის პროდუქცია შეგიძლიათ მიიღოთ სწრაფი და კომფორტული
        მიტანის სერვისით.
      </p>

      <div className="delivery-container">
        <div className="delivery-card">
          <img
            src={wolt}
            alt="Wolt"
            className="delivery-logo"
          />

          <a
            href="https://wolt.com/ka/geo/batumi/restaurant/bakery-magellan"
            target="_blank"
            rel="noreferrer"
          >
            შეუკვეთე Wolt-ზე
          </a>
        </div>

        <div className="delivery-card">
          <img
            src={glovo}
            alt="Glovo"
            className="delivery-logo"
          />

          <a
            href="https://glovoapp.com/ka/ge/batumi/stores/bakery-magellan-bat"
            target="_blank"
            rel="noreferrer"
          >
            შეუკვეთე Glovo-ზე
          </a>
        </div>
      </div>
    </section>
  );
}

export default Delivery;