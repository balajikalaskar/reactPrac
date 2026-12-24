import { useForm } from "react-hook-form";

const Form = ({fn}) => {
  

  let {register, handleSubmit, reset, formState: {errors}} = useForm();
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 p-4">

      <button
          type="button"
          aria-label="Close modal"
          className="absolute top-[42.4vh] left-[60vw] rounded-full p-2 text-white hover:bg-gray-100 hover:text-gray-600 transition-colors cursor-pointer"
          onClick={fn}
          
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      <form className="w-full max-w-sm space-y-4 rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-lg" onSubmit={handleSubmit((data)=> {console.log(data)} )}>
        <h2 className="text-xl font-bold text-white">Register</h2>

        <input
          {...register("Name")}
          type="text"
          placeholder="Name"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
        />

        <input
          {...register("Email")}
          type="email"
          placeholder="Email"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
        />

          <input
          {...register("Role")}
          type="text"
          placeholder="Role"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
        />
        
        

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-500"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Form;
