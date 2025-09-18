import { useNavigate } from "react-router"

function Header({count}){
    const naviagte = useNavigate()
    const handlelogout=()=>{
        localStorage.removeItem("user_login" )
        naviagte("/")
     }
    return (
        <>
        <h1>Cart Items: {count}</h1>
        <button onClick={handlelogout}>logout</button>
        </>
    )
}
export default Header