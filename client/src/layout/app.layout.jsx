import { useState } from "react";
import { Outlet } from "react-router";
import useAuth from "../hook/useAuth";
import SlideBar from "../components/SlideBar";
import ChatSection from "../components/ChatSection";
import { SAMPLE_CHATS } from "../data/chatData";

const AppLayout = () => {
  useAuth();
  const [selectedChatId, setSelectedChatId] = useState(1);

  const selectedChat = SAMPLE_CHATS.find((c) => c.id === selectedChatId) || null;

  return (
    <div className="flex h-screen w-full bg-[#160702] overflow-hidden">
      <SlideBar
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
      />
      <main className="flex-1 flex flex-col min-w-0">
        <ChatSection chat={selectedChat} />
        {/* Outlet optional if you still want nested routes */}
        {/* <Outlet /> */}
      </main>
    </div>
  );
};

export default AppLayout;