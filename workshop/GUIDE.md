# Workshop Guide: VS Code x GitHub Copilot
[← README](../README.md)


## ⚡ Quick Checklist

- [ ] GitHub Copilot (Pro/Business/Enterprise)
- [ ] Git & Node 22+
- [ ] Chat panel open

---

## 🚀 Quick Setup

```
# 1. Clone the repo from: https://gitlab.netlight.com/rhel/mms-workshop
# 2. Follow setup commands in README. (Or even better; Ask Copilot to do that for you)
```

## General Copilot features
1. Copilot has 3 default modes: 
    - Agent: The most intelligent mode - can automatically fetch context from your code and suggest edits across multiple files
    - Ask: It's just a chat, for when you need to ideate but not actually change files
    - Plan: Use LLM to reason and think about your reauest, and generate a plan of steps how `Agent` should proceed.


2. You can manually select files to include in chat context (Open file and click on the pin button).

3. Chat interface has a tools button, which allows you to select what tools are available for that chat session. You can search and install other tools using VS Code extensions tab.

4. You can use `/` commands to interact with Copilot. For example, `/create-prompt` will create a reusable prompt for you or your team to use in the future.

5. You can use `/create-instructions` to create a reusable set of instructions for Copilot to follow. This is useful for when you want to set a specific tone or style for Copilot to use when generating code.


## 📋 ToDo Tasks

1. Migrate the NestJS backend from JavaScript to TypeScript.
2. Implement a complete Cart feature (frontend + backend).
3. Write automated tests for the backend.
4. Add Swagger API documentation to the backend.
5. Create a CI pipeline that runs linting and tests.


---

## 💡 Tips

1. Iterate on plans 2+ times before implementing 
2. Use checkpoints to revert mistakes
3. Commit working code often
4. Use /create-prompt, /create-instructions, and other available Copilot commands

---

## 🔗 Resources

- [Copilot Docs](https://code.visualstudio.com/docs/copilot/overview)
- [Awesome Copilot](https://github.com/github/awesome-copilot)