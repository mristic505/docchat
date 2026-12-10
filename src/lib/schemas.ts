import { z } from "zod";

export const UserSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  role: z.enum(["admin", "user"]),
});

export const MessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  createdAt: z.date(),
});
export type Message = z.infer<typeof MessageSchema>;

export type ChatStatus = "ready" | "submitted" | "streaming" | "error";

export type User = z.infer<typeof UserSchema>; // get the TypeScript type for the user object from the zod schema
