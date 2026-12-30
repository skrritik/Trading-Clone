// import { positions } from "../data/data.js";
import axios from "axios";
import {useState, useEffect} from "react"

const API_URL = process.env.REACT_APP_API_URL || "https://trading-clone-9aet.onrender.com";

export default function Positions() {
  let [allPosition,setAllPosition]=useState([]);
  useEffect(()=>{
    axios.get(`${API_URL}/allpositions`).then((res)=>{
      console.log(res.data);
      setAllPosition(res.data);
    })
  },[]);
  return (
    <>
      <h3 className="title">Positions ({allPosition.length}) </h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Day chg.</th>
          </tr>

          {allPosition.map((stock, index) => {
            const TotalCost = stock.avg * stock.qty;
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - TotalCost;
            const profClass = isProfit >= 0.0 ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty.toFixed(2)} </td>
                <td>{stock.avg.toFixed(2)} </td>
                <td>{stock.price.toFixed(2)} </td>
                <td className={profClass}>{isProfit.toFixed(2)}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div>
    </>
  );
}
