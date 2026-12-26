import { useEffect, useState } from "react";

const Usercards = ({ setUsers, setUpdatedData , users, fn }) => {
  console.log(users);

  const deleteUser = (id) => {
    const user = users.filter((user, index) => index != id);

    setUsers(user);
  };

  const editProfile = (user)=>{
    fn();
    setUpdatedData(user)
  }
  
  return (
    <div className="bg-gray-900 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-8">
      {users.map((users, index) => {
        return (
          <div
            className="max-w-sm mx-auto bg-zinc-900 rounded-2xl shadow-lg border border-zinc-800 p-6 flex flex-col items-center text-center transition-colors hover:border-zinc-700"
            key={index}
          >
            <div className="relative mb-4">
              <img
                src="https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="User profile picture"
                className="w-24 h-24 rounded-full object-cover ring-4 ring-zinc-800"
              />
            </div>

            <h2 className="text-xl font-semibold text-zinc-100 tracking-tight">
              {users.name}
            </h2>

            <p className="text-sm text-zinc-400 mt-1">{users.email}</p>

            <span className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {users.username}
            </span>

            <button className="text-white m-2 pl-4 pr-4 rounded-l border cursor-pointer" onClick={()=>{editProfile(users)}}>
              Edit
            </button>
            <button
              className="border text-white bg-red-500 pl-4 pr-4 mt-2 rounded-l cursor-pointer"
              onClick={() => {
                deleteUser(index);
              }}
            >
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
};
export default Usercards;
