import { useRef, useState } from "react"
import Login from "./componenets/Login";

const App = () => {

  const inpref = useRef({});

  const [formData, setformData] = useState([]);

  const handleForm = (e)=>{
    e.preventDefault();
    const user = {
      name: inpref.current.name.value,
      email: inpref.current.email.value,
    }

    setformData(prev => [...prev, user] );
    
  }
  console.log(formData)
  
  const [toggle, setToggle] = useState(true)

  const closeLogin = ()=>{

    setToggle(prev => !prev);
  }
  console.log(toggle)

  return ( 
    <div>

    {toggle ? <button className="border rounded p-1 m-4 cursor-pointer" onClick={closeLogin}>Login</button> : <Login fn={closeLogin} /> }

      
      
      
      
      
      
      <form action=""   onSubmit={handleForm}>

        <input type="text" placeholder="Name" name="name"  ref={(e)=> inpref.current.name = e}  className="border rounded" />

        <input type="text" placeholder="email" name="email"   className="border rounded"  ref={(e)=> inpref.current.email = e}/>

        <button className="border m-3 rounded" type="submit" >Submit</button>

      </form>

      {/* <div>
        {formData.map((e)=> <h3>{e.name}</h3>  )}
      </div> */}

    </div>
  )
}
export default App