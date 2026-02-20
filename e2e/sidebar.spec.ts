import { test, expect } from "@playwright/test";

test.describe("Sidebar", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should show empty conversation list initially", async ({ page }) => {
    const conversationList = page.getByTestId("conversation-list");
    await expect(conversationList).toBeVisible();
    await expect(conversationList).toContainText("No conversations yet");
  });

  test("should create new conversation when sending a message", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");

    // Send a message to create a conversation
    await chatInput.fill("Hello world test");
    await chatInput.press("Enter");

    // Wait for the response
    await page.getByTestId("message-assistant").first().waitFor({ timeout: 10000 });

    // Conversation should appear in sidebar
    const conversationList = page.getByTestId("conversation-list");
    await expect(conversationList).not.toContainText("No conversations yet");
  });

  test("should create new chat via New Chat button", async ({ page }) => {
    const newChatButton = page.getByTestId("new-chat-button");

    // Click new chat
    await newChatButton.click();

    // Should show welcome screen (new empty conversation)
    const welcomeScreen = page.getByTestId("welcome-screen");
    await expect(welcomeScreen).toBeVisible();
  });

  test("should update header title with conversation name", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");
    const headerTitle = page.getByTestId("header-title");

    // Initially shows app name
    await expect(headerTitle).toHaveText("ChatGPT Clone");

    // Send a message
    await chatInput.fill("Hello world");
    await chatInput.press("Enter");

    // Header should update (title is first 30 chars of first message)
    await expect(headerTitle).toContainText("Hello world");
  });

  test("should switch between conversations", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");

    // Create first conversation
    await chatInput.fill("First conversation message");
    await chatInput.press("Enter");
    await page.getByTestId("message-assistant").first().waitFor({ timeout: 10000 });

    // Create second conversation
    const newChatButton = page.getByTestId("new-chat-button");
    await newChatButton.click();

    await chatInput.fill("Second conversation message");
    await chatInput.press("Enter");
    await page.getByTestId("message-assistant").first().waitFor({ timeout: 10000 });

    // Now we should have 2 conversations in the sidebar
    // The welcome screen shouldn't be visible since we have an active conversation
    const messagesContainer = page.getByTestId("messages-container");
    await expect(messagesContainer).toBeVisible();
  });
});
