export default function Kite() {
  return (
    <div class="accordion" id="accordionPanelsStayOpenExample">
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button
            class="accordion-button "
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#kite"
            aria-expanded="true"
            aria-controls="kite"
          >
            Kite
          </button>
        </h2>
        <div id="kite" class="accordion-collapse collapse ">
          <div class="accordion-body">
            <ul>
              <a href="google.com">
                <li>IPO</li>
              </a>
              <a href="google.com">
                <li>Trading FAQs</li>
              </a>
              <a href="google.com">
                <li>Margin Trading Facility (MTF) and Margins</li>
              </a>
              <a href="google.com">
                <li>Charts and orders</li>
              </a>
              <a href="google.com">
                <li>Alerts and Nudges</li>
              </a>
              <a href="google.com">
                <li>General</li>
              </a>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
