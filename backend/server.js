const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const API_KEY = "";
app.post("/chat", async (req,res)=>{
    try{
        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    "Authorization":`Bearer ${API_KEY}`
                },
                body:JSON.stringify({
                    model:"llama-3.3-70b-versatile",
                    messages:[
                        {
                            role:"user", content:req.body.message
                        }
                    ]
                })
            }
        );
        const data = await response.json();
      res.json({
    reply: data.choices[0].message.content
});
    }catch(err){
        console.log(err);
     res.status(500).json({
            error:"Server Error"
        });
    }
});
app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});