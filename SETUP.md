# Altaland Developers Inc. Website: Visual Setup & Deployment Guide 🚀

Welcome! This guide provides a clear, step-by-step visual walkthrough to get the Altaland Developers Inc. website running on your computer and deployed live on the internet for free.

---

## 💻 Part 1: Local Development Setup

Follow these steps to set up the project on your own machine for development and testing.

### Prerequisites

You'll need these tools installed on your computer:
- [Node.js](https://nodejs.org/) (v18.x or later)
- [npm](https://www.npmjs.com/) (which comes with Node.js)
- [Git](https://git-scm.com/)

### Step 1: Install Project Dependencies

Open your terminal (like Command Prompt, PowerShell, or Terminal on Mac), navigate to the project's root folder, and run this command. This downloads all the necessary code packages for the website to work.

```bash
# Navigate to your project folder
cd path/to/your/project

# Install all required packages
npm install
```

### Step 2: Run the Development Server

Once the installation is complete, start the local server.

```bash
# Run the development server
npm run dev
```

This will launch the website on a local server, usually at `http://localhost:5173`. Open this address in your web browser. The site will automatically refresh whenever you save changes to the code.

---

## 🌐 Part 2: Publish Your Website for Free

This section will guide you through deploying your website to the internet at no cost using **GitHub** (to store your code) and **Vercel** (to host the live website).

### Step 1: Upload Your Project to GitHub

GitHub is where your code will live online. Vercel will connect to it to publish your site.

1.  **Create a GitHub Account:** If you don't have one, sign up for free at [github.com](https://github.com).
2.  **Create a New Repository:** On your GitHub dashboard, create a new, empty repository. Give it a name like `altaland-website`.
3.  **Push Your Code:** In your project's terminal, run the commands below. **Remember to replace the URL** with your new repository's URL.

    ```bash
    # Initialize Git in your project folder
    git init -b main
    
    # Add all files to be tracked
    git add .
    
    # Create your first "commit" (a snapshot of your code)
    git commit -m "Initial commit"
    
    # Link your local project to the GitHub repository
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
    
    # Push your code from your computer to GitHub
    git push -u origin main
    ```

#### **Visual Guide: Git & GitHub**
This video provides an excellent crash course on the commands above and the concepts behind them.

<a href="https://www.youtube.com/watch?v=RGOj5yH7evk" target="_blank" rel="noopener noreferrer">
  <img src="https://img.youtube.com/vi/RGOj5yH7evk/hqdefault.jpg" alt="Git and GitHub for Beginners - Crash Course" width="480" />
</a>

### Step 2: Deploy with Vercel

Vercel takes your code from GitHub and puts it online. It's a seamless, automated process.

1.  **Sign Up for Vercel:** Go to [vercel.com](https://vercel.com) and **sign up with your GitHub account**. This is the easiest way to connect them.
2.  **Import Your Project:**
    *   On your Vercel dashboard, click "**Add New...**" and select "**Project**".
    *   Find your GitHub repository (`altaland-website`) and click "**Import**".
3.  **Deploy:**
    *   Vercel automatically detects that this is a Vite project and sets up all the build settings for you. You don't need to change anything.
    *   Simply click the "**Deploy**" button.

That's it! Vercel will build your site and give you a public URL. Your website is now live!

#### **Visual Guide: Deploying to Vercel**
This video shows the Vercel import and deploy process, which takes just a few clicks.

<a href="https://www.youtube.com/watch?v=5-6_Ta_bY_A" target="_blank" rel="noopener noreferrer">
  <img src="https://img.youtube.com/vi/5-6_Ta_bY_A/hqdefault.jpg" alt="How to Deploy a Vite Application to Vercel" width="480" />
</a>

**Continuous Deployment:** From now on, every time you `git push` new changes to your `main` branch on GitHub, Vercel will automatically see them and redeploy your website with the updates.

---

### 📄 How to Generate a PDF of This Guide

You can easily convert this document (`SETUP.md`) into a PDF for offline viewing.
- **Online:** Use a free online "Markdown to PDF converter".
- **Editor:** If you use a code editor like VS Code, you can install an extension like "Markdown PDF" to export it directly.
