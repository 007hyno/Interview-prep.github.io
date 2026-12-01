# Quick Interview Revision App

A lightweight, static flashcard web application designed for GitHub Pages.

## Features
- **Zero Repetition:** Uses Fisher-Yates shuffling + `localStorage` tracking so questions never repeat until the entire category pool is completed.
- **Resume-Tailored Hints:** Collapsible keyword hints mapped directly to your projects and experience.
- **Keyboard Shortcuts:** Press `Space` or `Right Arrow` for the next question, and `H` to toggle hints.

## How to Deploy on GitHub Pages
1. Create a new repository on GitHub (e.g., `interview-prep`).
2. Upload `index.html`, `style.css`, `data.js`, and `app.js` to the root of the repository.
3. Go to **Settings > Pages**.
4. Under **Build and deployment > Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your app will be live at `https://007hyno.github.io/interview-prep/`.

## Adding More Questions
Open `data.js` and add new objects to any category array (or add a new category key):
```js
{
  id: "java-7",
  question: "Your question here?",
  hints: [
    "Keyword 1",
    "Resume project anchor"
  ]
}
```
