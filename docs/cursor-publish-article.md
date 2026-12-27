# Cursor prompt: publish an article

Copy the block, fill in the first four lines and attach the brief.

```text
Create a knowledge article for mainsches.com.
Topic and brief: <text or file>
Article id: <english-kebab-case>
Category and type: <see docs/knowledge-publishing.md>
Final status: draft

Read docs/knowledge-publishing.md and copy docs/knowledge-article-template/
to content/knowledge/<id>/. Change files in that folder only.

- Write de.md (Swiss spelling, "ss", formal "Sie") and en.md with the same
  content and the same numbers. Each language should read naturally.
- Use only facts from the brief or from sources you have opened. Record each
  source with its access date. If something is not verified, leave it out and
  list it for me. Never invent numbers, studies, quotes or people.
- Separate measurements, observations, interpretations and hypotheses with
  the matching callouts. Name the limitations.
- No personal names as author, no confidential or internal details, no n8n in
  connection with Mainsches Hub.
- Run npm run lint, npm run typecheck, npm test and npm run build. A draft is
  only checked completely once its status is "published": switch it for the
  check, then restore the final status above—even if a command failed or you
  stop midway. Never commit article.yaml with status "published" unless the
  brief says so; run git diff before any commit.
- Do not commit, push or deploy. Local "published" is for preview only, not for
  production deployment.

Report: files, both URLs, checked sources, open points, test results.
```
