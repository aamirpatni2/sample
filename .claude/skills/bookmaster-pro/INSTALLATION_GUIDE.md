# BOOKMASTER PRO — Platform Installation Guide

This package contains one portable `SKILL.md` workflow plus platform-specific ways to use it. Feature availability varies by plan, workspace and product surface; the same file does not mean every app has an identical installer.

## Claude
### Claude.ai
1. Open Claude and go to Customize / Skills (the exact menu can vary).
2. Choose upload skill and upload `BOOKMASTER_PRO_skill.zip`.
3. Enable the skill if prompted.
4. Start a new chat, attach a book file and ask: "Run BOOKMASTER PRO Complete Deluxe Audit. Start with Gate 0 and report exact coverage."

Custom Skills on Claude.ai require a supported plan and the relevant feature availability. See Anthropic's current documentation:
https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview

### Claude Code
Unzip the package and place the `BOOKMASTER_PRO` folder in your project at:
`.claude/skills/bookmaster-pro/`
The `SKILL.md` must be inside that folder. Alternatively use the personal skills directory supported by your Claude Code setup. Restart/reload the session if needed.

## ChatGPT
### If Skills are enabled on your account/workspace
1. Open the Skills area in ChatGPT.
2. Choose Add / Upload from computer.
3. Upload `BOOKMASTER_PRO_skill.zip`.
4. Complete any review or installation prompt.
5. Invoke it with `@bookmaster-pro` if explicit invocation is supported, or ask ChatGPT to use BOOKMASTER PRO.

Skills availability is plan/workspace dependent. Current official overview:
https://help.openai.com/en/articles/20001066-skills-in-chatgpt

### If Skills are not available
Create a Custom GPT (where available), name it "BOOKMASTER PRO", paste the full contents of `SKILL.md` into its Instructions, and add the reference files as Knowledge if needed. Or create a Project and add the skill text as project instructions/reference. Do not assume ordinary chat file upload permanently installs a skill.

## Gemini
1. Open Gemini at https://gemini.google.com/
2. Open Gems and choose New Gem.
3. Name it "BOOKMASTER PRO — Editorial & Pre-Press Auditor".
4. Paste the contents of `GEMINI_GEM_INSTRUCTIONS.txt` into the Instructions field.
5. Save the Gem.
6. For each audit, upload the manuscript and ask it to begin with Gate 0.
7. If the instruction field has a limit, use the short instructions and attach `SKILL.md` as a knowledge file if supported.

Google's current Gems help:
https://support.google.com/gemini/answer/15146780

## Important font and file note
A skill cannot install fonts into a document or guarantee that a platform can inspect every layout feature. Jameel Noori Nastaleeq must be available and correctly embedded/applied in the actual source/layout environment. Arabic shaping and harakat must be checked in the rendered output. For a reliable press sign-off, provide the printer's PDF specification and have the final exported PDF preflighted in professional publishing software (for example, Adobe Acrobat Pro or the printer's prescribed workflow).

## Recommended first command
"Use BOOKMASTER PRO in Complete Deluxe Audit mode. Inventory all files, create a chapter/page map, establish a style sheet, then audit the supplied book gate by gate. Do not claim full coverage until every page is checked. Produce an issue register with exact locations and evidence. Do not modify the original file."
