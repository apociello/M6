# WikiFame

A "who is more famous?" game based on real Wikipedia views, built with Next.js and TypeScript.

**Live demo:** https://m6-eta-one.vercel.app/

## Features

- Guess if the next celebrity has more or fewer Wikipedia views than the current one:
  10 right answers win the game, one mistake ends it
- 50 celebrities with their real views from the last 30 days, updated once a day
- The answers are checked on the server, so the game never sends the hidden number
  to the browser before you guess
- List of all the celebrities, from most to least viewed
- A page for each celebrity with their photo, views, a short bio and a link to Wikipedia
- Loading, error and not-found states
- Responsive design that looks like a Wikipedia article

## Built with

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Vitest
- [Wikipedia API](https://www.mediawiki.org/wiki/API:Main_page)

## AI usage

This is a university project for a web development course built around
working with AI.

I worked with Claude Code during the whole project, one feature at a time, and
reviewed each step. It made some mistakes, like a game with 9 rounds instead of 10,
which I found by playing.

## Autopsy

1. The server checks each answer, not the browser. Checking it in the browser would be
   easier and faster, but the hidden number would have to be there, and anyone could
   see it in the dev tools before guessing.

2. I ask Wikipedia for the 50 celebrities in one request and keep the result for a day.
   One request per celebrity would be simpler, but Wikipedia blocks you if you make too
   many. The views can be a day old, but that doesn't matter for this game.
