import express from "express";
import dotenv from "dotenv"
dotenv.config();
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import {AgentExecutor,createToolCallingAgent} from "langchain/agents";
import {DynamicStructuredTool} from "@langchain/core/tools";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import {z} from "zod";
import path from "path"


const __dirname=path.resolve();
const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


 const model=new ChatGoogleGenerativeAI({
    model: "models/gemini-1.5-flash",
    maxOutputTokens:1000,
    temperature:0.7,
    apiKey: process.env.GEMINI_API_KEY,
 })

 const getMenuTool=new DynamicStructuredTool({
    name:"getmenuTool",
    description:"get the restaurant menu",
    schema:z.object({
        category:z.string().describe("the category of menu to be returned example:breakfasr,lunch,dinner"),

    }),

    function:async({category})=>{
        const menus={
            breakfasr:"Aloo paratha,Pohe,Masala Chai",
            lunch:"Paneer Butter Masala,Dal Fry,Jeera Rice,Roti",
            dinner:"Veg Biryani,Raytaa,Salad,GulabJamun"
        }
        return menus[category].toLowerCase() || "No menu found for that category";
    }
     
 })

 const prompt=ChatPromptTemplate.fromMessages([
    ["system","you are a helpful assistant that can answer questions about the menu of restaourant and user other queries"],
    ["user","{input}"],
    ["ai","{agent_scratchpad}"]
 ])

 const agent=await createToolCallingAgent({
    llm:model,
    tools:[getMenuTool],
    prompt:prompt
 })

 const executor=await AgentExecutor.fromAgentAndTools({
    agent,
    tools:[getMenuTool],
    verbose:true
 })


app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,'public','index.html'));
})



app.post("/api/chat", async (req,res)=>{
  const userInput=req.body.input;
  try {
   const response=await executor.invoke({input:userInput});
   
   if(response.output){
      return res.json({output:response.output});
   }
   return res.status(500).json({
      output:"sorry , something went wrong , please try again."
     });
  } catch (error) {
     console.log("Error during agent execution",error.message);
     return res.status(500).json({
      output:"sorry , something went wrong , please try again."
     });
  }
})


app.listen(3000,()=> console.log("server is running"));