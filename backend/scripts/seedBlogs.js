
import "dotenv/config";
import mongoose from "mongoose";
import Blog from "../models/Blog.js";

const blogs = [
  {
    title: "Getting Started with the MERN Stack",
    slug: "getting-started-with-mern-stack",
    excerpt:
      "Learn how MongoDB, Express, React and Node.js work together to build modern full-stack applications.",
    coverImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=85",
    content: `# Getting Started with the MERN Stack

The MERN stack is a popular technology stack for building full-stack web applications.

## What is MERN?

- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – JavaScript runtime

## Create an Express Server

\`\`\`javascript
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to MERN Stack"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
\`\`\`

## Create a React Component

\`\`\`jsx
function App() {
  return (
    <div>
      <h1>Hello MERN Stack!</h1>
      <p>Build something amazing.</p>
    </div>
  );
}

export default App;
\`\`\`

## Conclusion

MERN provides everything needed to build scalable and modern web applications using JavaScript.`,
    category: "Web Development",
    tags: ["MERN", "MongoDB", "React", "Node.js"],
    author: "Sachin",
    published: true,
    featured: true,
    seoTitle: "Getting Started with MERN Stack Development",
    seoDescription:
      "Learn MERN stack development with practical React and Express code examples.",
  },

  {
    title: "JavaScript Array Methods Every Developer Should Know",
    slug: "javascript-array-methods-developers-should-know",
    excerpt:
      "Understand map, filter, reduce and find with practical JavaScript examples.",
    coverImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=85",
    content: `# JavaScript Array Methods

JavaScript provides useful array methods that make working with data easier.

## 1. Map

The map method creates a new array by transforming every element.

\`\`\`javascript
const numbers = [1, 2, 3, 4];

const doubled = numbers.map((number) => {
  return number * 2;
});

console.log(doubled);
// [2, 4, 6, 8]
\`\`\`

## 2. Filter

Filter returns elements that match a condition.

\`\`\`javascript
const numbers = [10, 20, 30, 40];

const result = numbers.filter(
  (number) => number > 20
);

console.log(result);
// [30, 40]
\`\`\`

## 3. Reduce

Reduce combines array values into a single result.

\`\`\`javascript
const prices = [100, 200, 300];

const total = prices.reduce(
  (sum, price) => sum + price,
  0
);

console.log(total);
// 600
\`\`\`

## 4. Find

Find returns the first element that matches a condition.

\`\`\`javascript
const users = [
  { id: 1, name: "Sachin" },
  { id: 2, name: "Rahul" }
];

const user = users.find(
  (item) => item.id === 2
);

console.log(user);
\`\`\`

## Conclusion

These methods help you write cleaner, more readable JavaScript code.`,
    category: "JavaScript",
    tags: ["JavaScript", "Programming", "Frontend"],
    author: "Sachin",
    published: true,
    featured: false,
    seoTitle: "JavaScript Array Methods with Examples",
    seoDescription:
      "Learn JavaScript map, filter, reduce and find methods with code examples.",
  },

  {
    title: "Building REST APIs with Node.js and Express",
    slug: "building-rest-apis-nodejs-express",
    excerpt:
      "Learn how to create structured REST API endpoints using Node.js and Express.",
    coverImage:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=85",
    content: `# Building REST APIs with Node.js and Express

REST APIs allow frontend applications to communicate with backend services.

## Create API Routes

\`\`\`javascript
import express from "express";

const router = express.Router();

const users = [
  { id: 1, name: "Sachin" },
  { id: 2, name: "Rahul" }
];

router.get("/users", (req, res) => {
  res.json({
    success: true,
    users
  });
});

router.get("/users/:id", (req, res) => {
  const user = users.find(
    (item) => item.id === Number(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.json(user);
});

export default router;
\`\`\`

## HTTP Methods

- GET – Retrieve data
- POST – Create data
- PATCH – Update data
- DELETE – Remove data

## Conclusion

A well-structured REST API makes your application easier to maintain and scale.`,
    category: "Backend Development",
    tags: ["Node.js", "Express", "REST API", "Backend"],
    author: "Sachin",
    published: true,
    featured: false,
    seoTitle: "Build REST APIs with Node.js and Express",
    seoDescription:
      "A practical guide to creating REST APIs using Node.js and Express.",
  },

  {
    title: "React Hooks Explained for Beginners",
    slug: "react-hooks-explained-for-beginners",
    excerpt:
      "Understand useState and useEffect with simple React examples.",
    coverImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=85",
    content: `# React Hooks Explained

React Hooks let functional components use state and other React features.

## useState Example

\`\`\`jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;
\`\`\`

## useEffect Example

\`\`\`jsx
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/api/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return <div>Users: {users.length}</div>;
}

export default Users;
\`\`\`

## Conclusion

Hooks make React components easier to organize and reuse.`,
    category: "React",
    tags: ["React", "Hooks", "useState", "useEffect"],
    author: "Sachin",
    published: false,
    featured: false,
    seoTitle: "React Hooks Tutorial for Beginners",
    seoDescription:
      "Learn React useState and useEffect with beginner-friendly code examples.",
  },
];

async function seedBlogs() {
  try {
    const mongoUri =
      process.env.MONGODB_URI || process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error(
        "MongoDB connection string is missing from backend/.env"
      );
    }

    await mongoose.connect(mongoUri);

    console.log("MongoDB connected.");

    for (const post of blogs) {
      await Blog.updateOne(
        { slug: post.slug },
        {
          $set: {
            ...post,
            publishedAt: post.published
              ? new Date()
              : null,
          },
        },
        {
          upsert: true,
          runValidators: true,
        }
      );

      console.log(`Seeded: ${post.title}`);
    }

    console.log("Blog posts seeded successfully.");
  } catch (error) {
    console.error("Blog seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

seedBlogs();
