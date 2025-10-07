import express, { response } from "express"; 
import { CreateChatSchema, Role } from "./types";
import { createCompletion } from "./openrouter";
import { InMemoryStore } from "./inMemoryStore";
import { randomUUID } from 'crypto';

const app = express(); 

app.use(express.json()); 

app.post("/chat", async (req, res) => {
  const { success, data } = CreateChatSchema.safeParse(req.body); 

  const conversationId = data?.conversationId ?? Bun.randomUUIDv7();

  if (!success) {
    res.status(411).json({
      message : "Incorrect inputs"
    })
    return 
  }

  let existingMessages =  InMemoryStore.getInstance().get(conversationId);

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Connection', 'keep-alive"');
  let message = "";

  await createCompletion([...existingMessages, {
    role : Role.User,
    content : data.message
  }], data.model,  (chunk : string) => {
    res.write(chunk);
  });  
  res.end()

  
  InMemoryStore.getInstance().add(conversationId, {
    role : Role.User,   
    content : data.message 
  }) 


  InMemoryStore.getInstance().add(conversationId, {
    role : Role.Agent,   
    content : message 
  }) 


})

app.listen(3000); 