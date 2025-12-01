# Installation Guide

## Prerequisites

Node.js is required to run the auto blog generator. Follow these steps:

### Step 1: Install Node.js

1. Download Node.js from: **https://nodejs.org/**
2. Choose the **LTS version** (recommended)
3. Run the installer and follow the setup wizard
4. Restart your computer after installation

### Step 2: Verify Installation

Open PowerShell or Command Prompt and run:
```bash
node --version
npm --version
```

If you see version numbers, Node.js is installed correctly.

### Step 3: Install Dependencies

Navigate to your project folder and run:
```bash
cd "C:\Users\DEII\Desktop\New folder (3)"
npm install
```

This will install the Gemini AI package.

### Step 4: Test the Generator

Run the script manually to generate your first blog post:
```bash
npm run generate
```

or

```bash
node generate-post.js
```

You should see a new file created in the `posts/` folder!

### Step 5: Set Up Daily Automation (Optional)

See **README.md** for instructions on setting up Windows Task Scheduler to run the script automatically every day.

---

## Quick Start (After Node.js is Installed)

```bash
npm install
npm run generate
```

That's it! Your blog will automatically generate posts.
