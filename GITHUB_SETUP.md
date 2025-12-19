# How to Push to a New GitHub Repository

Your code is committed locally. Follow these steps to push to a new GitHub repository:

## Step 1: Create a New Repository on GitHub

1. Go to **https://github.com** and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `pong-game` (or any name you prefer)
   - **Description**: "A simple Pong game with web and Windows app versions"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

### Option A: If you want to REPLACE the existing remote (recommended for new repo)

```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and the repository name you created.

### Option B: If you want to KEEP the existing remote and add a new one

```bash
git remote add new-origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u new-origin main
```

## Step 3: Push Your Code

Run the push command from Option A or B above. You may be prompted to:
- Enter your GitHub username
- Enter your GitHub password (or use a Personal Access Token)

## Using Personal Access Token (Recommended)

If GitHub asks for a password, you'll need to use a Personal Access Token:

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name like "Pong Game Repo"
4. Select scopes: check `repo` (full control of private repositories)
5. Click "Generate token"
6. Copy the token and use it as your password when pushing

## Quick Command Summary

```bash
# Remove old remote (if you want a fresh start)
git remote remove origin

# Add your new GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

## Verify It Worked

After pushing, refresh your GitHub repository page. You should see all your files including:
- `index.html`, `game.js`, `style.css` (web version)
- `pong-windows-app/` folder (Windows app version)
- `README.md` files
- `.gitignore`

Your code is now on GitHub! 🎉



