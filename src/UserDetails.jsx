import React from "react";
import { useLoaderData, useNavigate } from "react-router";

const UserDetails = () => {
  const { name, address, email, website, phone } = useLoaderData();
  const navigate = useNavigate()
  const handleBack = ()=>{
    navigate(-1)
  }

  return (
    <div className="p-6">
      <div className="max-w-md flex flex-col items-center mx-auto border p-4 rounded">
        <h1 className="text-xl font-semibold mb-3">{name}</h1>

        <p>City: {address?.city}</p>
        <p>Email: {email}</p>
        <p>Phone: {phone}</p>
        <p>Website: {website}</p>

      <button onClick={handleBack} className="mt-4 px-4 py-2 w-1/3 hover:cursor-pointer bg-blue-600 text-white rounded hover:bg-blue-700 transition">
  Back
</button>
      </div>

      
    </div>
  );
};

export default UserDetails;