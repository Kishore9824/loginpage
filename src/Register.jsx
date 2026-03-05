import React, { useEffect, useRef } from "react";
import { CgProfile } from "react-icons/cg";
import { MdEmail } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { Link } from "react-router-dom";

function Register() {
  const refx = useRef(null);
  useEffect(() => {
    refx.current.focus();
  }, []);
  return (
    <div className="d-flex">
      <div className="w-50 vh-100  reglft" />

      <div className="w-50">
        <div className="mt-5 d-flex justify-content-center">
          <h1>Register</h1>
        </div>
        <div className="regip ms-5">
          <div className="row r1 ">
            <CgProfile className="i" />
            <input ref={refx} type="text" placeholder="Full Name" />
          </div>
          <div className="row r2">
            <MdEmail className="i" />
            <input type="text" placeholder="Email or Phone Number" />
          </div>
          <div className="row r3">
            <CiLock className="i" />
            <input type="password" placeholder="Password" />
            <FaRegEyeSlash className="eye" />
          </div>
          <div className="row r4">
            <CiLock className="i" />
            <input type="password" placeholder="Confirm Password" />
            <FaRegEyeSlash className="eye" />
          </div>
          <input type="checkbox" className="mt-3 chk" /> Above the details are
          confirm
        </div>
        <div className=" d-flex  justify-content-center mt-5 ">
          <button className="btn-reg">Register</button>
        </div>
        <div className="d-flex flex-column ">
          <center>
            <h5 className="mt-3">Register in with</h5>
          </center>
          <center>
            <div className="mt-4">
              <button className="w-25 me-5 btn-reg-social">
                <FaGoogle />
              </button>
              <button className="w-25 btn-reg-social">
                <FaFacebookF />
              </button>
            </div>
          </center>
        </div>
        <div className="last-reg mt-4 ms-5">
          <h6>Already have an account?</h6>
          <Link to="/Login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
