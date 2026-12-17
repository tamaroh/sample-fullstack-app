import path from "path";
import express from "express";
import type { Request, Response } from "express";

type HelloResponse = {
  message: string;
};

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "../public")));

app.get("/api", (req: Request, res: Response<HelloResponse>) => {
  res.json({ message: "Hello, World!" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
