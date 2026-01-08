const express = require("express");
const OpenAI = require("openai");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("hello world");
});

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/ai/review", async (req, res) => {

    const code = req.body.code;

    if (!code) {
        res.status(400).send("prompt is required");
    };

    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system", content: `Act as a Mentor and Senior Code Reviewer. Review my code with a focus on practical usage.

Please structure your response in exactly these 3 parts:

1.  **What was wrong & How to improve:**
    * Briefly identify the errors or inefficiencies in my code.
    * Explain *why* the new approach is better (e.g., "This logic was slow because...").

2.  **The Better Solution:**
    * Provide the simplified, fixed code block.

3.  **How to Use It (Implementation):**
    * Show me a concrete example of how to call or run this code.
    * Provide example inputs and the expected output so I understand how to integrate it.

Keep the language simple and direct.

4. **Output Language
    * Out language should roman urdu.

`},
            { role: "user", content: code }]
    });

    const reply = response.choices[0].message.content
    res.send(reply);
})



app.listen(3000, () => {
    console.log("your server is running on http://localhost:3000/")
})