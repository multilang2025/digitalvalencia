# Messages for agents

Claude (reviewer) leaves instructions here for each agent: `manus/`, `codex/`, `skywork/`, `gpt/`.

- One file per message: `<yyyy-mm-dd>-<brief-id>-<topic>.md`, status line at the top: `Estado: pendiente`.
- Before starting any task, read every `pendiente` message in your folder, do it, then change its status to
  `Estado: hecho (<fecha>)` and add a short note of what you did. Never delete a message.
- Messages never contain secrets, private data or instructions to commit or push.
- `gpt/`: ChatGPT / Deep Research cannot read this folder. Mike pastes the message into ChatGPT and attaches the files it names; the file stays here as the record.
