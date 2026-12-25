import Form from "./components/Form"
import Navbar from "./components/Navbar"
import Usercards from "./components/Usercards"
import { useState, useEffect } from "react"


const App = () => {
  
  console.log("re renderiingggggg")
  
  const [toggle, setToggle] = useState(false);
  console.log(toggle)
  const closeForm = ()=> {
    setToggle((prev)=> !prev);
  }


  const [users, setUsers] = useState([]);

  const getUsers = async ()=>{

    const data = await fetch ("https://jsonplaceholder.typicode.com/users")

    const res = await data.json();
    setUsers(res);
  }

  useEffect(()=> {
      getUsers ();
  }, [])

  console.log(users)

  
  return (
    <div>
      <Navbar fn={closeForm}/>
      
      { toggle ? <Form fn={closeForm} setUsers={setUsers} users={users} /> : <Usercards setUsers={setUsers} users={users} fn={closeForm} /> }


        

    </div>
  )
}
export default App