import { test, expect } from "@playwright/test";

test.describe("Chat API", () => {
  test("should respond to POST /api/chat with a valid message", async ({
    request,
  }) => {
    const response = await request.post("/api/chat", {
      data: {
        message: "Hello",
        conversationId: "test-conv-1",
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message).toBeTruthy();
    expect(typeof body.message).toBe("string");
    expect(body.conversationId).toBe("test-conv-1");
  });

  test("should return 400 for missing message", async ({ request }) => {
    const response = await request.post("/api/chat", {
      data: {
        conversationId: "test-conv-1",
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
        conversationId: "test-conv-2",
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message.toLowerCase()).toContain("quantum");
  });

  test("should respond with Python content for code query", async ({
    request,
  }) => {
    const response = await request.post("/api/chat", {
      data: {
        message: "Write a Python script to sort numbers",
        conversationId: "test-conv-3",
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message.toLowerCase()).toContain("python");
  });

  test("should respond to hello greeting", async ({ request }) => {
    const response = await request.post("/api/chat", {
      data: {
        message: "Hello there!",
        conversationId: "test-conv-4",
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message.toLowerCase()).toContain("hello");
  });

  test("should handle long messages gracefully", async ({ request }) => {
    const longMessage = "a".repeat(500);
    const response = await request.post("/api/chat", {
      data: {
        message: longMessage,
        conversationId: "test-conv-5",
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message).toBeTruthy();
  });
});
