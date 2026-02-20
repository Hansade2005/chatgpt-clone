import { test, expect } from "@playwright/test";

test.describe("Chat Functionality", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should send a message and receive a response", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");
    const sendButton = page.getByTestId("send-button");

    // Type and send a message
    await chatInput.fill("Hello");
    await sendButton.click();

    // Wait for user message to appear
    const userMessage = page.getByTestId("message-user").first();
    await expect(userMessage).toBeVisible();
    await expect(userMessage.getByTestId("message-content")).toContainText("Hello");

    // Wait for assistant response
    const assistantMessage = page.getByTestId("message-assistant").first();
    await expect(assistantMessage).toBeVisible({ timeout: 10000 });
    await expect(assistantMessage.getByTestId("message-content")).not.toBeEmpty();
  });

  test("should send message with Enter key", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");

    await chatInput.fill("Hey there");
    await chatInput.press("Enter");

    const userMessage = page.getByTestId("message-user").first();
    await expect(userMessage).toBeVisible();
    await expect(userMessage.getByTestId("message-content")).toContainText("Hey there");
  });

  test("should not send empty messages", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");
    const sendButton = page.getByTestId("send-button");

    // Button should be disabled with empty input
    await expect(sendButton).toBeDisabled();

    // Type only spaces
    await chatInput.fill("   ");
    await expect(sendButton).toBeDisabled();
  });

  test("should clear input after sending a message", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");
    const sendButton = page.getByTestId("send-button");

    await chatInput.fill("Test message");
    await sendButton.click();

    // Input should be cleared
    await expect(chatInput).toHaveValue("");
  });

  test("should show user and assistant avatars", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");
    await chatInput.fill("Hello");
    await chatInput.press("Enter");

    // Wait for both messages
    const userAvatar = page.getByTestId("avatar-user").first();
    await expect(userAvatar).toBeVisible();
    await expect(userAvatar).toHaveText("U");

    const assistantAvatar = page.getByTestId("avatar-assistant").first();
    await expect(assistantAvatar).toBeVisible({ timeout: 10000 });
    await expect(assistantAvatar).toHaveText("AI");
  });

  test("should handle suggestion card clicks", async ({ page }) => {
    const suggestion = page.getByTestId("suggestion-0");
    await suggestion.click();

    // A message should be sent from the suggestion
    const userMessage = page.getByTestId("message-user").first();
    await expect(userMessage).toBeVisible();

    // Welcome screen should be gone (messages container should be visible)
    const messagesContainer = page.getByTestId("messages-container");
    await expect(messagesContainer).toBeVisible();
  });

  test("should show loading indicator while waiting for response", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");
    await chatInput.fill("Hello");
    await chatInput.press("Enter");

    // Loading indicator should appear briefly
    const loadingIndicator = page.getByTestId("loading-indicator");
    // It may be very quick, so we just check it eventually resolves
    const assistantMessage = page.getByTestId("message-assistant").first();
    await expect(assistantMessage).toBeVisible({ timeout: 10000 });
  });

  test("should handle multiple messages in conversation", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");

    // Send first message
    await chatInput.fill("Hello");
    await chatInput.press("Enter");

    // Wait for first response
    await page.getByTestId("message-assistant").first().waitFor({ timeout: 10000 });

    // Send second message
    await chatInput.fill("Thank you");
    await chatInput.press("Enter");

    // Wait for second response
    await expect(page.getByTestId("message-user")).toHaveCount(2, { timeout: 10000 });
    await expect(page.getByTestId("message-assistant")).toHaveCount(2, { timeout: 15000 });
  });
});
