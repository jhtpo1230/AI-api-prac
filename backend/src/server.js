import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";

// npm run dev 로 실행시키기

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
