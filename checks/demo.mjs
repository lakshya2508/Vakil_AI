import { lookupExample } from "../src/lib/cache.ts";

const query = "Section 303 BNS theft provisions";
const message = content => ({ role: "user", content });
for (const [label, messages] of [
  ["Exact example", [message(query)]],
  ["With prior context", [message("A fictional example"), message(query)]],
  ["Hindi qualifier", [message("हिंदी में " + query)]],
  ["Marathi qualifier", [message("मराठीत " + query)]]
]) {
  const example = lookupExample(messages, "Nyay Standard");
  console.log(label + " -> " + (example ? "bundled example" : "continue to adapter"));
}
console.log("Routing preview only. No provider was contacted.");
