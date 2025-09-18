import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./header.jsx";
import Body from "./body.jsx";

function Home() {
    const navigate = useNavigate();
    const [count, setcount] = useState(0);

    useEffect(() => {
        if (localStorage.getItem("user_login") == null) {
            navigate("/");
        }
    }, [navigate]);

    return (
        <>
            <Header count={count} />
            <Body count={count} setcount={setcount} />
        </>
    );
}
export default Home;
