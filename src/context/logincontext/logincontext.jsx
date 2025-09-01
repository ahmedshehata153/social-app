import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const LoginContext = createContext();

export default function LoginHandle({ children }) {
  const [token, setToken] = useState(null);
  const [userData, setUserData] = useState(null);
  useEffect(() => {
    if (localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
    }
  }, []);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getUserInfo(localStorage.getItem("token"));
    } else {
      setUserData(null);
    }
  }, [token]);

  async function getUserInfo(token) {
    try {
      const { data } = await axios.get(
        "https://linked-posts.routemisr.com/users/profile-data",
        {
          headers: {
            token: token,
          },
        }
      );
      if (data.message === "success") {
        setUserData(data.user);
      } else if (data.error) {
        throw new Error(data.error);
      }
    } catch (error) {
      console.log(error.response.data.error);
    }
  }

  return (
    <LoginContext.Provider value={{ token, setToken, userData, getUserInfo }}>
      {children}
    </LoginContext.Provider>
  );
}
