import { useState } from "react";
import SessionContainer from "./SessionContainer";

export default function BotContainer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // This wrapper owns one full bot section: the bot row plus its child sessions.
    <div>
      {/* This button is the parent bot row and controls expand/collapse. */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          width: "100%",
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          background: "transparent",
          cursor: "pointer",
        }}
      >
        {/* Placeholder for the bot thumbnail. */}
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "6px",
            backgroundColor: "#eee",
            flexShrink: 0,
          }}
        />

        <span>Example Bot</span>
      </button>

      {isOpen && (
        // This container stacks the child chat/session rows under the bot.
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            marginTop: "6px",
            paddingLeft: "12px",
          }}
        >
          <SessionContainer
            personaName="Ari"
            messageCount={12}
            lastMessageAt="Apr 30"
          />
        </div>
      )}
    </div>
  );
}
