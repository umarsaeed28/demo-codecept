# GitHub Repository Setup

This demo-tests folder is now a separate GitHub repository.

## Repository Details

- **Repository Name**: `codeceptjs-mortgage-demo`
- **GitHub URL**: `https://github.com/umarsaeed28/codeceptjs-mortgage-demo.git`

## Setup Steps

1. **Create the repository on GitHub:**
   - Go to: https://github.com/new
   - Repository name: `codeceptjs-mortgage-demo`
   - Description: "Demo CodeceptJS project with mortgage calculator test using Page Object Model"
   - Make it public or private (your choice)
   - Don't initialize with README, .gitignore, or license

2. **Push to GitHub:**
   ```bash
   cd demo-tests
   git push -u origin main
   ```

## Using in OttomateQA

Once the repository is on GitHub, you can connect it in OttomateQA:

1. Open OttomateQA app
2. Click "Connect GitHub"
3. Enter: `umarsaeed28/codeceptjs-mortgage-demo`
4. Optionally enable "Clone repository locally"
5. Connect and the tests will be auto-detected

The tests will be found in the root directory of this repository.

