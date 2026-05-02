import React, { useState } from "react";
import { Link, NavLink } from "react-router";

const User = ({ userdta }) => {
  const [isOpen, setOpen] = useState(false);

  const { id, name, address, email, phone, company, website, username } =
    userdta;

  return (
    <div className="border p-4 m-2 rounded w-64">
      <h2 className="text-lg font-semibold mb-2">{name}</h2>

      <p className="text-sm mb-1">
        <span className="font-medium">Email:</span> {email}
      </p>

      <p className="text-sm mb-1">
        <span className="font-medium">Phone:</span> {phone}
      </p>

      <p className="text-sm">
        <span className="font-medium">Company:</span> {company?.name}
      </p>

      <div className="flex gap-2">
        <Link to={`${id}`}>
          <button className="mt-3 px-3 py-1 border rounded text-sm hover:bg-gray-100">
            View Details
          </button>
        </Link>

        <button
          onClick={() => {
            setOpen(!isOpen);
          }}
          className="mt-3 px-3 py-1 border rounded text-sm hover:bg-gray-100"
        >
          {!isOpen ? "Open" : "Hide"}
        </button>
      </div>


     {
        isOpen?  <div className="text-sm space-y-1 p-3 mx-auto my-2 border rounded w-fit bg-gray-50">
        <p className="flex gap-1">
          <span className="font-medium">Username:</span>
          <span className="text-gray-700">{username}</span>
        </p>

        <p className="flex gap-1">
          <span className="font-medium">Address:</span>
          <span className="text-gray-700">{address?.city}</span>
        </p>

        <p className="flex gap-1">
          <span className="font-medium">Website:</span>
          <span className="text-blue-600 underline">{website}</span>
        </p>
      </div> : ""
     }
    </div>
  );
};

export default User;
