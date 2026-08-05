import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.jsx";
import toast from "react-hot-toast";




export const ChatContext = createContext();

export const ChatProvider = ({ children })=>{

    const [messages,setMessages] = useState([]);
    const [users,setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null)
    const [unseenMessages,setUnseenMessages] = useState([])

    const { socket, axios } = useContext(AuthContext);

    //function to get all users for sidebar
    const getUsers = async () =>{
        try {
            const { data } = await axios.get("/api/messages/users");
            if(data.success){
                setUsers(data.users)
                setUnseenMessages(data.unseenMessages)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    //function to get messages for selected users
    const getMessages = async (userId) => {
    try {
        const { data } = await axios.get(`/api/messages/${userId}`);

        if (data.success) {
            setMessages(data.messages);

            // ✅ Remove unread count for this user
            setUnseenMessages((prev) => {
                const updated = { ...prev };
                delete updated[userId];
                return updated;
            });
        }
    } catch (error) {
        toast.error(error.message);
    }
};


    //function to send message to selected user
    const sendMessage = async(messageData)=>{
        try {
            const {data} = await axios.post(`/api/messages/send/${selectedUser._id}`,messageData, {
                timeout: 30000 // 30 second timeout for large image uploads
            });
            if(data.success){
                setMessages((prev) => [...prev, data.newMessage]);
                toast.success("Message sent successfully!");
            }else{
                console.error("Send message error:", data.message);
                toast.error(data.message || "Failed to send message");
            }
        } catch (error) {
            console.error("Send message error:", error);
            if(error.response?.data?.message){
                toast.error(error.response.data.message);
            } else if(error.message === "Request failed with status code 413"){
                toast.error("Image is too large. Please use a smaller image.");
            } else {
                toast.error(error.message || "Failed to send message");
            }
        }
    }

    //function to subscribe to message for selected user
    const subscribeToMessages = async() =>{
        if(!socket) return;

        socket.on("newMessage",(newMessage)=>{
            if(selectedUser && newMessage.senderId === selectedUser._id){
                newMessage.seen = true;
                setMessages((prevMessages)=>[...prevMessages,newMessage]);
                axios.put(`/api/messages/mark/${newMessage._id}`)
            }else{
                setUnseenMessages((prevUnseenMessages)=>({
                    ...prevUnseenMessages, [newMessage.senderId] :
                    prevUnseenMessages[newMessage.senderId] ? prevUnseenMessages[newMessage.senderId] + 1 : 1
                }))
            }
        })
    }

    //function to unsubscribe from messages
    const unsubscribeFromMessages = () =>{
        if(socket) socket.off("newMessage");
    }
        useEffect(()=>{
            subscribeToMessages();
            return ()=> unsubscribeFromMessages();
        },[socket,selectedUser])




    const value = {
    messages,
    users,
    selectedUser,
    getUsers,
    getMessages,
    sendMessage,
    setMessages,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages
};

    return (
    <ChatContext.Provider value={value}>
        {children}
    </ChatContext.Provider>
);
}