//import React from "react";
import type { ChatMessage } from "../../types/chat";

type Props = {
    message: ChatMessage;
};

export default function MessageBubble({ message }: Props) {
    return (
        <div
            style={{
                textAlign: message.role === "user" ? "right" : "left",
                margin: "8px 0"
            }}
        >
            <span
                style={{
                    padding: "8px",
                    borderRadius: "8px",
                    background: message.role === "user" ? "#007bff" : "#eee",
                    color: message.role === "user" ? "white" : "black",
                }}
                >
                    {message.content}
            </span>
        </div>
    );
}