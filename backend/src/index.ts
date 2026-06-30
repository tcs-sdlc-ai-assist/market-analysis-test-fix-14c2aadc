import { createApp } from "./app.js";
import { readConfig } from "./utils/env.js";

const config = readConfig();
const app = createApp(config);

app.listen(config.port, () => {
  console.log(`Backend listening on http://localhost:${config.port}`);
});
