import React from "react";
import "./Card.css";

const Card = (prop) => {
  return (
    <div className="card">
      <img
        src="https://imgs.search.brave.com/gw8VDCEIYzksBwkijerlpZaTk2tTRFH-QV5Wi2E8424/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2M2LzJm/Lzc2L2M2MmY3Njk3/YWQxYWI3NWIyMDZh/ZTNiZjViM2EzY2Fh/LmpwZw"
        alt="" width={222} height={140} style={{backgroundColor: "red", borderRadius: "8px"}}
      />
      <h1>{prop.title}</h1>
      <p>{prop.description}</p>
    </div>
  );
};

export default Card;
