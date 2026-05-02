import BotContainer from "./BotContainer";

export default function LeftPanel() {
  return (
    // The left panel area that holds bot navigation.
    <aside>
      <h3>Bots</h3>

      {/* Scrollable list that will hold all parent bot containers. */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          overflowY: "auto",
        }}
      >
        <BotContainer />
      </div>
    </aside>
  );
}
