import { axiosInstance ,url} from "./index";

export const getAllChats = async () => {
  const body = { userId: localStorage.getItem("userId") };
  console.log("body in getAllChats:", body);
  try {
    const response = await axiosInstance.post(url+"/api/chat/get-all-chats", body);
    return response.data;
  } catch (error) {
    return error;
  }
};

export const createNewChat = async (members) => {
  try {
    const response = await axiosInstance.post(url+"/api/chat/create-new-chat", {members});
    return response.data;
  } catch (error) {
    return error;
  }
};


export const clearUnreadMessageCount = async (chatId) => {
  try {
    const response = await axiosInstance.post(url+"/api/chat/clear-unread-message", {chatId,});
    return response.data;
  } catch (error) {
    return error;
  }
};

