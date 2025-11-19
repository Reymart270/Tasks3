import React from "react";
import { Link } from "react-router";

export default function NavBar() {
  return (
    <header className="w-full bg-blue-500 shadow-sm hover-shadow-md transition-">
      <div className="h-12 flex items-start justify-start">
        <h1 className="text-white text-sm ml-4   mt-2 font-bold px-4 pt-2">
          Task App
        </h1>
        <div className="h-12 flex items-start justify-start">
          <h1 className="text-white text-sm ml-270 hover:underline mt-2 font-bold px-4 pt-2">
            <Link to="/all-tasks"> All Task</Link>
          </h1>
        </div>
      </div>
    </header>
  );
}
