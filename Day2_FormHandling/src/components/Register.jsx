import { useState } from "react";

const Register = ({ flag, setUsersData }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleForm = (e)=>{

        e.preventDefault();
        setUsersData( prev=> [...prev, formData])
         setFormData({
            name: "",
            email: "",
            password: ""
         })
  }
  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
    console.log(formData);
  };

  return (
    <div>
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-4">
        <div className="w-full max-w-md rounded-lg border border-gray-800 bg-gray-900 p-8 shadow-xl">
          <h2 className="text-white pb-5">Register</h2>
          <form action="" className="flex flex-col space-y-4" onSubmit={handleForm}>
            <input
              required
              value={formData.name}
              type="text"
              name="name"
              placeholder="name"
              className="w-full rounded-md border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              onChange={handleChange}
            />
            <input
              required
              value={formData.email}
              type="text"
              name="email"
              placeholder="email"
              className="w-full rounded-md border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              onChange={handleChange}
            />
            <input
              required
              value={formData.password}
              type="text"
              name="password"
              placeholder="password"
              className="w-full rounded-md border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              onChange={handleChange}
            />

            <button className="w-full rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-200 hover:bg-blue-500" >
              Register
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-400">
            Already have an account
            <span
              className="cursor-pointer font-medium text-blue-400 hover:underline"
              onClick={flag}
            >
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
export default Register;
