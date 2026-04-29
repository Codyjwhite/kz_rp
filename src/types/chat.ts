//Define what Roles exist
export type MessageRole = "user" | "char";
//Define how a Chat Message look
export interface ChatMessage {
    id: string;
    role: MessageRole;
    content: string;
}

export type ChatSession = {
  id: string;
  botId: string;
  title: string;
  personaId?: string | null;
  updatedAt: string;
};