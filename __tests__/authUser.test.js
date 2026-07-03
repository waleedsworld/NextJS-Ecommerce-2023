import jwt from "jsonwebtoken";
import AuthUser from "@/middleware/AuthUser";

const SECRET = "test_secret_key";

// Build a minimal request object exposing the same `headers.get` interface
// used by the real Next.js Request in the middleware.
function makeReq(authorization) {
  return {
    headers: {
      get: (name) =>
        name === "Authorization" ? authorization ?? null : null,
    },
  };
}

describe("AuthUser middleware", () => {
  const originalSecret = process.env.JWT_SECRET;

  beforeAll(() => {
    process.env.JWT_SECRET = SECRET;
  });

  afterAll(() => {
    process.env.JWT_SECRET = originalSecret;
  });

  it("returns the decoded payload for a valid Bearer token", async () => {
    const token = jwt.sign({ id: "abc", role: "admin" }, SECRET);
    const result = await AuthUser(makeReq(`Bearer ${token}`));
    expect(result).toMatchObject({ id: "abc", role: "admin" });
  });

  it("returns false when no Authorization header is present", async () => {
    const result = await AuthUser(makeReq(undefined));
    expect(result).toBe(false);
  });

  it("returns false for a malformed / invalid token", async () => {
    const result = await AuthUser(makeReq("Bearer not.a.real.token"));
    expect(result).toBe(false);
  });

  it("returns false for a token signed with a different secret", async () => {
    const token = jwt.sign({ id: "abc" }, "some_other_secret");
    const result = await AuthUser(makeReq(`Bearer ${token}`));
    expect(result).toBe(false);
  });
});
