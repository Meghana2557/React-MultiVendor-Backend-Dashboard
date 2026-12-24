import React, { useState } from 'react'
import { api_url } from '../../data/apiPath'

const AddFirm = () => {

    const [firmName,setFirmName] = useState("")
    const [area,setArea] = useState()
    const [category,setCategory] = useState([])
    const [region,setRegion] = useState([])
    const [offer,setOffer] = useState("")
    const [file,setFile] = useState(null) 

const handleCategoryChange = (e)=>{
    const value = e.target.value
    if(category.includes(value)){
        setCategory(category.filter((item)=> item !== value))
    }
    else{
        setCategory([...category,value])
    }
}

const handleRegionChange = (e)=>{
    const value = e.target.value
    if(region.includes(value)){
        setRegion(region.filter((item)=> item !== value))
    }
    else{
        setRegion([...region,value])
    }
}

const handleFirmSubmit = async(e)=>{
        e.preventDefault()
        try {
            const loginToken = localStorage.getItem("loginToken")
            if(!loginToken){
                console.error("User is not authenticated!")
                return;
            }

            const formData = new FormData();
            formData.append("firmName",firmName)
            formData.append("area",area)
            formData.append("offer",offer)
            formData.append('image', file)

            category.forEach((value)=>{formData.append('category',value)})
            region.forEach((value)=>{formData.append('region',value)})

            const response = await fetch(`${api_url}/firm/add-firm`,{
                method:'POST',
                headers:{
                    'token': `${loginToken}`
                },
                body:formData
            });
            const data = await response.json()

            if(response.ok){
                console.log(data)
                alert("Firm added succesfully!")
                const firmId = data.firmId
                localStorage.setItem("firmId",firmId)
                setFirmName("")
                setArea("")
                setCategory([])
                setRegion([])
                setOffer("")
                setFile(null)
            }else if(data.message === "vendor can have only one firm!"){
                alert("Firm already exists🥗!only one firm can be added")
            }else{
                alert("failed to add Firm!")
            }

        } catch (error) {
            console.error("Error in Adding Firm")
            alert("Error occured in Adding firm details!")
        }
    }

const handleImageUpload = (event)=>{
    const selectedImage = event.target.files[0]
    setFile(selectedImage)
}

  return (
    <div className='firmSection'>
        <form className="tableform" onSubmit={handleFirmSubmit}>
            <h3>Add Firm</h3>
            <label>Firm Name</label>
            <input type='text' name='firmName' value={firmName} onChange={(e)=>setFirmName(e.target.value)}/>
                <br/>
            <label>Firm Area</label>
            <input type='text' name='area' value={area} onChange={(e)=>setArea(e.target.value)}/>
                 <br/>
            {/* <label>Category</label>
            <input type='text' /> */}
            <div className="checkInp">
                <label>Category</label>
                    <div className="inputsContainer">
                        <div className="checkboxContainer">
                            <label>Veg</label>
                            <input type="checkbox" checked={category.includes('Veg')} value="Veg" onChange={handleCategoryChange} />
                    </div>
                    <div className="checkboxContainer">
                            <label>Non Veg</label>
                            <input type="checkbox" checked={category.includes('Non Veg')} value="Non Veg" onChange={handleCategoryChange} />
                    </div>
                    </div>
            </div>
                 <br/>
                   <div className="checkInp">
                <label>Region</label>
                    <div className="inputsContainer">
                        <div className="checkboxContainer">
                            <label>South-indian</label> 
                            <input type="checkbox" checked={region.includes('south-indian')} onChange={handleRegionChange} value="south-indian" />
                    </div>
                    <div className="checkboxContainer">
                            <label>North-indian</label>
                            <input type="checkbox" checked={region.includes('north-indian')} onChange={handleRegionChange} value="north-indian" />
                    </div>

                     <div className="checkboxContainer">
                            <label>Chinese</label>
                            <input type="checkbox" checked={region.includes('chinese')}  onChange={handleRegionChange} value="chinese" />
                    </div>
                     <div className="checkboxContainer">
                            <label>Bakery</label>
                            <input type="checkbox" checked={region.includes('bakery')}  onChange={handleRegionChange} value="bakery"/>
                    </div>
                    </div>
            </div>

            {/* <label>Region</label>
            <input type='text' />
                     <br/> */}
            <label>Offer</label>
            <input type='text' name='offer' value={offer} onChange={(e)=>setOffer(e.target.value)}/>
                     <br/>
           <div className="firmimage">
             <label>Firm Image</label>
            <input type='file' onChange={handleImageUpload} />
                        <br/>
           </div>
            <div className="btn">
                    <button type='submit'>Submit</button>
            </div>

        </form>
    </div>
  )
}

export default AddFirm
