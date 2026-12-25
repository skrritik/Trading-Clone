export default function AccountOpening() {
  return (
    <div class="accordion" id="accordionPanelsStayOpenExample">
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button
            class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#acopening"
            aria-expanded="true"
            aria-controls="acopening"
          >
            Account Opening
          </button>
        </h2>
        <div id="acopening" class="accordion-collapse collapse ">
          <div class="accordion-body">
            <ul>
              <a href="google.com">
                <li>Resident individual</li>
              </a>
              <a href="google.com">
                <li>Minor</li>
              </a>
              <a href="google.com">
                <li>Non Resident Indian (NRI)</li>
              </a>
              <a href="google.com">
                <li>Company, Partnership, HUF and LLP</li>
              </a>
              <a href="google.com">
                <li>Glossary</li>
              </a>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
