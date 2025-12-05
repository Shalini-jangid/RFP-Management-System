import * as dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";

// Debug to verify the key loads
// console.log("Loaded OPENAI KEY =", process.env.OPENAI_API_KEY);

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
