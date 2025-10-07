import { number, z } from "zod"; 

const MAX_INPUT_TOKENS =  1000;  
export const SUPPORTED_MODELS = ["openai/gpt-4o" , "google/gemini-2.0-flash-exp:free"];
export type MODEL = typeof SUPPORTED_MODELS[number];


export const CreateChatSchema = z.object({
  conversationId : z.uuid().optional(),
  message : z.string().max(MAX_INPUT_TOKENS),
  model : z.enum(SUPPORTED_MODELS) 
})

export type Message = {
  content : string,
  role : Role; 
}

export type Messages = Message[]; 

export enum Role {
  Agent = "assistant",
  User = "user"
};