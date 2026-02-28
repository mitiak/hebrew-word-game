# כותבים מילים! — Hebrew Word Learning Game

A word-learning game for 5-year-olds. Kids type Hebrew words, an AI validates them and generates a colorful image for each word. Points are awarded for every new valid word.

---

## Prerequisites

- **Node.js** (v18 or later) — install from [nodejs.org](https://nodejs.org) or via Homebrew:
  ```bash
  brew install node
  ```
- **A HuggingFace account and API token** — free at [huggingface.co](https://huggingface.co)

---

## Setup

### 1. Install dependencies

```bash
cd path/to/imaging
npm install
```

### 2. Get a HuggingFace token

1. Sign in at [huggingface.co](https://huggingface.co)
2. Go to **Settings → Access Tokens** → **New token**
3. Choose type **"Fine-grained"**, enable **"Make calls to Inference Providers"**
4. Copy the token (starts with `hf_...`)

### 3. Create the environment file

```bash
cp .env.example .env
```

Open `.env` and replace the placeholder with your token:

```
VITE_HF_TOKEN=hf_your_actual_token_here
```

### 4. Run the game

```bash
npm run dev
```

Open your browser at **http://localhost:5173**

---

## How to play

1. Type a Hebrew word in the big text box
2. Press Enter or click the check button
3. If the word is real and suitable for kids — a colorful AI-generated image appears with fireworks!
4. If the word is invalid — a silly animation plays
5. Each new valid word earns 10 points
6. All learned words are saved and reload automatically on next visit

---

## Build for production

```bash
npm run build
```

The output goes to the `dist/` folder and can be hosted anywhere.

---

## Deploy to Vercel (free hosting)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. In **Settings → Environment Variables**, add:
   - `VITE_HF_TOKEN` = your HuggingFace token
4. Click **Deploy** — the game will be live at a `*.vercel.app` URL

> **Note:** The HuggingFace token is embedded in the client-side bundle. This is fine for personal or family use. Do not share the deployed URL publicly if you want to keep your token private.
