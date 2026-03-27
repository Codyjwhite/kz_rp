import type { ChatMessage } from "../../types/chat";
import MessageBubble from "./MessageBubble";

type Props = {
    messages: ChatMessage[];
};

export default function MessageList({ messages }: Props) {
    return (
        <div>
            {messages.map((msg) => (
                <MessageBubble key ={msg.id} message={msg} />
            ))}
        </div>
    );
}