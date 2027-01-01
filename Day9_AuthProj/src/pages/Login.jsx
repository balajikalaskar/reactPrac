import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { AuthStore } from "../context/LoginContext";
import { toast } from "react-toastify";

const Login = () => {
  let navigate = useNavigate();

  const {registeredUsers, loggedInUser, setLoggedInUser} = useContext(AuthStore);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formSubmit = (data)=>{
    // console.log(data)

    let user = registeredUsers.find((elem)=>{
        return elem.email === data.email && elem.password === data.password;
    });

    if (!user) {
        toast.error('invalid credentials!')
        reset();
        return;
    }

    setLoggedInUser(user);
    localStorage.setItem('loggedInUser', JSON.stringify(user));

    toast.success(`${user.name} logged in successfully!! congratssss`)

    reset();
    navigate('/main')
  }

  console.log(loggedInUser)
  return (
    <div className="min-h-screen bg-[#09090b] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#111114] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center mx-auto mb-5">
            <span className="text-white text-2xl font-bold">S</span>
          </div>

          <h1 className="text-2xl font-semibold text-white">Welcome back</h1>

          <p className="text-zinc-400 text-sm mt-2">
            Enter your credentials to access your account
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit(formSubmit)} >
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
                required: 'Email is required!'
              })}
            />
            {errors.email && <p>{errors.email.message}</p> }
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-zinc-300"
              >
                Password
              </label>

              <a
                href="#"
                className="text-xs text-violet-400 hover:text-violet-300"
              >
                Forgot password?
              </a>
            </div>

            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition"
              {...register("password", {
                required: 'Password is required!'
              })}
            />
            {errors.password && <p>{errors.password.message}</p> }

          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 accent-violet-600"
            {...register("remember")}
            />

            <label htmlFor="remember" className="text-sm text-zinc-400">
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-lg font-medium text-sm transition cursor-pointer"
          >
            Sign in
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-zinc-400 mt-7">
          Don't have an account?{" "}
          <button
            className="text-violet-400 font-medium hover:text-violet-300"
            onClick={() => navigate("/register")}
          >
            Create account
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
