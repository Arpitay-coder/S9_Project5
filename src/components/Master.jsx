import { Link , useLocation } from "react-router-dom"
import{useState} from "react"
import "../components/styles.css"


function Master() {
     const location = useLocation();
     const [message, setMessage] = useState("");
    return (
        <>
        
            <div className="head">
                <Link to="/" state={{course:"CSE1"}}>Main</Link>
                <Link to="/home" state={{course:"CSE2"}}>Home</Link>
                <Link to="/about" state={{course:"CSE3"}}>About</Link>
                <Link to="/Contact" state={{course:"CSE4"}}>Contact</Link>
                <Link to="/home" state={{ course: message }}>Home</Link>
                <br></br>
                <h1>This is the main page u know!!!!</h1>
            </div>
             <p>I'm belongs to ---{location.state?.course}</p>
             <input
          type="text"
          placeholder="Enter Message"
          style={{
            width: 400,
            height: 100,
            padding: 10,
            color: "blue",
            backgroundColor: "yellow",
            fontSize: 20,
          }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
             </>
    )
}

export default Master