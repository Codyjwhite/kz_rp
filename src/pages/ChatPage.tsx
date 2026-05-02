import MainLayout from "../components/layout/MainLayout";
import ChatWindow from "../components/chat/ChatWindow";
import RightPanel from "../components/context/RightPanel";
import LeftPanel from "../components/bots/LeftPanel";

export default function ChatPage() {
  return (
    <MainLayout
      left={<LeftPanel />}
      center={<ChatWindow />}
      right={<RightPanel />}
    />
  );
}