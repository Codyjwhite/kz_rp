type SessionContainerProps = {
  personaName: string;
  chatName?: string;
  messageCount: number;
  lastMessageAt: string;
};

export default function SessionContainer({
  personaName,
  chatName,
  messageCount,
  lastMessageAt,
}: SessionContainerProps) {
  const displayName = chatName || personaName;

  return (
    // This row represents one chat/session inside an expanded bot.
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "6px 8px",
        borderRadius: "4px",
      }}
    >
      {/* Placeholder for the persona thumbnail. */}
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "6px",
          backgroundColor: "#eee",
          flexShrink: 0,
        }}
      />

      {/* Text stack for the chat name and session metadata. */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <span>{displayName}</span>

        <span
          style={{
            fontSize: "12px",
            color: "#777",
          }}
        >
          {messageCount} messages - {lastMessageAt}
        </span>
      </div>
    </div>
  );
}
