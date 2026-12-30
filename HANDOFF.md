# Handoff: Team Tasks

A practice project. It exists so a person can go through one full round of teamwork on GitHub.

- **Live at:** https://sdmurff.github.io/pr-practice/
- **Real users or real data yet?** No. The people and tasks are synthetic.
- **Who releases:** the team, after a teammate approves.
- **How a release goes live:** the released version is copied to the `live` branch, which is what the address above shows. Merging to `main` does not change it.
- **Confidentiality:** none. Never put anything real here: the project is public.

## See it in ten minutes
Run `npm run dev` and open http://localhost:4600. It is one list.

## How it is put together
`tasks.js` holds the tasks and the rules, `app.js` draws them, `migrations/` holds the table's history, and `tasks.test.js` checks the rules.

## Who to ask
The mentor, @sdmurff.
