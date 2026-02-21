import { NextRequest } from "next/server";
import { ModelId } from "@/types/chat";

// Comprehensive response generator that feels like real AI
function generateResponse(userMessage: string, model: ModelId): string {
  const lower = userMessage.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|howdy|greetings|sup|what'?s up)/i.test(lower)) {
    const greetings = [
      "Hello! I'm here to help you with anything you need. What can I assist you with today?",
      "Hi there! Welcome to ChatGPT. How can I help you today?",
      "Hey! Great to see you. What would you like to explore or discuss?",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // Quantum computing
  if (lower.includes("quantum")) {
    return `## Quantum Computing Explained

Quantum computing is a revolutionary type of computation that leverages **quantum mechanical phenomena** to process information in fundamentally new ways.

### Key Concepts

1. **Qubits vs Bits**: Unlike classical bits that are either 0 or 1, quantum bits (qubits) can exist in a **superposition** of both states simultaneously.

2. **Entanglement**: When qubits become entangled, the state of one instantly influences another, regardless of distance.

3. **Quantum Gates**: Operations on qubits use quantum gates that manipulate probability amplitudes.

### Real-World Applications

| Application | Description |
|------------|-------------|
| Cryptography | Breaking and creating encryption |
| Drug Discovery | Simulating molecular interactions |
| Optimization | Solving complex logistics problems |
| AI/ML | Accelerating training of models |

### Current State

Companies like **IBM**, **Google**, and **Microsoft** are racing to build practical quantum computers. Google's Sycamore processor achieved "quantum supremacy" in 2019.

> "I think I can safely say that nobody understands quantum mechanics." - Richard Feynman

Would you like to dive deeper into any of these aspects?`;
  }

  // Code/programming questions
  if (lower.includes("python") || lower.includes("script") || lower.includes("sort")) {
    return `## Python Sorting Examples

Here are several ways to sort numbers in Python:

### Built-in Sorting

\`\`\`python
# Using list.sort() - modifies in place
numbers = [64, 34, 25, 12, 22, 11, 90]
numbers.sort()
print(f"Sorted: {numbers}")
# Output: Sorted: [11, 12, 22, 25, 34, 64, 90]

# Using sorted() - returns new list
original = [64, 34, 25, 12, 22, 11, 90]
sorted_nums = sorted(original)
print(f"Original: {original}")
print(f"Sorted: {sorted_nums}")
\`\`\`

### Custom Sorting

\`\`\`python
# Sort by custom key
students = [("Alice", 85), ("Bob", 92), ("Charlie", 78)]
students.sort(key=lambda x: x[1], reverse=True)
print(students)
# Output: [('Bob', 92), ('Alice', 85), ('Charlie', 78)]
\`\`\`

### Implementing Quicksort

\`\`\`python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

result = quicksort([64, 34, 25, 12, 22, 11, 90])
print(f"Quicksorted: {result}")
\`\`\`

> **Tip**: For most use cases, Python's built-in \`sort()\` uses **TimSort** (O(n log n)) and is highly optimized!`;
  }

  // JavaScript/TypeScript
  if (lower.includes("javascript") || lower.includes("typescript") || lower.includes("react") || (lower.includes("let") && lower.includes("const"))) {
    return `## JavaScript Variable Declarations

### \`var\` (Legacy - Avoid)
\`\`\`javascript
var x = 10;
var x = 20; // No error - can redeclare
// Function-scoped, hoisted

if (true) {
  var leaked = "I'm accessible outside!";
}
console.log(leaked); // Works! (var ignores block scope)
\`\`\`

### \`let\` (Use for mutable variables)
\`\`\`javascript
let count = 0;
count = 1; // OK - can reassign
// let count = 2; // Error! Cannot redeclare

if (true) {
  let blockScoped = "Only here";
}
// console.log(blockScoped); // Error! Not accessible
\`\`\`

### \`const\` (Use by default)
\`\`\`javascript
const PI = 3.14159;
// PI = 3; // Error! Cannot reassign

// But objects/arrays CAN be mutated:
const user = { name: "Alice" };
user.name = "Bob"; // This works!
user.age = 25; // This works too!
// user = {}; // Error! Cannot reassign the reference
\`\`\`

### Quick Reference

| Feature | \`var\` | \`let\` | \`const\` |
|---------|-------|-------|---------|
| Scope | Function | Block | Block |
| Hoisted | Yes | TDZ* | TDZ* |
| Redeclare | Yes | No | No |
| Reassign | Yes | Yes | No |

*TDZ = Temporal Dead Zone

> **Best Practice**: Use \`const\` by default, \`let\` when reassignment is needed, never use \`var\`.`;
  }

  // Brainstorming
  if (lower.includes("brainstorm") || lower.includes("name") || lower.includes("startup") || lower.includes("idea")) {
    return `## Startup Name Ideas

Here are some creative names organized by style:

### Modern & Tech-Forward
- **NexaFlow** - Suggests next-generation connectivity
- **Synthwave AI** - Blending synthesis and innovation
- **QuantumLeap** - Implies transformative technology

### Clean & Professional
- **ClearPath** - Conveys simplicity and direction
- **TrueNorth** - Suggests guidance and reliability
- **Meridian Labs** - Scientific yet approachable

### Creative & Memorable
- **Firefly Digital** - Warm, bright, and natural
- **OceanMind** - Deep intelligence
- **SkyForge** - Ambitious and constructive

### Tips for Choosing a Name
1. Check domain availability (.com preferred)
2. Search trademark databases
3. Say it out loud - is it easy to pronounce?
4. Test with your target audience
5. Consider international implications

Would you like me to brainstorm names for a specific industry or style?`;
  }

  // Math and calculations
  if (lower.includes("math") || lower.includes("calculate") || lower.includes("equation") || lower.includes("formula")) {
    return `## Mathematics Help

I can help with various math topics! Here are some common areas:

### Algebra
\`\`\`
Quadratic Formula: x = (-b ± √(b²-4ac)) / 2a

Example: x² + 5x + 6 = 0
a=1, b=5, c=6
x = (-5 ± √(25-24)) / 2
x = (-5 ± 1) / 2
x = -2 or x = -3
\`\`\`

### Calculus Basics
\`\`\`
d/dx(xⁿ) = n·xⁿ⁻¹
∫xⁿ dx = xⁿ⁺¹/(n+1) + C

Example: d/dx(x³) = 3x²
Example: ∫x² dx = x³/3 + C
\`\`\`

### Statistics
\`\`\`
Mean: μ = Σx / n
Standard Deviation: σ = √(Σ(x-μ)² / n)
\`\`\`

What specific math topic would you like help with?`;
  }

  // Writing help
  if (lower.includes("write") || lower.includes("essay") || lower.includes("email") || lower.includes("letter")) {
    return `## Writing Assistant

I'd be happy to help you write! Here are some tips based on the type of writing:

### Email Structure
\`\`\`
Subject: Clear and specific

Hi [Name],

[Opening - State purpose in 1 sentence]

[Body - Key details, organized logically]

[Closing - Clear call to action]

Best regards,
[Your name]
\`\`\`

### Essay Structure
1. **Introduction**: Hook + thesis statement
2. **Body Paragraphs**: Topic sentence → Evidence → Analysis
3. **Conclusion**: Restate thesis + broader implications

### Quick Writing Tips
- ✅ Use active voice: "The team completed the project"
- ❌ Avoid passive: "The project was completed by the team"
- ✅ Be specific: "Revenue increased 23% in Q3"
- ❌ Avoid vague: "Revenue went up a lot"

What would you like me to help you write?`;
  }

  // Thank you
  if (lower.includes("thank") || lower.includes("thanks")) {
    return "You're welcome! I'm glad I could help. Feel free to ask me anything else - I'm here whenever you need assistance! 😊";
  }

  // Help / what can you do
  if (lower.includes("help") || lower.includes("what can you do") || lower.includes("capabilities")) {
    return `## What I Can Help With

I'm a versatile AI assistant. Here are some things I can do:

### 💻 Coding & Tech
- Write and debug code in multiple languages
- Explain programming concepts
- Review code and suggest improvements

### 📝 Writing & Content
- Draft emails, essays, and articles
- Edit and improve existing text
- Generate creative content

### 📊 Analysis & Research
- Break down complex topics
- Compare options and provide recommendations
- Summarize information

### 🎨 Creative Tasks
- Brainstorm ideas
- Write stories and poetry
- Create marketing copy

### 🧮 Math & Science
- Solve equations
- Explain scientific concepts
- Help with statistics

### 💡 Problem Solving
- Strategic thinking and planning
- Decision-making frameworks
- Troubleshooting issues

Just ask me anything and I'll do my best to help!`;
  }

  // Jokes
  if (lower.includes("joke") || lower.includes("funny")) {
    const jokes = [
      "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
      "A SQL query walks into a bar, walks up to two tables and asks... 'Can I JOIN you?' 🍺",
      "Why was the JavaScript developer sad? Because he didn't Node how to Express himself! 😄",
      "There are only 10 types of people in the world: those who understand binary and those who don't. 🤓",
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  // Weather/time (simulated)
  if (lower.includes("weather") || lower.includes("time") || lower.includes("date")) {
    return "I don't have access to real-time data like weather or current time since I'm a demo application. However, in a production ChatGPT, this would integrate with live APIs to provide current information!\n\nIs there something else I can help you with?";
  }

  // Default intelligent response
  const responses = [
    `That's a great question! Let me share my thoughts on that.\n\nWhile I'm a demo version with pre-configured responses, I can still engage with your query about: **"${userMessage.slice(0, 80)}${userMessage.length > 80 ? "..." : ""}"**\n\n### Here are some things I can help with:\n- 💻 **Coding**: Python, JavaScript, TypeScript, and more\n- 📝 **Writing**: Emails, essays, creative content\n- 🧮 **Math**: Equations, statistics, calculus\n- 💡 **Brainstorming**: Ideas, names, strategies\n- 🔬 **Science**: Quantum computing, physics, biology\n\nTry asking me about any of these topics for a detailed response!`,
    `Interesting question! Here's what I think about **"${userMessage.slice(0, 60)}${userMessage.length > 60 ? "..." : ""}"**\n\nAs a demo ChatGPT clone, I have a curated set of responses. For the best experience, try topics like:\n\n1. **Programming** - Ask about Python, JavaScript, or algorithms\n2. **Brainstorming** - Request startup names or creative ideas\n3. **Science** - Explore quantum computing and more\n4. **Writing** - Get help with emails and essays\n5. **Math** - Solve equations and learn formulas\n\nI'm continuously being improved to handle more topics! 🚀`,
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, model = "gpt-4o" } = body;

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const response = generateResponse(message, model as ModelId);

    // Stream the response character by character
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const words = response.split(/(?<=\s)/);
        for (let i = 0; i < words.length; i++) {
          const chunk = words[i];
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ content: chunk })}\n\n`)
          );
          // Variable delay for natural feeling
          const delay = chunk.includes("\n") ? 30 : chunk.includes("```") ? 10 : Math.random() * 20 + 10;
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
