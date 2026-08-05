import { json } from "express";
import Message from "../models/Message.js";
import User from "../models/User.js";
import cloudinary from "../lib/cloudinary.js";
import { io, userSocketMap } from "../server.js"



//Get all user except the logged in user
export const getUsersForSidebar = async(req,res) =>{
    try {
        const userId = req.user._id;
        const filteredUsers = await User.find({_id: {$ne: userId}}).select("-password");

        //count number of messages not seen
        const unseenMessages = {}
        const promises = filteredUsers.map(async (user)=>{
            const message = await Message.find({senderId: user._id, receiverId:userId, seen: false})
            if(message.length > 0){
                unseenMessages[user._id] = message.length;
            }
        })
        await Promise.all(promises);
        res.json({success: true, users: filteredUsers,unseenMessages})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

//get all nessages for selected user
export const getMessages = async(req, res) => {
    try {
        const { id: selectedUserId} = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                {senderId: myId, receiverId: selectedUserId},
                {senderId: selectedUserId, receiverId: myId},
            ]
        })
        await Message.updateMany({senderId: selectedUserId, receiverId: myId},{seen: true});

        res.json({success: true, messages})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// api to mark message as seen using message id
export const markMessageSeen = async(req,res) =>{
    try {
        const {id} = req.params;
        await Message.findByIdAndUpdate(id,{seen: true})
        res.json({success: true})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

//send message to selected user
export const sendMessage = async(req,res) =>{
    try {
        const {text, image} = req.body;
        const receiverId = req.params.id;
        const senderId = req.user._id;

        // Validate input
        if (!text && !image) {
            return res.json({success: false, message: "Message text or image is required"});
        }

        let imageUrl = null;
        if (image) {
    try {
        console.log("Image starts with:", image.substring(0, 80));
        console.log("Image length:", image.length);

        const uploadResponse = await cloudinary.uploader.upload(image);

        imageUrl = uploadResponse.secure_url;
        console.log("Uploaded:", imageUrl);

    } catch (uploadError) {
        console.error(uploadError);
        return res.json({
            success: false,
            message: uploadError.message
        });
    }
}
        
        const newMessage = await Message.create({
            senderId,
            receiverId,
            text: text || "",
            image: imageUrl
        });

        //Emit the new message to the receiver's socket
        const receiverSocketId = userSocketMap[receiverId];
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        res.json({success: true, newMessage})
    } catch (error) {
        console.error("Send message error:", error);
        res.json({success: false, message: error.message})
    }
}