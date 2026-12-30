import AccountOpening from "./Account_Opening";
import Coin from "./Coin";
import Console from "./Console";
import Funds from "./Funds";
import Kite from "./Kite";
import YourZerodhaAccount from "./Your_Zerodha_Account";
import './ticket.css'
export default function Tickets(){
    return(
        <div className="container">
        <AccountOpening/>
          
            <YourZerodhaAccount/>
          
          
            <Kite/>
          
          
            <Funds/>
          
          
            <Console/>
          
          
            <Coin/>
          
</div>
      
    )
}