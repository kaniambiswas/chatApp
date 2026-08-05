import { createContext, useEffect, useState } from "react"
import axios from "axios"
import toast from "react-hot-toast";
import {io} from "socket.io-client"
import { data } from "react-router-dom";


const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) =>{

    const [token,setToken] = useState(localStorage.getItem("token"));
    const [authUser,setAuthUser] = useState(null);
    const [onlineUsers,setOnlineUsers] = useState([]);
    const[socket,setSocket] = useState(null);

    //Check if user is authenticated and if so , set the user data and conected the socket

    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/auth/check");
            if(data.success){
                setAuthUser(data.user);
                connectSocket(data.user);
            }
        } catch (error) {
            toast.error(error.message)
        }
    }


    //Login function to handle user authentication and socket connection
    const login = async(state, credential) =>{
        try {
            const { data } = await axios.post(`/api/auth/${state}`,credential);
            if(data.success){
                setAuthUser(data.userData);
                connectSocket(data.userData);
                axios.defaults.headers.common["token"] = data.token;
                setToken(data.token);
                localStorage.setItem("token",data.token);
                toast.success(data.message);
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    //logout function to handle user logout and socket disconnection
    const logout = async () =>{
        localStorage.removeItem("token");
        setToken(null);
        setAuthUser(null);
        setOnlineUsers([]);
        axios.defaults.headers.common["token"] = null;
        toast.success("Logged out successfully")
        socket?.disconnect();
    }


    //Update profile function to handle user profile updates
    const updateProfile = async (body) => {
    console.log("updateProfile called");
    console.log("backendUrl =", backendUrl);
    console.log("body =", body);

    try {
        const response = await axios.put("/api/auth/update-profile", body);

        console.log(response.data.user);

        if (response.data.success) {
            setAuthUser(response.data.user);
            toast.success("Profile updated successfully");
        } else {
            toast.error(response.data.message);
        }
    } catch (error) {
        console.log("AXIOS ERROR:", error);
        console.log("Response:", error.response);
        console.log("Request:", error.request);
    }
};

    //connect socket function to handle scoket connections and online users updates
    const connectSocket = (userData) => {
    if (!userData || socket?.connected) return;

    const newSocket = io(backendUrl, {
        query: {
            userId: userData._id,
        }
    });

    newSocket.on("connect", () => {
        console.log("Socket Connected:", newSocket.id);
    });

    newSocket.on("getOnlineUsers", (users) => {
        console.log("Online Users:", users);
        setOnlineUsers(users);
    });

    setSocket(newSocket);
};


    useEffect(()=>{
        if(token){
            axios.defaults.headers.common["token"] = token;
        }
        checkAuth()
    },[])

    const value = {
        axios,
        authUser,
        onlineUsers,
        socket,
        login,
        logout,
        updateProfile
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}