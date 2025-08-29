"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const redis_1 = require("redis");
const app = (0, express_1.default)();
app.use(express_1.default.json());
const client = (0, redis_1.createClient)();
client.connect();
app.post('/submit', (req, res) => {
    const { userId, problemId, lang, code } = req.body;
    const submission = {
        // userId: "123",
        // problemId: "512",
        // lang: "Java",
        // code: "public static void main(string[] args){}" 
        userId,
        problemId,
        lang,
        code
    };
    client.lPush('submissions', JSON.stringify(submission));
    res.json({
        message: 'Submission recieved!'
    });
});
app.listen(3000, () => {
    console.log(`started server at PORT:${3000}`);
});
