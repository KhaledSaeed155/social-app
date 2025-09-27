import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Home from "../Home/Home";
import { TokenContext } from "../Context/TokenContext";

export default function NavBar() {
  let { token ,setToken} = useContext(TokenContext);
  let navigate =useNavigate() ;

  function Logout(){
setToken(null);
localStorage.removeItem("userToken");
navigate("/login") ;

  }

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm w-[95%] mx-auto">
        <div className="flex-1">
          <Link className="btn btn-ghost text-xl" to="home">
            Linked posts
          </Link>
        </div>
        <div className="flex gap-2">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {token ? (
                <>
                  <li>
                    <NavLink className="justify-between" to="home">
                      Home
                    </NavLink>
                  </li>

                  <li>
                    <NavLink to="userpost">Userposts</NavLink>
                  </li>
                  <li>
                    <a onClick={()=>Logout()}>logout</a>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <NavLink to="register">Register</NavLink>
                  </li>
                  <li>
                    <NavLink to="login">Login</NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
