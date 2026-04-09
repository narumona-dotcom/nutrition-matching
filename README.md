# Matching Pairs - Sweet Nutrition

A minimal and "sweet" nutrition learning game built with React, Vite, and Tailwind CSS.

## 🚀 Deployment to Netlify

This project is ready to be deployed to Netlify via GitHub.

### 1. Push to GitHub
If you haven't already, create a new repository on GitHub and push your code:

```bash
git init
git add .
git commit -m "Initial commit: Sweet Nutrition Game"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 2. Connect to Netlify
1. Log in to [Netlify](https://app.netlify.com/).
2. Click **"Add new site"** > **"Import an existing project"**.
3. Select **GitHub** and authorize Netlify.
4. Select this repository.
5. Netlify will automatically detect the settings from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **"Deploy site"**.

### 3. Environment Variables (Optional)
If your app uses the Gemini AI features, you need to add your API key to Netlify:
1. Go to **Site settings** > **Environment variables**.
2. Click **"Add a variable"**.
3. Key: `GEMINI_API_KEY`
4. Value: `YOUR_GEMINI_API_KEY`

## 🛠 Features
- **Pastel Frosted Glass UI**: Soft, modern aesthetic.
- **Responsive Design**: Works on mobile and desktop.
- **Educational Content**: Nutrition vocabulary based on official guidelines.
- **Animations**: Smooth transitions using Framer Motion.

## 📦 Tech Stack
- React 19
- Vite
- Tailwind CSS 4
- Lucide React (Icons)
- Framer Motion (Animations)
