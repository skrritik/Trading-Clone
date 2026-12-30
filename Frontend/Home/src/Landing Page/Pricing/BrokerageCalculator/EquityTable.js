function EquityTable() {
  return (
    <div className="table-responsive border rounded">
     <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th></th>
                <th>Equity Delivery</th>
                <th>Equity Intraday</th>
                <th>F&O Futures</th>
                <th>F&O Options</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Brokerage</td>
                <td>Zero Brokerage</td>
                <td>0.03% or ₹20/order</td>
                <td>0.03% or ₹20/order</td>
                <td>Flat ₹20/order</td>
              </tr>

              <tr>
                <td>STT/CTT</td>
                <td>0.1%</td>
                <td>0.025%</td>
                <td>0.05%</td>
                <td>0.15%</td>
              </tr>

              <tr>
                <td>Transaction Charges</td>
                <td>NSE: 0.00307%</td>
                <td>NSE: 0.00307%</td>
                <td>NSE: 0.00183%</td>
                <td>NSE: 0.03553%</td>
              </tr>

              <tr>
                <td>GST</td>
                <td>18%</td>
                <td>18%</td>
                <td>18%</td>
                <td>18%</td>
              </tr>
            </tbody>
          </table>
    </div>
  );
}

export default EquityTable;