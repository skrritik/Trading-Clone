export default function Annual(){
    return (
       <div className="container">
            <h4>Demat AMC (Annual Maintenance Charge)</h4>
            <div className="table-responsive border rounded">            
                <table className="table align-middle mb-0">

            <thead>
                <tr>
                <th>Value of holdings</th>
                <th>AMC</th>
                </tr>
            </thead>
            <tbody>
            
               <tr>
                <td>Up to ₹4 lakh</td>
                <td>Free</td>
               </tr>
               <tr>
                <td>₹4 lakh – ₹10 lakh</td>
                <td>₹100 per year + 18% GST, charged quarterly</td>
               </tr>
               <tr>
                <td>Above ₹10 lakh</td>
                <td>₹300 per year + 18% GST, charged quarterly</td>
               </tr>
               	
 
            </tbody>

            </table>
            </div>

        </div>
    )
}