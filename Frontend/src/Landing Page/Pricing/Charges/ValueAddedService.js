export default function ValueAddedService(){
    return (
        <div className="container">
            <h4> Charges for optional value added services</h4>
            <div className="table-responsive border rounded">            
                <table className="table align-middle mb-0">

            <thead>
                <tr>
                <th>Service	</th>
                <th>Billing Frequency</th>
                <th>Charges</th>
                </tr>
            </thead>
            <tbody>
               
               <tr>
                <td>Tickertape</td>
                <td>Monthly / Quarterly / Annual</td>
                <td>Free: 0 | Pro: 249/699/2399</td>
               </tr>
               <tr>
                <td>Smallcase</td>
                <td>Per transaction	Buy & Invest</td>
                <td> More: 100 | SIP: 10</td>
               </tr>
               <tr>
                <td>Kite Connect</td>
                <td>Monthly	</td>
                <td>Connect: 500 | Personal: Free</td>
               </tr>
           
 
            </tbody>

            </table>
            </div>

        </div>
    )
}