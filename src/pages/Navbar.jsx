import React from "react"
import "../styles/Navbar.css"
import  logo from"../assets/logo.svg"
import {Link} from "react-router-dom"
import Home from "./Home";
import burger from "../assets/burger.svg"

function Navbar(){
     
  
    return(
        <>
        <div className="one">
            <div className="nav-mob">
            <div className="logo"><img src={logo} alt="" /></div>
            <div className="burger"><img src={burger} alt="" /></div>
            </div>
            <div className="middle">
            <h2 className="text"><Link to="/">Home</Link></h2>
            <h2 className="text"><Link to='/products'>Products</Link></h2>
            <h2 className="text">About</h2>
            </div>
            <div className="button" >
                <button className="nav-button"><div className="nav-button-text">CONTACT</div></button>
            </div>
         </div>
         
        <div className="side-nav">
            <div className="side-img">
            <div><img src={logo} alt="" /></div>
            </div>
            <div className="side-content">
                <div className="side-text">Home</div>
                <div className="side-text">Products</div>
                <div className="side-text">About</div>
            </div>
            
        </div>
    
      
      </>
     );
}
export default Navbar