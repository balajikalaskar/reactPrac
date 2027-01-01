import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { AuthStore } from "../context/LoginContext";

const Register = () => {
  let navigate = useNavigate();
    console.log("test")
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();


  const { registeredUsers, setRegisteredUsers } = useContext(AuthStore)

  const formSubmit = (data) => {

    let user = [...registeredUsers, data]
    setRegisteredUsers(user)
    localStorage.setItem('registeredUsers', JSON.stringify(user))
    reset();
  }
  console.log(registeredUsers)
  return (
    <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-[#111114] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center mx-auto mb-5">
            <span className="text-white text-2xl font-bold">S</span>
          </div>

          <h1 className="text-2xl font-semibold text-white">
            Create an account
          </h1>

          <p className="text-zinc-400 text-sm mt-2">
            Fill in your details to get started
          </p>
        </div>

        {/* Form */}
        <form
  className="space-y-5"
  onSubmit={handleSubmit(formSubmit, (errors) => {
    console.log("Validation errors:", errors);
  })}
  noValidate
>
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-zinc-300 mb-2"
            >
              Full name
            </label>

            <input
              type="text"
              id="name"
              placeholder="John Doe"
              className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition"
              {...register('Name', {
                required: "Name is required!",
                minLength: {
                    value: 3,
                    message: "Min 3 character req!"
                }
              })}
            />

            {errors.Name && (
  <p className="text-red-500 text-sm mt-1">
    {errors.Name.message}
  </p>
)}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-300 mb-2"
            >
              Email address
            </label>

            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition"
              {...register("email", {
                required: "Email is required!",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address.",
                },
              })}
            />
           {errors.email && (
  <p className="text-red-500 text-sm mt-1">
    {errors.email.message}
  </p>
)}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-zinc-300 mb-2"
            >
              Password
            </label>

            <input
              type="password"
              id="password"
              placeholder="Create a password"
              className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition"
              {...register('password', {
                required: 'Password is required!',
                minLength: {
                    value: 8,
                    message: "Password should be at least 8 chars long! "
                }
              })}
            />

            {errors.password && <p> {errors.password.message} </p> }
            
          </div>

          

          {/* Terms */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="terms"
              className="w-4 h-4 mt-0.5 accent-violet-600"
              {...register("terms")}
            />

            <label htmlFor="terms" className="text-xs text-zinc-400 leading-5">
              I agree to the{" "}
              <a href="#" className="text-violet-400 hover:text-violet-300">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-violet-400 hover:text-violet-300">
                Privacy Policy
              </a>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-lg font-medium text-sm transition cursor-pointer"
          >
            Create account
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-zinc-400 mt-7">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-violet-400 font-medium hover:text-violet-300"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
