import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createProxyMiddleware } from "http-proxy-middleware";
import { verifyToken } from "./middleware/auth";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/**
 * ROUTE AUTH (pas besoin de token)
 */
app.use(
  "/auth",
  createProxyMiddleware({
    target: "http://localhost:4000",
    changeOrigin: true,
  })
);

/**
 * ROUTE AI (besoin token)
 */
app.use(
  "/ai",
  verifyToken,
  createProxyMiddleware({
    target: "http://localhost:5000",
    changeOrigin: true,
  })
);

/**
 * ROUTE USERS (besoin token)
 */
app.use(
  "/users",
  verifyToken,
  createProxyMiddleware({
    target: "http://localhost:6000",
    changeOrigin: true,
  })
);

app.listen(3000, () => {
  console.log("API Gateway running on port 3000");
});
