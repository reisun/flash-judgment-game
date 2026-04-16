# CLAUDE.md
Claude Code Repository Rules

## Project Documentation

- [docs/GAME_SPEC.md](docs/GAME_SPEC.md) - Game specification

---

This repository follows the **global Claude environment and workflow policy**:

`~/claude-policy/ENVIRONMENT.md`
`~/claude-policy/WORKFLOW.md`

If there is any conflict, **the rules in this file take precedence for this repository**.

---

## 1. Repository Scope

- Claude Code may operate **only within this repository**
- External repositories, submodules, or shared volumes require **human confirmation**

---

## 2. Docker Compose Rules (Repository-specific)

### 2.1 Allowed (no volume deletion)
- `docker compose up -d`
- `docker compose stop`
- `docker compose start`
- `docker compose restart`
- `docker compose ps`
- `docker compose logs`
- `docker compose build`
- `docker compose up -d --build`

### 2.2 Human confirmation required
- `docker compose down -v`
- Any volume / image removal

---

## 3. Ports and Network

- Dev server runs on port 5174 (host) -> 5173 (container)
- Ports must be bound to `127.0.0.1` unless explicitly approved

---

## 4. Environment Variables

- `.env` files must NOT be committed
- Secrets must not appear in logs or output

---

## 5. Git Rules (Repository-specific)

- Work on feature branches only
- Commit changes in small, reviewable units
- No force push without human approval

---

## 6. Tech Stack

- Vite + React + TypeScript
- CSS Modules
- GitHub Pages deployment via GitHub Actions

---

End of repository-specific rules.
