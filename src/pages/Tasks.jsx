import React from "react";

function Tasks() {
  return (
    <div>
      <header className="w-full bg-blue-500 shadow-sm hover-shadow-md transition-">
        <div className="h-12 flex items-start justify-start">
          <h1 className="text-white ml-4 mt-2  font-medium text-large px-4 pt-2">
            Task App
          </h1>
          <div className="h-12 flex items-start justify-start">
            <h1 className="flex text-white text-sm ml-270 mt-2 font-bold px-4 pt-2">
              All Task
            </h1>{" "}
          </div>
        </div>
      </header>
      <div className="font-mdeium font-bold flex items-center justify-center mt-10 text-3xl">
        Task List
      </div>
      <div className=" flex ml-100 mt-15 text-center justfy-center  bg-yellow-500 h-50 w-130 rounded-l-lg rounded-r-lg">
        Hi
      </div>
    </div>
  );
}

export default Tasks;
