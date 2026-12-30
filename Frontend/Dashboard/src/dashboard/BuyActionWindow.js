import GeneralContext from "./GeneralContext";
import {Link} from "react-router-dom";
import { useState,useContext } from "react";
import axios from "axios";
import "./BuyActionWindows.css";

const API_URL = process.env.REACT_APP_API_URL || "https://trading-clone-9aet.onrender.com";

const BuyActionWindow=({uid})=>{
    const [stockQuantity, setStockQuantity]= useState(1);
    const [stockPrice, setstockPrice]= useState(0.0);
   const generalcontext = useContext(GeneralContext);
 const handleBuyClick= async ()=>{
   try{
    const response = await axios.post(`${API_URL}/newOrder`,{
         name:uid,
         qty: stockQuantity,
         price:stockPrice,
         mode:"buy"
      });
      console.log("order place:", response.data)
      generalcontext.closeBuyWindow();
   }
   catch(error){
      console.error("order placed", error);
   }
 };
 const handleCancelClick=()=>{
    generalcontext.closeBuyWindow();
 };
    return(
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
    <fieldset>
    <legend>Qty.</legend>
    <input 
    type="number"
    name="qty"
    id="qty"
    onChange={(e)=>setStockQuantity(e.target.value)}
    value={stockQuantity}
    />
    </fieldset>
    <fieldset>
    <legend>Price</legend>
    <input 
    type="number"
    name="price"
    id="price"
    onChange={(e)=>setstockPrice(e.target.value)}
    value={stockPrice}
    />
    </fieldset>
    </div>
    </div>

   <div className="buttons">
    <span>Margin required ₹140.65</span>
    <div>
        <Link className="btn btn-blue" onClick={handleBuyClick}>
       Buy </Link>
     <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
       Cancel</Link>
    </div>
    </div>
    </div>
  );
};

export default BuyActionWindow;