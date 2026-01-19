import React from "react";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
    <div className="container-fluid bg-primary">
      <div className="row text-center text-light p-2">
        <div className="my-3">
          <h3>Contact Us</h3>
          <p>
            <span className="fs-5 mx-2">
              <IoMdMail />
            </span>
            asdfgh@gmail.com
          </p>
          <p>
            <span className="fs-5 mx-2">
              <IoPhonePortraitOutline />
            </span>
            9876543234
          </p>
          <h5>Connect With Us</h5>
          <p>
            <FaWhatsapp className="fs-5 mx-2" />
            <FaInstagram className="fs-5 mx-2" />
            <FaLinkedin className="fs-5 mx-2" />
          </p>
          <p>
            <i>Designed & built with ❤️ using</i>React
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
