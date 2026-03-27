//Define what Roles exist
export type MessageRole = "user" | "char";
//Define how a Chat Message look
export interface ChatMessage {
    id: string;
    role: MessageRole;
    content: string;
}