import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import conversationRoutes from "./routes/conversation.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import rateLimit from "express-rate-limit";
//import errorHandler from "./middleware/error.middleware.js"


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/chat", chatRoutes);

app.use("/conversations", conversationRoutes);

//app.use(errorHandler);


const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30, // 30 requêtes par minute
  message: "Too many requests",
});

app.use(limiter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
