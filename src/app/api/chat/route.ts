import { NextRequest } from "next/server";

interface KnowledgeEntry {
  keywords: string[];
  response: string;
}

const knowledgeBase: KnowledgeEntry[] = [
  {
    keywords: ["hello", "hi", "hey", "greetings", "good morning", "good afternoon", "good evening"],
    response: `Hello! 👋 I'm ChatGPT, your AI assistant. I'm here to help you with a wide range of tasks:

- **Writing & Editing** — essays, emails, stories, code documentation
- **Coding** — debugging, explaining concepts, writing functions
- **Analysis** — breaking down complex topics, comparing options
- **Creative Work** — brainstorming, storytelling, generating ideas
- **Learning** — explaining concepts at any level

What can I help you with today?`,
  },
  {
    keywords: ["quantum computing", "quantum computer", "qubit"],
    response: `# Quantum Computing Explained

Quantum computing is a revolutionary type of computation that leverages the principles of **quantum mechanics** to process information in fundamentally different ways than classical computers.

## Key Concepts

### 1. Qubits vs Classical Bits
- **Classical bits** can be either \`0\` or \`1\`
- **Qubits** can exist in a **superposition** of both states simultaneously
- This means a quantum computer with \`n\` qubits can represent \`2^n\` states at once

### 2. Superposition
Think of a coin spinning in the air — it's neither heads nor tails until it lands. Qubits work similarly, existing in multiple states until measured.

### 3. Entanglement
When qubits become entangled, the state of one qubit instantly influences another, regardless of distance. Einstein called this "spooky action at a distance."

### 4. Quantum Gates
Just as classical computers use logic gates (AND, OR, NOT), quantum computers use **quantum gates** to manipulate qubits:

\`\`\`
Hadamard Gate (H): Creates superposition
CNOT Gate: Creates entanglement
Pauli Gates (X, Y, Z): Single-qubit rotations
\`\`\`

## Real-World Applications
| Field | Application |
|-------|------------|
| Cryptography | Breaking RSA, quantum key distribution |
| Drug Discovery | Molecular simulation |
| Finance | Portfolio optimization |
| AI/ML | Quantum neural networks |
| Climate | Weather modeling |

## Current Leaders
- **IBM** — Eagle (127 qubits), Condor (1,121 qubits)
- **Google** — Sycamore (achieved quantum supremacy)
- **Microsoft** — Topological approach
- **IonQ** — Trapped ion technology

Would you like me to dive deeper into any of these topics?`,
  },
  {
    keywords: ["python", "script", "sort", "algorithm"],
    response: `# Python Sorting Examples

Here are several ways to sort data in Python, from simple to advanced:

## 1. Built-in Sorting

\`\`\`python
# Using sorted() - returns a new list
numbers = [64, 34, 25, 12, 22, 11, 90]
sorted_numbers = sorted(numbers)
print(f"Sorted: {sorted_numbers}")
# Output: Sorted: [11, 12, 22, 25, 34, 64, 90]

# Using .sort() - sorts in place
numbers.sort()
print(f"In-place sorted: {numbers}")

# Reverse sort
desc_sorted = sorted(numbers, reverse=True)
print(f"Descending: {desc_sorted}")
\`\`\`

## 2. Custom Sort with Key Functions

\`\`\`python
# Sort strings by length
words = ["banana", "pie", "Washington", "book"]
sorted_words = sorted(words, key=len)
print(sorted_words)
# Output: ['pie', 'book', 'banana', 'Washington']

# Sort dictionaries by a specific field
students = [
    {"name": "Alice", "grade": 88},
    {"name": "Bob", "grade": 95},
    {"name": "Charlie", "grade": 72},
]
by_grade = sorted(students, key=lambda s: s["grade"], reverse=True)
for s in by_grade:
    print(f"{s['name']}: {s['grade']}")
\`\`\`

## 3. Implementing Quick Sort

\`\`\`python
def quicksort(arr: list) -> list:
    """Efficient divide-and-conquer sorting algorithm."""
    if len(arr) <= 1:
        return arr

    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]

    return quicksort(left) + middle + quicksort(right)

# Test it
data = [64, 34, 25, 12, 22, 11, 90]
print(f"Quick sorted: {quicksort(data)}")
\`\`\`

## 4. Performance Comparison

| Algorithm | Best Case | Average | Worst Case | Space |
|-----------|-----------|---------|------------|-------|
| Tim Sort (built-in) | O(n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |

> 💡 **Pro tip:** Python's built-in \`sorted()\` uses **Tim Sort**, which is a hybrid of merge sort and insertion sort — it's almost always the best choice!

Want me to explain any specific algorithm in more detail?`,
  },
  {
    keywords: ["brainstorm", "startup", "name", "business", "company"],
    response: `# 🚀 Startup Name Ideas

Here's a curated collection of startup names organized by style:

## Modern & Tech-Forward
| Name | Why It Works |
|------|-------------|
| **NexaFlow** | "Next" + "Flow" — suggests forward movement |
| **Synthetica** | Implies synthesis and innovation |
| **PulsePoint** | Vital, real-time, precise |
| **QuantumLeap** | Big jumps in technology |
| **CipherCore** | Security + foundation |

## Clean & Minimalist
- **Clarity** — Simple and trustworthy
- **Lumi** — Light, brightness, illumination
- **Versa** — Versatile, adaptable
- **Prism** — Multiple perspectives, colorful
- **Onyx** — Sleek, premium, solid

## Playful & Memorable
- **BrightLoop** — Continuous improvement with energy
- **SkyForge** — Ambitious creation
- **MoonPilot** — Navigation + exploration
- **PixelDust** — Digital magic
- **CloudNine** — Happiness + cloud technology

## Name Generation Framework

When creating a name, consider these strategies:

\`\`\`
1. Portmanteau: Combine two words
   Instagram = Instant + Telegram
   Pinterest = Pin + Interest

2. Misspelling: Change a letter
   Lyft, Tumblr, Flickr

3. Metaphor: Use nature/science terms
   Amazon, Apple, Uber

4. Acronym: Short memorable letters
   IBM, NASA, HBO
\`\`\`

## Quick Checklist ✅
- [ ] Is the **.com** domain available?
- [ ] Is it easy to **spell** and **pronounce**?
- [ ] Does it have **negative meanings** in other languages?
- [ ] Can you get matching **social media** handles?
- [ ] Is it **trademarkable**?

Would you like me to brainstorm names for a specific industry or style?`,
  },
  {
    keywords: ["javascript", "let", "const", "var", "variable"],
    response: `# JavaScript Variables: \`let\`, \`const\`, and \`var\`

Understanding the difference between these three is fundamental to modern JavaScript.

## Quick Comparison

| Feature | \`var\` | \`let\` | \`const\` |
|---------|--------|--------|----------|
| Scope | Function | Block | Block |
| Hoisting | ✅ (initialized as \`undefined\`) | ✅ (TDZ) | ✅ (TDZ) |
| Redeclaration | ✅ | ❌ | ❌ |
| Reassignment | ✅ | ✅ | ❌ |
| Global object | ✅ (\`window\`) | ❌ | ❌ |

## Examples

### \`var\` — Function Scoped (Legacy)

\`\`\`javascript
function example() {
  if (true) {
    var x = 10;  // Function scoped, NOT block scoped
  }
  console.log(x);  // ✅ 10 — accessible outside the if block!
}

// Hoisting issue
console.log(name);  // undefined (not an error!)
var name = "Alice";
\`\`\`

### \`let\` — Block Scoped

\`\`\`javascript
function example() {
  if (true) {
    let x = 10;  // Block scoped
  }
  console.log(x);  // ❌ ReferenceError: x is not defined
}

// No hoisting issues
console.log(name);  // ❌ ReferenceError (Temporal Dead Zone)
let name = "Alice";

// Can be reassigned
let count = 0;
count = 1;  // ✅ Works fine
\`\`\`

### \`const\` — Block Scoped & Immutable Binding

\`\`\`javascript
const PI = 3.14159;
PI = 3;  // ❌ TypeError: Assignment to constant variable

// BUT objects/arrays can be mutated!
const user = { name: "Alice" };
user.name = "Bob";  // ✅ This works!
user.age = 25;      // ✅ This works too!
// user = {};        // ❌ This fails — can't reassign the reference

const colors = ["red"];
colors.push("blue");  // ✅ Works — mutating the array
// colors = [];       // ❌ Fails — can't reassign
\`\`\`

## Best Practices 🎯

\`\`\`javascript
// ✅ Use const by default
const MAX_RETRIES = 3;
const config = { debug: true };
const users = [];

// ✅ Use let when you need to reassign
let currentIndex = 0;
let isLoading = true;

// ❌ Avoid var in modern code
// var is only needed for legacy compatibility
\`\`\`

> 💡 **Rule of thumb:** Start with \`const\`. If you need to reassign, change to \`let\`. Never use \`var\` in new code.

Would you like me to explain more about JavaScript scoping or closures?`,
  },
  {
    keywords: ["react", "hooks", "usestate", "useeffect", "component"],
    response: `# React Hooks Guide

Here's a comprehensive overview of the most important React hooks:

## useState — State Management

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(prev => prev + 1)}>
        Increment
      </button>
    </div>
  );
}
\`\`\`

## useEffect — Side Effects

\`\`\`jsx
import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchUser() {
      setLoading(true);
      const res = await fetch(\`/api/users/\${userId}\`);
      const data = await res.json();

      if (!cancelled) {
        setUser(data);
        setLoading(false);
      }
    }

    fetchUser();

    return () => { cancelled = true; }; // Cleanup
  }, [userId]); // Re-run when userId changes

  if (loading) return <p>Loading...</p>;
  return <h1>{user?.name}</h1>;
}
\`\`\`

## useCallback & useMemo — Performance

\`\`\`jsx
import { useCallback, useMemo } from 'react';

function ExpensiveComponent({ items, onSelect }) {
  // Memoize expensive computation
  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
  }, [items]);

  // Memoize callback to prevent child re-renders
  const handleSelect = useCallback((id) => {
    onSelect(id);
  }, [onSelect]);

  return sortedItems.map(item => (
    <Item key={item.id} item={item} onSelect={handleSelect} />
  ));
}
\`\`\`

## Custom Hooks — Reusable Logic

\`\`\`jsx
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Usage
function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  // ...
}
\`\`\`

Want me to explain any hook in more detail?`,
  },
  {
    keywords: ["explain", "what is", "tell me about", "how does", "define"],
    response: `That's a great question! Let me break this down for you.

When approaching any complex topic, I find it helpful to think about it in layers:

## Framework for Understanding

1. **The Basics** — What is it at its core?
2. **How it Works** — The mechanisms behind it
3. **Why it Matters** — Real-world applications
4. **Going Deeper** — Advanced concepts and nuances

Could you tell me more specifically what you'd like me to explain? I can adjust my explanation to be:

- 🎓 **Academic** — detailed with technical depth
- 🗣️ **Conversational** — like explaining to a friend
- 👶 **ELI5** — simple enough for a 5-year-old
- 💻 **Technical** — with code examples and specifications

The more specific your question, the more helpful I can be!`,
  },
  {
    keywords: ["write", "essay", "article", "blog", "post"],
    response: `# Writing Assistant ✍️

I'd love to help you write! Here's how I can assist:

## What I Can Write

- **Blog posts** — engaging, SEO-friendly content
- **Essays** — academic or persuasive writing
- **Articles** — journalistic or informational pieces
- **Technical docs** — clear documentation and guides
- **Creative writing** — stories, poetry, scripts

## To get started, tell me:

1. **Topic** — What should I write about?
2. **Tone** — Formal, casual, persuasive, informative?
3. **Length** — Short (300 words), medium (800 words), or long (1500+ words)?
4. **Audience** — Who will read this?
5. **Key points** — Any specific things to include?

## Quick Tips for Great Writing

\`\`\`
✅ Hook the reader in the first sentence
✅ Use short paragraphs (2-3 sentences)
✅ Include examples and anecdotes
✅ End with a clear call to action
✅ Read it aloud to check the flow
\`\`\`

Share your topic, and I'll craft something compelling! 🚀`,
  },
  {
    keywords: ["thank", "thanks", "thx", "appreciate"],
    response: `You're very welcome! 😊 I'm glad I could help.

If you have any more questions or need further assistance, don't hesitate to ask. I'm here to help with:

- 💡 Answering questions
- 💻 Writing or debugging code
- ✍️ Creating content
- 🧠 Brainstorming ideas
- 📊 Analyzing information

Have a great day! 🌟`,
  },
  {
    keywords: ["who are you", "what are you", "about yourself", "your name"],
    response: `# About Me 🤖

I'm **ChatGPT**, an AI language model created by OpenAI. Well, technically I'm a **demo clone** of ChatGPT built to showcase what a conversational AI interface looks like!

## What I Can Do
- 💬 Have natural conversations
- 💻 Help with programming and debugging
- ✍️ Write and edit content
- 🧠 Explain complex topics simply
- 🎨 Brainstorm creative ideas
- 📊 Analyze and organize information

## What I Can't Do
- 🌐 Browse the internet in real-time
- 🖼️ Generate or view images
- 📁 Access your files or computer
- 🔮 Predict the future

## Fun Facts
- I process text using **transformer architecture**
- I was trained on a diverse dataset of text from the internet
- I can understand and generate text in many languages
- Each conversation is independent — I don't remember previous chats

How can I help you today?`,
  },
  {
    keywords: ["api", "rest", "endpoint", "http", "fetch"],
    response: `# REST API Guide

Here's a comprehensive guide to working with REST APIs:

## HTTP Methods

| Method | Purpose | Idempotent |
|--------|---------|-----------|
| \`GET\` | Retrieve data | ✅ |
| \`POST\` | Create new resource | ❌ |
| \`PUT\` | Update entire resource | ✅ |
| \`PATCH\` | Partial update | ❌ |
| \`DELETE\` | Remove resource | ✅ |

## JavaScript Fetch Examples

\`\`\`javascript
// GET request
const response = await fetch('https://api.example.com/users');
const users = await response.json();

// POST request
const newUser = await fetch('https://api.example.com/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alice', email: 'alice@example.com' })
});

// Error handling
async function fetchData(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (error) {
    console.error('Fetch failed:', error);
    throw error;
  }
}
\`\`\`

## Status Codes

\`\`\`
2xx Success:  200 OK, 201 Created, 204 No Content
3xx Redirect: 301 Moved, 304 Not Modified
4xx Client:   400 Bad Request, 401 Unauthorized, 404 Not Found
5xx Server:   500 Internal Error, 503 Service Unavailable
\`\`\`

Want me to go deeper into any API topic?`,
  },
];

function generateResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase().trim();

  // Check knowledge base
  for (const entry of knowledgeBase) {
    const matchCount = entry.keywords.filter((kw) => lower.includes(kw)).length;
    if (matchCount > 0) {
      return entry.response;
    }
  }

  // Math operations
  const mathMatch = lower.match(/(?:what(?:'s| is)\s+)?(\d+)\s*([+\-*/^])\s*(\d+)/);
  if (mathMatch) {
    const [, a, op, b] = mathMatch;
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    let result: number;
    switch (op) {
      case "+": result = numA + numB; break;
      case "-": result = numA - numB; break;
      case "*": result = numA * numB; break;
      case "/": result = numB !== 0 ? numA / numB : NaN; break;
      case "^": result = Math.pow(numA, numB); break;
      default: result = NaN;
    }
    if (!isNaN(result)) {
      return `The answer is **${result}**\n\n\`\`\`\n${numA} ${op} ${numB} = ${result}\n\`\`\`\n\nWould you like me to help with any other calculations?`;
    }
  }

  // Default intelligent response
  const userWords = userMessage.split(/\s+/).length;
  if (userWords <= 3) {
    return `I'd be happy to help with that! Could you provide a bit more detail about what you're looking for?

For example:
- If you have a **coding question**, share the language and what you're trying to achieve
- If you need **information**, tell me the specific topic
- If you want **creative help**, describe the project or idea

The more context you give me, the better I can assist! 💡`;
  }

  return `That's a thoughtful question about "${userMessage.slice(0, 60)}${userMessage.length > 60 ? "..." : ""}". Let me share my perspective:

While I'm a demo version with pre-built responses, in a full implementation I would use advanced language models to provide detailed, nuanced answers to any topic.

Here's what I **can** help with right now:

- 🔬 **Quantum Computing** — detailed explanations
- 🐍 **Python Programming** — sorting algorithms and more
- 💡 **Startup Brainstorming** — creative name generation
- 📝 **JavaScript Concepts** — let, const, var explained
- ⚛️ **React Hooks** — comprehensive guide
- 🌐 **REST APIs** — HTTP methods and fetch examples
- ✍️ **Writing Assistance** — essays, articles, and blogs

Try asking about any of these topics for a rich, detailed response!

> 💡 **Tip:** You can also try asking me to explain something, write code, or brainstorm ideas.`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, conversationId, model } = body;

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const responseText = generateResponse(message);

    // Create a streaming response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        // Simulate thinking delay based on model
        const thinkDelay = model === "o1-preview" || model === "o1-mini" ? 1500 : 300;
        await new Promise((r) => setTimeout(r, thinkDelay));

        // Stream the response character by character with variable speed
        const words = responseText.split(/(\s+)/);
        for (let i = 0; i < words.length; i++) {
          const word = words[i];
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ content: word, done: false })}\n\n`)
          );
          // Variable delay: faster for whitespace, slower for content
          const delay = word.trim() === "" ? 5 : Math.random() * 20 + 10;
          await new Promise((r) => setTimeout(r, delay));
        }

        // Send completion signal
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ content: "", done: true, conversationId })}\n\n`
          )
        );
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
