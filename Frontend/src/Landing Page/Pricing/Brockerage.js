import BrokerageTabs from "./BrokerageCalculator/BrokerageTabs.js";
import ChargesTab from "./Charges/ChargesTab.js";

function Brokerage() {
  return (
    <div className="container my-5">
      <BrokerageTabs />
      <h4>Calculate your costs upfront using our brokerage calculator</h4>
      <ChargesTab />
    </div>
  );
}

export default Brokerage;