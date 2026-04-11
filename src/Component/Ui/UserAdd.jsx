import React from "react";
import Button from "./Button"; 

const UserAdd = ({ name }) => {
  return (
    <li className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 mb-2">
      <span className="text-sm font-semibold text-gray-700">{name}</span>
      <div className="flex gap-2">
        <Button className="bg-green-500 text-[10px] px-2 py-1">edit</Button>
        <Button className="bg-red-500 text-[10px] px-2 py-1">delete</Button>
      </div>
    </li>
  );
};

export default UserAdd;