import React from 'react'

const Navbar = ({showLoginHandler,showRegisterHandler,showLogout,logOutHandler}) => {

  const firmName = localStorage.getItem("firmName")

  return (
    <div className="navSection">
        
        <div className="company">
            Vendor Dashboard
        </div>
          <div className="firmName">
            <h4>Welcome {firmName}👋</h4>
          </div>
        <div className="userAuth">
                    {!showLogout ? <> 
                    <span onClick={showLoginHandler} style={{ textDecoration: "underline", cursor: "pointer" }}> Login / </span>
                    <span onClick={showRegisterHandler} style={{ textDecoration: "underline", cursor: "pointer" }}> Register </span>  
                    </> : <span onClick={logOutHandler}>Logout</span>  }          
        </div>
    </div>
  )
}

export default Navbar
