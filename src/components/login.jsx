import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import userdata from "./db/database"
function Login(){
    useEffect(()=>{
        if(localStorage.getItem("user_login")){
            navigate("/home")
        }
    },[])
    const [details, setDetails] = useState({
        username:"",
        password:""
    })
    const navigate = useNavigate()
    const handleclick = () =>{
        if(details.username==="" || details.password===""){
            alert("enter username and password")
            return
        }
        let isvalid = false
        for (let user of userdata){
            if(user.username===details.username && user.password===details.password){
                isvalid = true
                break
            }
        }
        if(isvalid){
            localStorage.setItem("user_login" , details.username)
            navigate("/home")
            return
        }
        if(!isvalid){
            alert("invalid username or password")
            return
        }
        // localStorage.setItem("user_login" , details.username)
        // navigate("/home")
    }
    return (
        <div style={{display:"flex" , flexDirection:"column" , justifyContent:"center", alignItems:"center", width:"200vh",height:"100vh"}}>

        <input type="text" style={{margin:"10px" , width:"200px",height:"30px"}} onChange={(event)=>{setDetails({...details , username:event.target.value})}} /> <br />
        <input type="password" style={{margin:"10px" , width:"200px",height:"30px"}} onChange={(event)=>{setDetails({...details , password:event.target.value})}}/> <br />
        <button style={{margin:"10px" , width:"200px",height:"40px"}} onClick={handleclick}  >submit</button>
        </div>
    )
}
export default Login