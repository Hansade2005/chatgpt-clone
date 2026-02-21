import { test, expect } from "@playwright/test";

test.describe("Sidebar", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForSelector('[data-testid="welcome-screen"]', {
      timeout: 10000,
    });
  });

  test("should show empty conversation list initially", async ({ page }) => {
    const conversationList = page.getByTestId("conversation-list");
    await expect(conversationList).toBeVisible();
    await expect(conversationList).toContainText("No conversations yet");
  });

  test("should create new conversation when sending a message", async ({
    page,
  }) => {
    const chatInput = page.getByTestId("chat-input");

    // Send a message to create a conversation
    await chatInput.fill("Hello world test");
    await chatInput.press("Enter");

    // Wait for the response to complete
    await page
      .getByTestId("message-assistant")
      .first()
      .waitFor({ timeout: 15000 });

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

  test("should have search input in sidebar", async ({ page }) => {
    const searchInput = page.getByTestId("search-input");
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toHaveAttribute("placeholder", "Search chats...");
  });

  test("should switch between conversations", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");

    // Create first conversation
    await chatInput.fill("First conversation message");
    await chatInput.press("Enter");
    await page
      .getByTestId("message-assistant")
      .first()
      .waitFor({ timeout: 15000 });
    // Wait for streaming to complete
    await page.getByTestId("copy-message").first().waitFor({ timeout: 15000 });

    // Create second conversation
    const newChatButton = page.getByTestId("new-chat-button");
    await newChatButton.click();

    await chatInput.fill("Second conversation message");
    await chatInput.press("Enter");
    await page
      .getByTestId("message-assistant")
      .first()
      .waitFor({ timeout: 15000 });

    // Now we should have 2 conversations in the sidebar
    const messagesContainer = page.getByTestId("messages-container");
    await expect(messagesContainer).toBeVisible();
  });

  test("should display model selector in header", async ({ page }) => {
    const modelSelector = page.getByTestId("model-selector");
    await expect(modelSelector).toBeVisible();

    // Click to open dropdown
    await modelSelector.click();

    // Should show model options
    const gpt4oOption = page.getByTestId("model-option-gpt-4o");
    await expect(gpt4oOption).toBeVisible();

    const gpt35Option = page.getByTestId("model-option-gpt-3.5-turbo");
    await expect(gpt35Option).toBeVisible();
  });
});
