export default function AcOpening(){
    return (
        <div className="container">
            <h4>Charges for account opening</h4>
            <div className="table-responsive border rounded">            
                <table className="table align-middle mb-0">

            <thead>
                <tr>
                <th>Type of Account</th>
                <th>Charges</th>
                </tr>
            </thead>
            <tbody>
               
               <tr>
                <td>Individual Account</td>
                <td>Free</td>
               </tr>
               <tr>
                <td>Minor account</td>
                <td>Free</td>
               </tr>
               <tr>
                <td>NRI account</td>
                <td>₹ 500</td>
               </tr>
               <tr>
                <td>HUF account</td>
                <td>Free (online) / ₹ 500 (offline)</td>
               </tr>
               <tr>
                <td>Individual Account</td>
                <td>Free</td>
               </tr>
               <tr>
                <td>Partnership, LLP, and Corporate accounts</td>
                <td>(offline only)	₹ 500</td>
               </tr>

	 
 
            </tbody>

            </table>
            </div>

        </div>
    )
}