import { useRef, useState } from "react"

const App = () => {

  const [users, setUsers] = useState([])
  const inpRef = useRef(null)


  const handleForm = (e)=>{
  
    const user = inpRef.current.value;

    e.preventDefault();
    setUsers((prev)=> [...prev, user])
  }
  console.log(users)
  
  return ( 
    <div>
 
      <form action="" onSubmit={handleForm}>

        <input type="text" placeholder="Name" ref={(e)=> inpRef.current.name = e}  className="border rounded" />

        <button className="border m-3 rounded" type="submit" >Submit</button>


      </form>

    </div>
  )
}
export default App