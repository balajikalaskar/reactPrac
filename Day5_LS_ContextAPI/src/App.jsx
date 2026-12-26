import Form from "./components/Form";
import Navbar from "./components/Navbar";
import Usercards from "./components/Usercards";
import { useState, useEffect } from "react";

const App = () => {

  const [updatedData, setUpdatedData] = useState(null)

  const [toggle, setToggle] = useState(false);
  console.log(toggle);
  const closeForm = () => {
    setToggle((prev) => !prev);
  };

  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });

  const getUsers = async () => {
    const res = await data.json();
    setUsers(res);
  };

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  console.log(users);
  console.log(updatedData)

  return (
    <div>
      <Navbar fn={closeForm} />

      {toggle ? (
        <Form updatedData={updatedData} fn={closeForm} setUsers={setUsers} users={users} />
      ) : (
        <Usercards setUpdatedData={setUpdatedData} setUsers={setUsers} users={users} fn={closeForm} />
      )}
    </div>
  );
};
export default App;
