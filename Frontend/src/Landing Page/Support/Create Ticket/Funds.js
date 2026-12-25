export default function Funds() {
  return (
    <div class="accordion" id="accordionPanelsStayOpenExample">

          <div class="accordion-item">
      <h2 class="accordion-header">
        <button
          class="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#funds"
          aria-expanded="true"
          aria-controls="funds"
        >
          Funds
        </button>
      </h2>
      <div
        id="funds"
        class="accordion-collapse collapse "
      >
        <div class="accordion-body">
          <ul>
            <li>Add Money</li>
            <li>Withdrawn money</li>
            <li>Add bank accounts</li>
            <li>eMandates</li>
          </ul>
        </div>
      </div>
    </div>
    </div>
  );
}
