import {
  registerSchema,
  loginSchema,
  validatePayload,
} from "@/lib/validation";

describe("registerSchema", () => {
  const valid = {
    name: "Jane Doe",
    email: "jane@example.com",
    password: "secret123",
    role: "customer",
  };

  it("accepts a fully valid registration payload", () => {
    const { error } = registerSchema.validate(valid);
    expect(error).toBeUndefined();
  });

  it("rejects an invalid email", () => {
    const { error } = registerSchema.validate({ ...valid, email: "not-an-email" });
    expect(error).toBeDefined();
    expect(error.details[0].path).toContain("email");
  });

  it("rejects a password shorter than 6 characters", () => {
    const { error } = registerSchema.validate({ ...valid, password: "123" });
    expect(error).toBeDefined();
    expect(error.details[0].path).toContain("password");
  });

  it.each(["name", "email", "password", "role"])(
    "requires the %s field",
    (field) => {
      const payload = { ...valid };
      delete payload[field];
      const { error } = registerSchema.validate(payload);
      expect(error).toBeDefined();
      expect(error.details[0].path).toContain(field);
    }
  );
});

describe("loginSchema", () => {
  const valid = { email: "jane@example.com", password: "whatever" };

  it("accepts a valid login payload", () => {
    const { error } = loginSchema.validate(valid);
    expect(error).toBeUndefined();
  });

  it("does not enforce a minimum password length on login", () => {
    const { error } = loginSchema.validate({ ...valid, password: "1" });
    expect(error).toBeUndefined();
  });

  it("rejects a missing email", () => {
    const { error } = loginSchema.validate({ password: "whatever" });
    expect(error).toBeDefined();
    expect(error.details[0].path).toContain("email");
  });
});

describe("validatePayload", () => {
  it("returns null for a valid payload", () => {
    expect(
      validatePayload(loginSchema, {
        email: "jane@example.com",
        password: "pw",
      })
    ).toBeNull();
  });

  it("returns the first error message string for an invalid payload", () => {
    const message = validatePayload(loginSchema, { email: "bad" });
    expect(typeof message).toBe("string");
    expect(message.length).toBeGreaterThan(0);
  });
});
