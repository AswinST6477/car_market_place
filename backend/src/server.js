import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRouter from "./modules/auth/auth.routes.js";
import userRouter from "./modules/users/user.routes.js";
import dealerRouter from "./modules/dealer/dealer.routes.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 5000;

const allowedOrigins =
  process.env.NODE_ENV === "development"
    ? [process.env.FRONTEND_URL_LOCAL]
    : [];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  optionsSuccessStatus: 200,
};

// Middlewares
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cors(corsOptions));

// Router configurations

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/dealer", dealerRouter);

app.get("/health", (req, res) => {
  res.send("Nodejs server is running....");
});

app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
