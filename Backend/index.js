import express from "express";
import * as dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import connectDB from "./config/db.js";
import rfpRoutes from "./routes/rfp.routes.js";
import vendorRoutes from "./routes/vendor.routes.js";
import proposalRoutes from "./routes/proposal.routes.js";
import { startEmailListener } from "./config/email.js";


const app = express();

app.use(cors());
app.use(express.json());

// DB connect
connectDB();

// Routes
app.use("/api/rfp", rfpRoutes);
app.use("/api/vendor", vendorRoutes);
app.use("/api/proposal", proposalRoutes);

// Start IMAP listener to receive vendor emails
startEmailListener();

app.get("/", (req, res) => {
  res.send("RFP System Backend Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
