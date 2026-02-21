import { NextRequest } from "next/server";

// Comprehensive knowledge base for generating intelligent responses
const knowledgeBase: Record<string, (msg: string) => string> = {
  greeting: () => {
    const greetings = [
      "Hello! 👋 How can I help you today? I'm ready to assist with coding, writing, analysis, math, and much more.",
      "Hi there! Great to see you. What would you like to explore or work on today?",
      "Hey! I'm here to help. Whether it's coding, creative writing, research, or problem-solving — just ask away!",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  },

  coding: (msg: string) => {
    const lower = msg.toLowerCase();

    if (lower.includes("react") || lower.includes("component")) {
      return `Here's a well-structured React component example:

\`\`\`tsx
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch('/api/users');
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  if (loading) return <div className="animate-pulse">Loading...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <ul className="space-y-2">
      {users.map(user => (
        <li key={user.id} className="p-4 bg-white rounded-lg shadow">
          <h3 className="font-semibold">{user.name}</h3>
          <p className="text-gray-600">{user.email}</p>
        </li>
      ))}
    </ul>
  );
}
\`\`\`

This component demonstrates:
- **TypeScript** interfaces for type safety
- **useState** and **useEffect** hooks
- **Loading** and **error** state handling
- **Clean JSX** with Tailwind CSS styling

Would you like me to add features like pagination, search, or sorting?`;
    }

    if (lower.includes("python")) {
      return `Here's a practical Python example:

\`\`\`python
import asyncio
from dataclasses import dataclass
from typing import Optional

@dataclass
class Task:
    """Represents a task in the todo list."""
    id: int
    title: str
    completed: bool = False
    priority: int = 0

class TaskManager:
    def __init__(self):
        self._tasks: list[Task] = []
        self._next_id = 1

    def add_task(self, title: str, priority: int = 0) -> Task:
        task = Task(id=self._next_id, title=title, priority=priority)
        self._tasks.append(task)
        self._next_id += 1
        return task

    def complete_task(self, task_id: int) -> Optional[Task]:
        for task in self._tasks:
            if task.id == task_id:
                task.completed = True
                return task
        return None

    def get_pending(self) -> list[Task]:
        return sorted(
            [t for t in self._tasks if not t.completed],
            key=lambda t: -t.priority
        )

    def summary(self) -> str:
        total = len(self._tasks)
        done = sum(1 for t in self._tasks if t.completed)
        return f"Tasks: {done}/{total} completed"

# Usage
manager = TaskManager()
manager.add_task("Build API endpoints", priority=3)
manager.add_task("Write unit tests", priority=2)
manager.add_task("Update documentation", priority=1)
manager.complete_task(1)
print(manager.summary())
\`\`\`

This demonstrates **dataclasses**, **type hints**, **list comprehensions**, and **sorting** in Python.

Need me to extend this with file persistence or a CLI interface?`;
    }

    if (lower.includes("javascript") || lower.includes("js") || lower.includes("typescript") || lower.includes("ts")) {
      return `Here's a modern TypeScript example:

\`\`\`typescript
type EventCallback<T = unknown> = (data: T) => void;

class EventEmitter {
  private events = new Map<string, Set<EventCallback>>();

  on<T>(event: string, callback: EventCallback<T>): () => void {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }
    this.events.get(event)!.add(callback as EventCallback);
    return () => this.off(event, callback);
  }

  off<T>(event: string, callback: EventCallback<T>): void {
    this.events.get(event)?.delete(callback as EventCallback);
  }

  emit<T>(event: string, data: T): void {
    this.events.get(event)?.forEach(cb => cb(data));
  }
}

// Usage
const emitter = new EventEmitter();
const unsub = emitter.on<{ userId: string }>('login', (e) => {
  console.log('User logged in:', e.userId);
});
emitter.emit('login', { userId: 'abc123' });
unsub(); // Clean up
\`\`\`

Key features: **Generic types**, **Map/Set** for storage, **cleanup function** pattern.

Want me to add wildcard events or async handlers?`;
    }

    return `I'd be happy to help with coding! Here are some things I can do:

- **Write code** in Python, JavaScript, TypeScript, React, and more
- **Debug issues** — paste your code and I'll find the problem
- **Design patterns** — help with architecture and best practices
- **Code reviews** — analyze your code for improvements
- **Write tests** — unit tests, integration tests, e2e tests

Just share what you're working on!`;
  },

  math: (msg: string) => {
    const lower = msg.toLowerCase();

    if (lower.includes("fibonacci")) {
      return `# Fibonacci Sequence

The sequence where each number is the sum of the two preceding ones:

**0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...**

### Formula
F(n) = F(n-1) + F(n-2), with F(0)=0, F(1)=1

\`\`\`python
def fibonacci(n: int) -> list[int]:
    if n <= 0: return []
    if n == 1: return [0]
    fib = [0, 1]
    for _ in range(2, n):
        fib.append(fib[-1] + fib[-2])
    return fib

print(fibonacci(15))
# [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377]
\`\`\`

**Fun fact:** The ratio of consecutive Fibonacci numbers approaches the Golden Ratio (1.618...)!`;
    }

    return `I can help with mathematics! Areas I cover:

- **Algebra** — equations, polynomials, linear algebra
- **Calculus** — derivatives, integrals, limits
- **Probability & Statistics** — distributions, hypothesis testing
- **Number Theory** — primes, modular arithmetic
- **Geometry** — areas, volumes, trigonometry

What mathematical concept or problem would you like to work on?`;
  },

  explain: (msg: string) => {
    const lower = msg.toLowerCase();

    if (lower.includes("quantum")) {
      return `# Quantum Computing Explained

## The Basics

**Classical computers** use **bits** — each bit is either 0 or 1.
**Quantum computers** use **qubits** — which can be 0, 1, or *both at the same time* (superposition).

## Key Concepts

### 1. Superposition
A qubit exists in multiple states simultaneously. With n qubits, you can represent 2^n states at once.

### 2. Entanglement
Two qubits become linked — measuring one instantly affects the other, regardless of distance.

### 3. Quantum Gates
Like logic gates but for qubits — they manipulate quantum states to perform computations.

## Real-World Applications
- **Drug discovery** — simulating molecular interactions
- **Cryptography** — breaking and creating encryption
- **Optimization** — solving complex logistics problems
- **Machine learning** — faster training of AI models

Companies like IBM, Google, and Microsoft are building quantum computers with 100+ qubits. Google achieved "quantum supremacy" in 2019.

Would you like to dive deeper into any of these concepts?`;
    }

    if (lower.includes("machine learning") || lower.includes("ai") || lower.includes("neural")) {
      return `# Machine Learning Explained

## What is it?
Computers **learn patterns from data** instead of being explicitly programmed.

## Three Types

### 1. Supervised Learning
- **Input:** Labeled data (input to correct output)
- **Examples:** Spam detection, image classification

### 2. Unsupervised Learning
- **Input:** Unlabeled data
- **Examples:** Customer segmentation, anomaly detection

### 3. Reinforcement Learning
- **Input:** Environment with rewards/penalties
- **Examples:** Game AI, robotics, self-driving cars

## Neural Networks

Inspired by the human brain:
\`\`\`
Input Layer -> Hidden Layers -> Output Layer
   [x1]    ->   [h1] [h2]  ->    [y]
   [x2]    ->   [h3] [h4]  ->
\`\`\`

Each connection has a **weight** that adjusts during training.

| Term | Meaning |
|------|---------|
| **Epoch** | One pass through all training data |
| **Loss** | How wrong the predictions are |
| **Overfitting** | Model memorizes data, fails on new data |

Want to explore deep learning, NLP, or computer vision?`;
    }

    return `I'd love to explain concepts! I can break down complex topics in:

- **Science** — physics, chemistry, biology
- **Technology** — programming, systems design
- **Mathematics** — from basic to advanced
- **General Knowledge** — history, economics, philosophy

What topic would you like me to explain?`;
  },

  creative: (msg: string) => {
    const lower = msg.toLowerCase();

    if (lower.includes("story") || lower.includes("write")) {
      return `# The Last Algorithm

The old programmer sat in the glow of her monitor, the cursor blinking like a heartbeat. Forty years of code — forty years of solving puzzles others said couldn't be solved.

"One more," she whispered.

The problem was elegant in its impossibility: a function that could predict not what *would* happen, but what *should* happen. Not prediction — *wisdom*.

She began to type.

\`\`\`
function shouldHappen(event, context, consequences) {
  const impact = measureRipples(event, context);
  const growth = assessLearning(consequences);
  return growth > impact.cost
    ? { proceed: true, reason: "growth" }
    : { proceed: false, reason: "patience" };
}
\`\`\`

The tests ran green. Not because the algorithm was clever, but because it understood something the others didn't.

*Some problems aren't meant to be solved. They're meant to be understood.*

She smiled, saved the file, and closed her laptop for the last time.

---

*Want me to continue this story or write something in a different genre?*`;
    }

    if (lower.includes("poem")) {
      return `# Digital Dreams

Lines of code like rivers flow,
Through silicon valleys, far below,
Where electrons dance in binary light,
And algorithms dream through the night.

A semicolon holds its breath,
Between creation and syntax death,
While functions call across the void,
And memory, allocated, deployed.

The cursor blinks — a patient friend,
Awaiting stories without end,
Each keystroke building worlds unseen,
On phosphor glow and pixel sheen.

*We are the architects of thought,*
*Building what cannot be bought,*
*In languages both old and new,*
*We make the impossible come true.*

---

Want a poem on a different topic, or a different style (haiku, sonnet, free verse)?`;
    }

    if (lower.includes("startup") || lower.includes("name") || lower.includes("brainstorm")) {
      return `# Startup Name Ideas

## Tech-Forward
1. **NexaCore** — Next + Core, cutting-edge
2. **ByteForge** — Technical, powerful
3. **Synthwave AI** — Modern, innovative
4. **Quantum Leap Labs** — Science-inspired

## Clean & Simple
5. **Clearpath** — Direct, trustworthy
6. **Luminary** — Light-inspired
7. **Zenith** — Peak, highest point
8. **Drift** — Smooth, effortless

## Creative & Fun
9. **Pixelberry** — Playful, memorable
10. **Moonshot Studios** — Ambitious
11. **Wildcard** — Exciting
12. **Sparkline** — Data meets creativity

### Naming Tips:
- Check domain availability (.com is still king)
- Google it for trademark conflicts
- Say it out loud — does it sound good?
- Can people spell it after hearing it?

Want more names in a specific industry or style?`;
    }

    return `I can help with creative tasks!

- **Writing** — stories, poems, essays, scripts
- **Brainstorming** — ideas, names, concepts
- **Creative projects** — marketing copy, taglines
- **Professional writing** — emails, proposals

What creative challenge can I help you with?`;
  },
};

function classifyAndRespond(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (/^(hi|hello|hey|howdy|yo|sup|good\s*(morning|afternoon|evening)|greetings)\b/i.test(lower)) {
    return knowledgeBase.greeting(userMessage);
  }

  if (lower.includes("what can you do") || lower.includes("help me") || (lower.includes("what") && lower.includes("capable"))) {
    return `I'm a versatile AI assistant! Here's what I can help with:

### Coding & Development
Write, debug, and explain code in Python, JavaScript, TypeScript, React, and more.

### Writing & Creative
Stories, poems, emails, essays, marketing copy, and brainstorming.

### Learning & Explanation
Break down complex topics in science, math, technology, and more.

### Analysis & Problem Solving
Data analysis, math problems, logic puzzles, and strategic thinking.

Just ask me anything! What would you like to start with?`;
  }

  if (/(code|program|function|class|api|debug|react|python|javascript|typescript|html|css|sql|algorithm|endpoint|component|hook)/i.test(lower)) {
    return knowledgeBase.coding(userMessage);
  }

  if (/(math|calcul|equation|formula|fibonacci|prime|algebra|geometry|statistic|probability)/i.test(lower)) {
    return knowledgeBase.math(userMessage);
  }

  if (/(explain|what\s+is|how\s+does|tell\s+me\s+about|describe|quantum|machine\s+learning|blockchain|neural)/i.test(lower)) {
    return knowledgeBase.explain(userMessage);
  }

  if (/(write|story|poem|creative|brainstorm|startup|name|idea|essay|blog|article)/i.test(lower)) {
    return knowledgeBase.creative(userMessage);
  }

  if (/(thank|thanks|thx|appreciate)/i.test(lower)) {
    const responses = [
      "You're welcome! Is there anything else I can help you with?",
      "Happy to help! Let me know if you have more questions.",
      "Glad I could assist! Feel free to ask anything else.",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  if (/(bye|goodbye|see\s*you|take\s*care|good\s*night)/i.test(lower)) {
    return "Goodbye! It was great chatting with you. Feel free to come back anytime!";
  }

  return `That's a great question about "${userMessage.slice(0, 80)}${userMessage.length > 80 ? "..." : ""}".

While I'm a demo ChatGPT clone with built-in responses, I can have meaningful conversations on many topics:

- **Coding** — "Write a React component" or "Explain async/await"
- **Science** — "Explain quantum computing" or "How does ML work?"
- **Math** — "Explain the Fibonacci sequence"
- **Creative** — "Write a short story" or "Brainstorm startup names"

Try one of these topics for a detailed response!`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, model } = body;

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const response = classifyAndRespond(message);

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ type: "start", model: model || "gpt-4o" })}\n\n`)
        );

        const chunkSize = 3 + Math.floor(Math.random() * 5);
        for (let i = 0; i < response.length; i += chunkSize) {
          const chunk = response.slice(i, i + chunkSize);
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ type: "content", content: chunk })}\n\n`)
          );
          await new Promise((resolve) =>
            setTimeout(resolve, 10 + Math.random() * 20)
          );
        }

        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ type: "done" })}\n\n`)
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
