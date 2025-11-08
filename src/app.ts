import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import paymentRoutes from "./routes/paymentRoute";
import  withdrawalRoutes from "./routes/withdrawalRoute";
import './utils/cronjob';
import { swaggerDocHandler, swaggerUiHandler } from "./utils/swagger";


dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());

const PORT: number = parseInt(process.env['PORT'] || '5000', 10);

app.use("/api", paymentRoutes);
app.use("/api", withdrawalRoutes);

app.use('/api-docs', swaggerUiHandler, swaggerDocHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);

});
