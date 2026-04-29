import MainLayout from "../componets/layout/MainLayout";;
import ChatWindow from "../componets/chat/ChatWindow";
import LeftPanel from "../componets/bots/LeftPanel";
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