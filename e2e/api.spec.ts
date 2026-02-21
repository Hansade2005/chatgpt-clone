import { test, expect } from "@playwright/test";

test.describe("Chat API", () => {
  test("should respond to POST /api/chat with a valid streaming response", async ({
    request,
  }) => {
    const response = await request.post("/api/chat", {
      data: {
        message: "Hello",
        model: "gpt-4o",
      },
    });

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/event-stream");

    const text = await response.text();
    expect(text).toContain("data:");
    expect(text).toContain("[DONE]");
  });

  test("should return 400 for missing message", async ({ request }) => {
    const response = await request.post("/api/chat", {
      data: {
        model: "gpt-4o",
      },
    });

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBeTruthy();
  });

  test("should respond with quantum-related content for quantum query", async ({
    request,
  }) => {
    const response = await request.post("/api/chat", {
      data: {
        message: "Tell me about quantum computing",
        model: "gpt-4o",
      },
    });

    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text.toLowerCase()).toContain("quantum");
  });

  test("should respond with Python content for code query", async ({
    request,
  }) => {
    const response = await request.post("/api/chat", {
      data: {
        message: "Write a Python script to sort numbers",
        model: "gpt-4o",
      },
    });

    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text.toLowerCase()).toContain("python");
  });

  test("should respond to hello greeting", async ({ request }) => {
    const response = await request.post("/api/chat", {
      data: {
        message: "Hello there!",
        model: "gpt-4o",
      },
    });

    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text.toLowerCase()).toContain("hello");
  });

  test("should handle long messages gracefully", async ({ request }) => {
    const longMessage = "a".repeat(500);
    const response = await request.post("/api/chat", {
      data: {
        message: longMessage,
        model: "gpt-4o",
      },
    });

    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain("data:");
    expect(text).toContain("[DONE]");
  });
});
