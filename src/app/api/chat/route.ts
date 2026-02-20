import { NextRequest, NextResponse } from "next/server";

// Simple AI-like response generator (no external API needed)
function generateResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "Hello! How can I help you today? I'm a ChatGPT clone demo, so I can have basic conversations with you.";
  }

  if (lower.includes("quantum")) {
    return "Quantum computing is a type of computation that harnesses quantum mechanical phenomena like superposition and entanglement. Unlike classical computers that use bits (0 or 1), quantum computers use qubits that can exist in multiple states simultaneously. This allows them to solve certain problems exponentially faster than classical computers, particularly in areas like cryptography, drug discovery, and optimization problems.";
  }

  if (lower.includes("python") || lower.includes("script") || lower.includes("code")) {
    return "Here's a simple example:\n\n```python\n# Sort a list of numbers\nnumbers = [64, 34, 25, 12, 22, 11, 90]\nnumbers.sort()\nprint(f\"Sorted: {numbers}\")\n\n# Or using sorted() for a new list\noriginal = [64, 34, 25, 12, 22, 11, 90]\nsorted_nums = sorted(original)\nprint(f\"Sorted: {sorted_nums}\")\n```\n\nYou can also implement sorting algorithms manually, like bubble sort or quicksort, for learning purposes!";
  }

  if (lower.includes("brainstorm") || lower.includes("name") || lower.includes("startup")) {
    return "Here are some creative startup name ideas:\n\n1. **NexaFlow** - Suggests forward movement and connectivity\n2. **PulsePoint** - Implies vitality and precision\n3. **ClearPath** - Conveys simplicity and direction\n4. **BrightLoop** - Suggests innovation and continuous improvement\n5. **SkyForge** - Implies ambition and creation\n\nWould you like me to brainstorm more names in a specific style or industry?";
  }

  if (lower.includes("let") && lower.includes("const") && lower.includes("var")) {
    return "Here's the difference between `let`, `const`, and `var` in JavaScript:\n\n**`var`** - Function-scoped, hoisted, can be redeclared and reassigned. This is the oldest way and has some quirks.\n\n**`let`** - Block-scoped, not hoisted (in practice), can be reassigned but not redeclared in the same scope.\n\n**`const`** - Block-scoped, not hoisted (in practice), cannot be reassigned or redeclared. However, objects/arrays declared with const can still be mutated.\n\n**Best practice:** Use `const` by default, `let` when you need to reassign, and avoid `var` in modern code.";
  }

  if (lower.includes("thank")) {
    return "You're welcome! Is there anything else I can help you with?";
  }

  // Default response
  return `That's an interesting question! As a demo ChatGPT clone, I have limited responses, but I can help with basic conversations. You asked about: "${userMessage.slice(0, 100)}${userMessage.length > 100 ? "..." : ""}"\n\nTry asking me about:\n- Quantum computing\n- Python programming\n- Brainstorming startup names\n- JavaScript concepts`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, conversationId } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Simulate a small delay for realism
    await new Promise((resolve) => setTimeout(resolve, 500));

    const response = generateResponse(message);

    return NextResponse.json({
      message: response,
      conversationId,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
