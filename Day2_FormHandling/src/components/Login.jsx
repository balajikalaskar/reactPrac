const Login = ({flag}) => {
  return (
 <div class="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-4">
  <div class="w-full max-w-md rounded-lg border border-gray-800 bg-gray-900 p-8 shadow-xl">
    <h2 className="text-white pb-5">Login</h2>
    <form action="" class="flex flex-col space-y-4">
      <input
        type="text"
        name="email"
        placeholder="email"
        class="w-full rounded-md border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
      />
      <input
        type="text"
        name="password"
        placeholder="password"
        class="w-full rounded-md border border-gray-700 bg-gray-800 px-4 py-2 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
      />

      <button class="w-full rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-200 hover:bg-blue-500">
        Login
      </button>
    </form>

    <p class="mt-6 text-center text-sm text-gray-400">
      Don't have an account
      <span class="cursor-pointer font-medium text-blue-400 hover:underline" onClick={flag}>Register here</span>
    </p>
  </div>
</div>


  )
}
export default Login