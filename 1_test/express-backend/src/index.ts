import express from "express"
import { createClient } from "redis";

const app = express();
app.use(express.json());

const client = createClient();
client.connect();


app.post('/submit', (req, res) => {
    const {userId, problemId, lang, code} = req.body;
    const submission =  {
        // userId: "123",
        // problemId: "512",
        // lang: "Java",
        // code: "public static void main(string[] args){}" 
        userId,
        problemId,
        lang,
        code
    }

    client.lPush('submissions', JSON.stringify(submission));

    res.json({
        message: 'Submission recieved!'
    })
})

app.listen(3000, () => {
    console.log(`started server at PORT:${3000}`)
})