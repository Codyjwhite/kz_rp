import { useState } from "react";
import type { ChatMessage } from "../../types/chat";
import { mockMessage } from "../../data/mockMessages";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

export default function ChatWindow(){
    const [messages, setMessages] = useState<ChatMessage[]>(mockMessage);

    const handleSend = (text: string) => {
        const newMessage: ChatMessage = {
            id: Date.now().toString(),
            role: "user",
            content: text,
        };

        setMessages([...messages, newMessage]);
    };
    return (
        <div>
            <MessageList messages={messages} />
            <MessageInput onSend={handleSend} />
        </div>
    );
}
