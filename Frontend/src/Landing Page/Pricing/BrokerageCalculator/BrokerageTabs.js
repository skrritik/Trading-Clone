import { useState } from "react";
import EquityTable from "./EquityTable.js";
import CurrencyTable from "./CurrencyTable.js";
import CommodityTable from "./CommodityTable.js";

function BrokerageTabs() {
  const [tab, setTab] = useState("equity");

  return (
    <>
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${tab === "equity" && "active"}`}
            onClick={() => setTab("equity")}
          >
            Equity
          </button>
        </li>

        <li className="nav-item">
          <button
            className={`nav-link ${tab === "currency" && "active"}`}
            onClick={() => setTab("currency")}
          >
            Currency
          </button>
        </li>

        <li className="nav-item">
          <button
            className={`nav-link ${tab === "commodity" && "active"}`}
            onClick={() => setTab("commodity")}
          >
            Commodity
          </button>
        </li>
      </ul>

      {tab === "equity" && <EquityTable />}
      {tab === "currency" && <CurrencyTable />}
      {tab === "commodity" && <CommodityTable />}
    </>
  );
}

export default BrokerageTabs;