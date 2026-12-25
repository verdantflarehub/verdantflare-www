import test from "node:test";
import assert from "node:assert/strict";
import { hubHref, loginHref } from "../src/config/external.js";

test("default market links and Login use the public hosts with a relative return path", () => {
  for (const path of ["/api/models", "/market", "/skills"]) {
    assert.equal(hubHref(path, { entry: "home" }), "https://hub.verdantflare.ai" + path + "?source=www&entry=home");
  }
  const login = new URL(loginHref("header-login"));
  assert.equal(login.origin + login.pathname, "https://login.verdantflare.ai/sign-in");
  assert.equal(login.searchParams.get("return_to"), "/?source=www&entry=header-login");
});
