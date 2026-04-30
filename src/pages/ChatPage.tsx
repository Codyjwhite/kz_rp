import MainLayout from "../components/layout/MainLayout";
import ChatWindow from "../components/chat/ChatWindow";
import LeftPanel from "../components/bots/LeftPanel";
import RightPanel from "../context/RightPanel";

export default function ChatPage() {
  return (
    <MainLayout
      left={<LeftPanel />}
      center={<ChatWindow />}
      right={<RightPanel />}
    />
  );
}
