export default function Coin() {
  return (
    <div class="accordion" id="accordionPanelsStayOpenExample">

          <div class="accordion-item">
      <h2 class="accordion-header">
        <button
          class="accordion-button"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#coin"
          aria-expanded="true"
          aria-controls="coin"
        >
          Coin
        </button>
      </h2>
      <div
        id="coin"
        class="accordion-collapse collapse "
      >
        <div class="accordion-body">
          <ul>
            <li>Mutual funds</li>
            <li>National Pension Scheme</li>
            <li>Fixed Deposit (FD)</li>
            <li>Features on Coin</li>
            <li>Payment and Orders</li>
            <li>General</li>
          </ul>
        </div>
      </div>
    </div>
    </div>
  );
}
