import test from "node:test";
import assert from "node:assert/strict";
import { lookupExample } from "../src/lib/cache.ts";

const ask = content => ({ role: "user", content });
const question = ask("Section 303 BNS theft provisions");
const lookup = messages => lookupExample(messages, "Nyay Standard");

test("a bundled example can be retrieved without a provider", () => {
  assert.match(lookup([question]), /Section 303/);
});

test("a different model never inherits the example", () => {
  assert.equal(lookupExample([question], "Nyay Research"), null);
});

test("requests asking for web search bypass the examples", () => {
  assert.equal(lookupExample([question], "Nyay Standard", true), null);
});

test("a follow-up uses the conversation instead of a canned answer", () => {
  assert.equal(lookup([ask("Fictional scenario"), {role: "assistant", content: "Go on"}, question]), null);
});

test("an attachment makes the request contextual", () => {
  assert.equal(lookup([{...question, attachments: [{name: "sample.txt"}]}]), null);
});

test("Hindi and Marathi qualifiers cannot disappear during comparison", () => {
  for (const prefix of ["हिंदी में", "मराठीत"]) {
    assert.equal(lookup([ask(prefix + " " + question.content)]), null);
  }
});

test("statutory numbers retain punctuation", () => {
  assert.equal(lookup([ask("Section 30.3 BNS theft provisions")]), null);
});

test("only a user can request an example", () => {
  assert.equal(lookup([{...question, role: "assistant"}]), null);
});

test("unknown prompts and empty input have no shared answer", () => {
  assert.equal(lookup([]), null);
  assert.equal(lookup([ask("नमस्कार")]), null);
});
