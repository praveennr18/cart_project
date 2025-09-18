import { useState } from 'react';
import item from "./db/items"

function Body({count , setcount}){
    const handleclick=()=>{
        setcount(count+1)
        console.log(count)
    }

    const handlesearch=()=>{
        let temp = []
        item.map((items)=>{
            if(items.name.toLowerCase().includes(search.toLowerCase())){
                temp.push(items)
            }
        })
        setdata(temp)
 
    }
    const [data  , setdata] = useState(item)
    const [search , setsearch] = useState("")
    return (
        <>
        <div className="search" style={{textAlign:"center" , justifyContent:"center"}}>
        <input type="search" label="search" onChange={(event)=>{setsearch(event.target.value)}} />
        <button onClick={handlesearch}>search</button>
        </div>
        <div className="container" style={{display:"flex" , flexDirection:"row" , flexWrap:"wrap" , justifyContent:"center", gap:"100px"} }>
        
        {
            data.map((items)=>(
                <div >
                <h1>{items.name}</h1>
                <h2>{items.price}</h2>
                <button onClick={handleclick}>add to cart</button>
                </div>
            ))
        }

        </div>
        </>
    )
}
export default Body

