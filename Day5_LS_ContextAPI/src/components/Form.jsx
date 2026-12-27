import { useForm } from "react-hook-form";

const Form = ({ fn, users, setUsers, updatedData }) => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: updatedData,
  });
  const data = (data) => {
    console.log(data);
    let arr = [...users, data]
    setUsers(arr);
    localStorage.setItem("users", JSON.stringify(arr));
    reset();
    fn();
  };

 

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 p-4">
      <button
    type="button"
    aria-label="Close modal"
    onClick={fn}
    className="absolute right-3 top-3 z-10 text-white"
  >
    ✕
  </button>
      <form
        className="w-full max-w-sm space-y-4 rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-lg"
        onSubmit={handleSubmit(data)}
      >
        <h2 className="text-xl font-bold text-white">Register</h2>

        <input
          {...register("name", {
            required: "Name is required!",
            minLength: {
              value: 3,
              message: "Name should be between 3 to 25 chars",
            },
            maxLength: {
              value: 25,
              message: "Name cannot exceed 25 characters",
            },
          })}
          
          type="text"
          placeholder="Name"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
        />

        <p className="text-red-600"> {errors.name?.message} </p>

        <input
          {...register("email", {
            required: "Email is required!",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
          

          type="email"
          placeholder="Email"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
        />

        <p className="text-white"> {errors.email?.message} </p>

        <input
          {...register("username", {
            required: "username is required!",
          })}
          

          type="text"
          placeholder="username"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
        />

        <p className="text-white"> {errors.username?.message} </p>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-500" 
        >
          Sign Up
        </button>
      </form>
      <button>cancel</button>
    </div>
  );
};

export default Form;
