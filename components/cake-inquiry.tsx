export function CakeInquiry() {
  return (
    <div className="cake-studio cake-studio--direct">
      <aside className="studio-intro" aria-labelledby="order-intro-title">
        <span className="badge" style={{ alignSelf: "flex-start" }}>Place order</span>
        <h2 id="order-intro-title">Let’s make your cake personal.</h2>
        <div className="studio-policies">
          <p>Homemade, fully customized</p>
          <p>Place your order 24 hours prior.</p>
          <p>Pickup only in Ongole</p>
        </div>
        <a className="btn btn-accent" href="https://wa.me/918008823037" target="_blank" rel="noopener noreferrer">Place order</a>
      </aside>
    </div>
  );
}
