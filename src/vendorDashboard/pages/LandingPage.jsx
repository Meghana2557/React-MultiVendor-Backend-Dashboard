import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import Sidebar from '../Components/Sidebar'
import Login from '../Components/Forms/Login'
import Register from '../Components/Forms/Register'
import AddFirm from '../Components/Forms/AddFirm'
import AddProduct from '../Components/Forms/AddProduct'
import Welcome from '../Components/Welcome'
import AllProducts from '../Components/AllProducts'

const LandingPage = () => {

        const [showLogin,setShowLogin] = useState(false)
        const [showRegister,setShowRegister] = useState(false)
        const [showaddFirm,setShowaddFirm] = useState(false)
        const [showaddProduct,setShowaddProduct] = useState(false)
        const [showWelcome,setShowWelcome] = useState(false)
        const [showallproducts,setShowallproducts] = useState(false)
        const [showLogout,setShowLogout] = useState(false)
        const [showFirmTitle,setShowFirmTitle] = useState(true)

        useEffect(()=>{
          const loginToken = localStorage.getItem("loginToken")
          if(loginToken){
            setShowLogout(true)
          }
        },[])

        useEffect(()=>{
          const firmName = localStorage.getItem("firmName")
          if(firmName){
            setShowFirmTitle(false)
          }
        },[])

        const logOutHandler = ()=>{
          confirm("Are you sure to Logout?")
          localStorage.removeItem("loginToken")
          localStorage.removeItem("firmId")
          localStorage.removeItem("firmName")
          setShowLogout(false)
          setShowFirmTitle(true)
        }

        const showLoginHandler = ()=>{
          setShowLogin(true)
          setShowRegister(false)
          setShowaddFirm(false)
          setShowaddProduct(false)
           setShowWelcome(false)
        }
        const showRegisterHandler = ()=>{
          setShowRegister(true)
          setShowLogin(false)
          setShowaddFirm(false)
          setShowaddProduct(false)
           setShowWelcome(false)
        }
        const showaddFirmHandler = ()=>{
          if(showLogout){
          setShowaddFirm(true)
          setShowLogin(false)
          setShowRegister(false)
          setShowaddProduct(false)
           setShowWelcome(false)
          }
          else{
            alert("please login")
            setShowLogin(true)
          }
        }
        const showaddProductHandler = ()=>{
            if(showLogout){
          setShowaddProduct(true)
          setShowaddFirm(false)
          setShowLogin(false)
          setShowRegister(false)
          setShowWelcome(false)
            }
            else{
                alert("please login")
                setShowLogin(true)
            }
        }

        const showWelcomeHandler = () =>{
          setShowWelcome(true)
          setShowaddProduct(false)
          setShowaddFirm(false)
          setShowLogin(false)
          setShowRegister(false)
        }

        const showallproductsHandler = ()=>{
          if(showLogout){
          setShowallproducts(true);
          setShowWelcome(false)
          setShowaddProduct(false)
          setShowaddFirm(false)
          setShowLogin(false)
          setShowRegister(false)
          }
          else{
            alert("please login")
            setShowLogin(true)
          }
        }

  return (
   <>
        <section className='landingSection'>
            <Navbar showLoginHandler = {showLoginHandler} showRegisterHandler={showRegisterHandler} showLogout={showLogout} logOutHandler = {logOutHandler}/>
            
            <div className="collection">
            <Sidebar showaddFirmHandler={showaddFirmHandler} showaddProductHandler={showaddProductHandler} showallproductsHandler={showallproductsHandler} showFirmTitle={showFirmTitle}/>

            {showLogin && <Login showWelcomeHandler={showWelcomeHandler}/>}
            {showRegister && <Register showLoginHandler={showLoginHandler}/>}

            {showaddFirm  && showLogout && <AddFirm/>}
            {showaddProduct && showLogout && <AddProduct/> }
            {showWelcome && <Welcome/> }
            {showallproducts && showLogout && <AllProducts/> }
            </div>
            
        </section>
   </>
  )
}

export default LandingPage
