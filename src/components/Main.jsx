import React from "react";
import "./styles/Main.scss";
import { Facebook, Instagram, LinkedIn, Twitter } from "@mui/icons-material"; // ✅ added Twitter
import sabubhuju from './assets/sabubhuju.png';

const Main = () => {
  return (
    <div className="main">
      <div className="main__container">
        <div className="main__content">
          <div className="text">
            <p>Hello Everyone!</p>
            <h1>I am Sabu</h1>
            <p>Front-end Developer & Designer</p>

            <div className="icons">
              <Twitter className="icon" />
              <Instagram className="icon" />
              <Facebook className="icon" />
              <LinkedIn className="icon" />
            </div>

            <div className="buttons">
                <button>See Me </button>
                <button>Hire Me</button>
            </div>

        
          </div>
        </div>

        <div className="main_img">
            <img src={sabubhuju} alt="" srcset="" />
               
        </div>
      </div>
    </div>
  );
};

export default Main;
