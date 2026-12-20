import { useState } from "react";
import Login from "./components/Login"
import Register from "./components/Register"

const App = () => {
  
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [usersData, setUsersData] = useState([])

  const change = () =>{
     setIsLoggedin((prev) => !prev);
  }
  
  return (
    <div>

    {
      isLoggedin ? <Login flag={change} setUsersData={setUsersData} /> : <Register flag={change} setUsersData={setUsersData}/>
    }


    </div>
  )
}
export default App