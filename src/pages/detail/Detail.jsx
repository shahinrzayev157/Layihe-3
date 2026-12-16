import React from "react";
import { useLocation } from "react-router-dom";


function Detail() {
  const location = useLocation();
  const item = location?.state.item;
  return (
    <>
      <div className="sekil-text flex  justify-evenly w-[88%] m-auto">
        <img src={item.image} className="w-[40%] rounded-[5px] h-[70vh] object-cover " alt="" />
        <div className="text flex flex-col gap-[15px]">
          <h1 className="font-[550] text-[30px]">{item.title}</h1>
          <p className="text-[#828282]">{item.description}</p>
          <p className="font-[550]">${item.price}</p>
          <p className="text-[#828282]">{item.info}</p>
          <button className="w-[30vw] bg-black text-white text-[15px] p-[5px] rounded-[6px]">Add to cart</button>
        </div>
      </div>
    </>
  );
}

export default Detail;