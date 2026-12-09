# TODO — Extra lessons (`/aulas`)

A page of supplementary material (Cure Dolly style) for understanding the real structure of
Japanese. There is no real content (videos/lessons) and no per-lesson progress.

Design origin: the `Estudo · Curriculum` view in `claude-design-refactor/Treino de Kana.dc.html`.

## Current state
- The placeholder page (`AulasExtrasPage.tsx`, locked chapters at 0%) was **removed** on
  2026-12-09: the AdSense audit flags "coming soon" pages as thin content (audit item H1).
- `/aulas` redirects to `/guias`, the written guides. The sidebar's `auto_stories` item is now
  `Guias`.

## What a real implementation needs
1. **Content model**: add `src/data/lessons.ts` with `Chapter[] { id, num, title, lessons: Lesson[] }`
   and `Lesson { id, num, title, subtitle, videoUrl?, durationMin }`.
2. **Per-lesson progress**: a new `koto:lessons_progress` key
   (`Record<lessonId, { watched: boolean; watchedAt: string }>`) in
   `services/progress/progress.local.ts`, with `markLessonWatched(id)` and `getLessonsProgress()`.
   A chapter counts as completed once every one of its lessons has been watched.
3. **Sequential unlocking**: a chapter opens up when the previous one is completed (today
   everything is `locked`).
4. **Player**: embed the video (YouTube/Vimeo) or the text material, per lesson.

Do not bring back a placeholder: ship the page when it has real lessons in it.
