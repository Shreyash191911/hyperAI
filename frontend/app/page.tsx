"use client";

import Image from "next/image";
import { useEffect } from "react";
const BACKEND_URL = "http://localhost:3000";

export default function Home() {
  useEffect(() => {
    const fetchEventStream = async () => {
      const response = await fetch(`${BACKEND_URL}/chat`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          message: "what is the quantum loop theory",
          model: "google/gemini-2.0-flash-exp:free",
        }),
      });

      if (!response.body) {
        console.error("No response body (stream) from backend.");
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let done = false;
      let buffer = "";

      while (!done) {
        const { value, done: streamDone } = await reader.read();
        done = streamDone;
        if (value) {
          buffer += decoder.decode(value, { stream: true });
          // Process event stream chunks (SSE-style)
          let lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            if (line.startsWith("data:")) {
              const data = line.replace(/^data:\s*/, "");
              // Do something with the streamed data
              console.log("Streamed data:", data);
            }
          }
        }
      }
    };

    fetchEventStream();

  }, []);
  return <div className="">
    Hi there 
  </div>;
}
