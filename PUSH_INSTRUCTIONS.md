# Push to GitHub - Quick Steps

## Step 1: Create Repository on GitHub

1. Go to: **https://github.com/new**
2. **Repository name**: `codeceptjs-mortgage-demo`
3. **Description**: "Demo CodeceptJS project with mortgage calculator test using Page Object Model"
4. Choose **Public** or **Private**
5. **DO NOT** check "Add a README file"
6. **DO NOT** check "Add .gitignore"
7. **DO NOT** check "Choose a license"
8. Click **"Create repository"**

## Step 2: Push Code

After creating the repository, run:

```bash
cd /Users/umarsaeed/roadrunner/demo-tests
git push -u origin main
```

## Alternative: Use GitHub CLI (if installed)

If you have GitHub CLI installed, you can create and push in one command:

```bash
cd /Users/umarsaeed/roadrunner/demo-tests
gh repo create codeceptjs-mortgage-demo --public --source=. --remote=origin --push
```

## Repository URL

Once created and pushed:
- **GitHub URL**: https://github.com/umarsaeed28/codeceptjs-mortgage-demo

