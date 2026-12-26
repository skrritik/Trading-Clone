import { useState } from "react";
import { Link } from "react-router-dom";


const Menu = ({ username = "USER" }) => {
let [selectMenu,setSelectMenu]= useState(0);
let [isProfileDropDownOpen, setIsProfileDropDownOpen] = useState(false);

let handleMenu=(index)=>{
  setSelectMenu(index);
}
let handleProfileDropDownOpen=()=>{
  setIsProfileDropDownOpen(!isProfileDropDownOpen);
}
let menuclass= "menu";
let activemenuclass="menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" alt="logo" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link style={{textDecoration:"none"}} to="/" onClick={()=>{handleMenu(0)}} >
            <p className={selectMenu===0 ? activemenuclass: menuclass}>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/orders" onClick={()=>{handleMenu(1)}} >
            <p className={selectMenu===1 ? activemenuclass: menuclass}>Orders</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/holdings" onClick={()=>{handleMenu(2)}} >
            <p className={selectMenu===2 ? activemenuclass: menuclass}>Holdings</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/positions" onClick={()=>{handleMenu(3)}} >
            <p className={selectMenu===3 ? activemenuclass: menuclass}>Positions</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/funds" onClick={()=>{handleMenu(4)}} >
            <p className={selectMenu===4 ? activemenuclass: menuclass}>Funds</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration:"none"}} to="/apps" onClick={()=>{handleMenu(5)}} >
            <p className={selectMenu===5 ? activemenuclass: menuclass}>Apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileDropDownOpen}>
          <div className="avatar">{username.slice(0, 2).toUpperCase()}</div>
          <p className="username">{username}</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
