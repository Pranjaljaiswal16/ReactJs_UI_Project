import React from "react";

const RightCartContent = (props) => {
  return (
    <>
      <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
        <h2 className="bg-white rounded-full text-xl font-semibold p-3 h-10 w-12 flex justify-center items-center text-center">
          1
        </h2>

        <div>
          <p className="text-xl leading-relax text-white mb-14">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
            deleniti quas, laborum incidunt possimus illum.
          </p>

          <div className="flex justify-between items-center">
            <button className="bg-blue-600 text-white font-medium px-7 py-2 rounded-full cursor-pointer">
              {/* Satisfied */}
              {props.tags}
            </button>
            <button className="bg-blue-600 text-white font-medium px-4 py-2 rounded-full cursor-pointer">
              <i className="ri-arrow-right-long-line"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RightCartContent;
