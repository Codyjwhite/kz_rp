//Fake Chat meassages for Testing UI
import type { ChatMessage } from "../types/chat";

export const mockMessage: ChatMessage[] = [
    {
        id: "1",
        role: "char",
        content: "Hey. I was wondering when you'd show up."
    },
    {
        id: "2",
        role: "user",
        content: "Got here as fast as I could."
    },
];