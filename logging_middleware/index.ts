import { Log } from "./logger";
export { Log };

if (require.main === module) {
  Log("backend", "info", "service", "testing manual execution")
    .then(() => console.log("✓ Done"))
    .catch(console.error);
}
