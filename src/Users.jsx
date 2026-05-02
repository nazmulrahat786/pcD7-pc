import React from "react";
import { useLoaderData } from "react-router";
import User from "./User";

const Users = () => {
  const userData = useLoaderData();

  return (
    <div className="flex flex-col  items-center">
      <h1 className="text-center font-bold my-2">
        Total Users {userData.length}
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

{userData.map(userdta => <User userdta={userdta} key={userdta.id}></User>)}


      </div>
    </div>
  );
};

export default Users;
