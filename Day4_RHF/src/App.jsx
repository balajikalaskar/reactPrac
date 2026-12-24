import Form from "./components/Form"
import Navbar from "./components/Navbar"
import Usercards from "./components/Usercards"
import { useState } from "react"


const App = () => {
  
  console.log("re renderiingggggg")
  
  const [toggle, setToggle] = useState(true);
  console.log(toggle)
  const closeForm = ()=> {
    setToggle((prev)=> !prev);
  }
  
  return (
    <div>
      <Navbar fn={closeForm}/>
      
      { toggle ? <Form fn={closeForm} /> : <Usercards  /> }

    </div>
  )
}
export default App