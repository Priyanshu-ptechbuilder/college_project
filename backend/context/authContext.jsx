// for handling user information
// handling compoenent of them
/*
import React, { useState, useEffect, createContext, useContext } from 'react'
import axios from 'axios'

const UserContext = createContext()
const AuthContextProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)



    useEffect(() => {
    const verifyUser = async () => {

      try {
        const token = localStorage.getItem('token')
        if(token){
        // Example: verify user from token or API

        const response = await axios.get('http://localhost:5000/api/auth/verify', {
            headers: {
                "Authorization" : `Bearer ${token}`
            }
        });
        console.log(response)
        if(response.data.success){
            setUser(response.data.user)
        }
        }else{
            setUser(null)
            setLoading(false);
        }
    } catch (error) {
        console.log(error)
        if (error.response && !error.response.data.error) {
            setUser(null)   
        } 
      }finally{
        setLoading(false);
      }
    };

    verifyUser(); // ✅ must call the function
  }, []);


const login = (user) => {
    setUser(user)

}
const logout = () => {
    setUser(null)
    localStorage.removeItem("token")

}

return (
    <UserContext.Provider value={{ user, login, logout, loading }}>
        {children}
    </UserContext.Provider>
)
}

export const useAuth = () => useContext(UserContext)
export default AuthContextProvider;
// we will pass teh children form this authContext while importing to another file
// in front main.jsx



*/

// for handling user information
// handling component of them

import React, { useState, useEffect, createContext, useContext } from "react";
import axios from "axios";

const UserContext = createContext();

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const expiry = localStorage.getItem("tokenExpiry"); // ✅ added this line

        // ✅ check expiry before calling backend
        if (token && expiry) {
          if (Date.now() < parseInt(expiry)) {
            // Token still valid → verify from backend
            const response = await axios.get(
              "http://localhost:5000/api/auth/verify",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            if (response.data.success) {
              setUser(response.data.user);

              // ⏰ Auto-logout timer for testing (10 minutes)
              const remainingTime = parseInt(expiry) - Date.now();
              const timer = setTimeout(() => {
                localStorage.removeItem("token");
                localStorage.removeItem("tokenExpiry");
                setUser(null);
                alert("Session expired — please log in again for security.");
                window.location.href = "/login";
              }, remainingTime);

              return () => clearTimeout(timer);
            }
          } else {
            // ❌ Token expired → clear and logout
            console.log("Token expired, logging out...");
            localStorage.removeItem("token");
            localStorage.removeItem("tokenExpiry");
            setUser(null);
          }
        } else {
          // no token present
          setUser(null);
        }
      } catch (error) {
        console.log(error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyUser(); // ✅ call the function
  }, []);



  // for alert after session time out NEW USEEFECT FOR SESSION TIMEOUT ALERT
  // ✅ Auto logout timer (after verifyUser)
  useEffect(() => {
    const expiry = localStorage.getItem("tokenExpiry");
    if (expiry) {
      const remainingTime = parseInt(expiry) - Date.now();
      const timer = setTimeout(() => {
        logout();
        alert("Session expired — please log in again.");
        window.location.href = "/login";
      }, remainingTime);
      return () => clearTimeout(timer);
    }
  }, [user]);

  

  const login = (user) => {
    setUser(user);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("tokenExpiry"); // ✅ added
  };

  return (
    <UserContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useAuth = () => useContext(UserContext);
export default AuthContextProvider;
