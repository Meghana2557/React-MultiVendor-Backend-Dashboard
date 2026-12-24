import React from 'react'

const Sidebar = ({showaddFirmHandler,showaddProductHandler,showallproductsHandler,showFirmTitle}) => {
  
  return (
    <div className='sideBarSection'>
        <ul>
          {showFirmTitle ?  <li onClick={showaddFirmHandler}>Add Firm</li> : ""}
            <li onClick={showaddProductHandler}>Add Product</li>
            <li onClick={showallproductsHandler}>All Products</li>
            <li>User Details</li>
        </ul>
    </div>
  )
}

export default Sidebar
