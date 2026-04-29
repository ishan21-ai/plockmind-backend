const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const HF_API = "https://api-inference.huggingface.co/models/google/flan-t5-large";
const HF_TOKEN = process.env.HF_TOKEN;

app.post("/chat", async (req, res) => {
    const { message } = req.body;

    try {
        const response = await axios.post(
            HF_API,
            { inputs: message },
            {
                headers: {
                    Authorization: `Bearer ${HF_TOKEN}`
                }
            }
        );

        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "AI error" });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
