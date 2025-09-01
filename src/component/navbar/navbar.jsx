import {
  Avatar,
  Checkbox,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
} from "flowbite-react";
import { Link } from "react-router-dom";
import { LoginContext } from "../../context/logincontext/logincontext";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DarkModeContext } from "../../context/logincontext/darkMode";
import { CiSun } from "react-icons/ci";
import { FaMoon } from "react-icons/fa";
import { json } from "zod";

export default function AppNavbar() {
  const { token, setToken, userData } = useContext(LoginContext);
  const { isDark, setIsDark } = useContext(DarkModeContext);
  console.log(userData);
  const navigate = useNavigate();

  console.log(isDark);

  function handleDarkMode() {
    if (isDark === false) {
      setIsDark(true);
      localStorage.setItem("dark", "true");
    } else {
      setIsDark(false);
      localStorage.setItem("dark", "false");
    }
  }
  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
    setToken(null);
  }

  return (
    <>
      <Navbar className=" bg-blue-600 dark:bg-gray-800 mb-2 ">
        <NavbarBrand as={Link} to="/">
          <span className="self-center whitespace-nowrap text-xl font-semibold text-white">
            Kudo
          </span>
        </NavbarBrand>

        <div className="flex md:order-2">
          <div className="me-14">
            {isDark ? (
              <label htmlFor="Dark">
                <FaMoon className="text-white text-4xl absolute top-3" />
              </label>
            ) : (
              <label htmlFor="Dark">
                <CiSun className="text-black text-4xl absolute top-3" />
              </label>
            )}

            <Checkbox
              onChange={handleDarkMode}
              className="invisible"
              id="Dark"
            />
          </div>
          <Dropdown
            arrowIcon={false}
            inline
            label={
              userData ? (
                <Avatar alt="User settings" img={userData.photo} rounded />
              ) : (
                <Avatar
                  alt="User settings"
                  img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                  rounded
                />
              )
            }
          >
            <DropdownHeader>
              <span className="block text-sm">{userData && userData.name}</span>
              <span className="block truncate text-sm font-medium mt-2">
                {userData && userData.email}
              </span>
            </DropdownHeader>
            {token ? (
              <>
                <DropdownItem as={Link} to="/posts">
                  Home
                </DropdownItem>
                <DropdownItem as={Link} to="/profile">
                  profile
                </DropdownItem>
                <DropdownItem onClick={handleLogout}>logout</DropdownItem>
              </>
            ) : (
              <>
                <DropdownItem as={Link} to="/register">
                  Register
                </DropdownItem>
                <DropdownItem as={Link} to="/login">
                  Login
                </DropdownItem>
              </>
            )}

            <DropdownDivider />
          </Dropdown>
        </div>
      </Navbar>
    </>
  );
}
