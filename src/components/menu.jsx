function Menu() {
  return (
<section className="menu" id="menu">
      <h2>📋 სრული მენიუ და ფასები</h2>

      <p className="menu-note">
        * საიტზე მითითებულია ობიექტში მოქმედი ფასები.
      </p>

      <div className="menu-category">
        <h3>🥐 ქართული ცომეული</h3>

        <div className="menu-item"><span>აჭარული ხაჭაპური (პატარა)</span><span>12 ₾</span></div>
        <div className="menu-item"><span>აჭარული ხაჭაპური (დიდი)</span><span>17 ₾</span></div>

        <div className="menu-item"><span>იმერული ხაჭაპური (პატარა)</span><span>5 ₾</span></div>
        <div className="menu-item"><span>იმერული ხაჭაპური (საშუალო)</span><span>10 ₾</span></div>
        <div className="menu-item"><span>იმერული ხაჭაპური (დიდი)</span><span>15 ₾</span></div>

        <div className="menu-item"><span>მეგრული ხაჭაპური</span><span>10 ₾</span></div>
        <div className="menu-item"><span>აჭარული ლობიანი მწნილით</span><span>8 ₾</span></div>
        <div className="menu-item"><span>ლობიანი</span><span>4 ₾</span></div>
        <div className="menu-item"><span>ლობიანი ლორით</span><span>4.5 ₾</span></div>

        <div className="menu-item"><span>ფენოვანი ხაჭაპური</span><span>4.5 ₾</span></div>
        <div className="menu-item"><span>ფენოვანი ლობიანი</span><span>3.5 ₾</span></div>
        <div className="menu-item"><span>ფენოვანი ლობიანი ლორით</span><span>4 ₾</span></div>

        <div className="menu-item"><span>გურული ღვეზელი</span><span>5 ₾</span></div>
        <div className="menu-item"><span>კუბდარი</span><span>8 ₾</span></div>
        <div className="menu-item"><span>ჩებურეკი</span><span>5 ₾</span></div>
        <div className="menu-item"><span>კარტოფილის ღვეზელი</span><span>1.5 ₾</span></div>
        <div className="menu-item"><span>სოკოს ღვეზელი</span><span>4 ₾</span></div>
        <div className="menu-item"><span>ღვეზელი სოკოთი და ქათმით</span><span>4 ₾</span></div>
      </div>

      <div className="menu-category">
        <h3>🍕 პიცა და სწრაფი კვება</h3>

        <div className="menu-item"><span>პიცა პეპერონი (დიდი)</span><span>20 ₾</span></div>
        <div className="menu-item"><span>პიცა სერველადით</span><span>10 ₾</span></div>
        <div className="menu-item"><span>ჰამბურგერი</span><span>5 ₾</span></div>
        <div className="menu-item"><span>ჰოთ-დოგი</span><span>3 ₾</span></div>
        <div className="menu-item"><span>კარტოფილი ფრი</span><span>3 ₾</span></div>
      </div>

      <div className="menu-category">
        <h3>🥤 სასმელები</h3>

        <div className="menu-item"><span>კოკა-კოლა 0.5 ლ</span><span>2 ₾</span></div>
        <div className="menu-item"><span>ფანტა 0.5 ლ</span><span>2 ₾</span></div>
        <div className="menu-item"><span>ცივი ჩაი 0.5 ლ</span><span>2.3 ₾</span></div>
        <div className="menu-item"><span>კაპი ფალპი</span><span>2.8 ₾</span></div>
        <div className="menu-item"><span>კოკა-კოლა (ქილა)</span><span>2.2 ₾</span></div>
        <div className="menu-item"><span>ფანტა (ქილა)</span><span>2.2 ₾</span></div>
        <div className="menu-item"><span>კომპოტი</span><span>2.5 ₾</span></div>
        <div className="menu-item"><span>აირანი</span><span>2 ₾</span></div>
      </div>

      <div className="menu-category">
        <h3>☕ ყავა და ლუდი</h3>

        <div className="menu-item"><span>ყავა 3-ში-1</span><span>2 ₾</span></div>
        <div className="menu-item"><span>თურქული ყავა</span><span>2 ₾</span></div>
        <div className="menu-item"><span>ჩამოსასხმელი ლუდი</span><span>2 ₾</span></div>
      </div>

    </section>
  );
}

export default Menu;