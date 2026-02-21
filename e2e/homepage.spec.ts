import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // Wait for app to initialize (IndexedDB loading)
    await page.waitForSelector('[data-testid="welcome-screen"], [data-testid="messages-container"]', { timeout: 10000 });
  });

  test("should display the welcome screen with title", async ({ page }) => {
    const welcomeScreen = page.getByTestId("welcome-screen");
    await expect(welcomeScreen).toBeVisible();

    const title = page.getByTestId("welcome-title");
    await expect(title).toHaveText("How can I help you today?");
  });

  test("should display suggestion cards", async ({ page }) => {
    for (let i = 0; i < 4; i++) {
      const suggestion = page.getByTestId(`suggestion-${i}`);
      await expect(suggestion).toBeVisible();
    }
  });

  test("should display the chat input", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");
    await expect(chatInput).toBeVisible();
    await expect(chatInput).toHaveAttribute(
      "placeholder",
      "Message ChatGPT..."
    );
  });

  test("should display the send button", async ({ page }) => {
    const sendButton = page.getByTestId("send-button");
    await expect(sendButton).toBeVisible();
    await expect(sendButton).toBeDisabled();
  });

  test("should enable send button when text is entered", async ({ page }) => {
    const chatInput = page.getByTestId("chat-input");
    const sendButton = page.getByTestId("send-button");

    await chatInput.fill("Hello");
    await expect(sendButton).toBeEnabled();
  });

  test("should display the model selector", async ({ page }) => {
    const modelSelector = page.getByTestId("model-selector");
    await expect(modelSelector).toBeVisible();
    await expect(modelSelector).toContainText("GPT-4o");
  });

  test("should display the sidebar with new chat button", async ({ page }) => {
    const sidebar = page.getByTestId("sidebar");
    await expect(sidebar).toBeVisible();

    const newChatButton = page.getByTestId("new-chat-button");
    await expect(newChatButton).toBeVisible();
  });
});
