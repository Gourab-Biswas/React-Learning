import React, { useEffect, useState } from "react";
import footerData from "../api/footerData.json";

import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";

const Footer = () => {
  const [fData, setFData] = useState([]);

  useEffect(() => {
    setFData(footerData);
  }, []);

  const fIcons = {
    MdPlace: <MdPlace size={28} />,
    IoCallSharp: <IoCallSharp size={28} />,
    TbMailPlus: <TbMailPlus size={28} />,
  };

  return (
    <footer>
      <div className="container grid">
        {fData.map((curElem, idx) => {
          return (
            <div key={idx} className="footer-card">
              <div className="f-icon">{fIcons[curElem.icon]}</div>
              <div className="f-content">
                <h2>{curElem.title}</h2>
                <h3>{curElem.details}</h3>
              </div>
            </div>
          );
        })}
      </div>
     <div className="hr"></div>
      <div className="copy">
        <p className="copyright">
          &copy; {new Date().getFullYear()} Gourab Biswas. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
