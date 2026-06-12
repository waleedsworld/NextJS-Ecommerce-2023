import {
  navOptions,
  adminNavOptions,
  registrationFormControls,
  loginFormControls,
  adminAddProductformControls,
  AvailableSizes,
  addNewAddressFormControls,
  getApiBase,
} from "@/utils";

describe("navigation options", () => {
  it("every nav option has a unique id, label and path", () => {
    const ids = new Set();
    navOptions.forEach((opt) => {
      expect(opt.id).toBeTruthy();
      expect(opt.label).toBeTruthy();
      expect(opt.path.startsWith("/")).toBe(true);
      ids.add(opt.id);
    });
    expect(ids.size).toBe(navOptions.length);
  });

  it("admin nav options all point at /admin-view routes", () => {
    adminNavOptions.forEach((opt) => {
      expect(opt.path.startsWith("/admin-view")).toBe(true);
    });
  });
});

describe("form control definitions", () => {
  const allControls = [
    ...registrationFormControls,
    ...loginFormControls,
    ...adminAddProductformControls,
    ...addNewAddressFormControls,
  ];

  it("each control declares an id, label and componentType", () => {
    allControls.forEach((control) => {
      expect(control.id).toBeTruthy();
      expect(control.label).toBeTruthy();
      expect(["input", "select"]).toContain(control.componentType);
    });
  });

  it("every select control provides a non-empty options array", () => {
    allControls
      .filter((c) => c.componentType === "select")
      .forEach((c) => {
        expect(Array.isArray(c.options)).toBe(true);
        expect(c.options.length).toBeGreaterThan(0);
        c.options.forEach((o) => {
          expect(o.id).toBeTruthy();
          expect(o.label).toBeTruthy();
        });
      });
  });

  it("registration form collects name, email, password and role", () => {
    const ids = registrationFormControls.map((c) => c.id);
    expect(ids).toEqual(
      expect.arrayContaining(["name", "email", "password", "role"])
    );
  });

  it("exposes the expected clothing sizes", () => {
    expect(AvailableSizes.map((s) => s.id)).toEqual(["s", "m", "l"]);
  });
});

describe("getApiBase", () => {
  const originalWindow = global.window;
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (originalWindow === undefined) {
      delete global.window;
    } else {
      global.window = originalWindow;
    }
    process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
  });

  it("returns an empty string in a browser-like environment", () => {
    global.window = {};
    expect(getApiBase()).toBe("");
  });

  it("uses NEXT_PUBLIC_SITE_URL on the server when set", () => {
    delete global.window;
    process.env.NEXT_PUBLIC_SITE_URL = "https://shop.example.com";
    expect(getApiBase()).toBe("https://shop.example.com");
  });

  it("falls back to localhost on the server when the env var is unset", () => {
    delete global.window;
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(getApiBase()).toBe("http://localhost:3000");
  });
});
