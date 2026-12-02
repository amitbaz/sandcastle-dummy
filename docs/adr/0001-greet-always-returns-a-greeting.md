# 1. `greet()` always returns a greeting

Status: accepted

## Context

`greet()` is shown on the landing page and reused by other functions (`shout`, `greetAll`). Callers render its result directly and never check for an empty value.

## Decision

`greet()` always returns a non-empty greeting. Without a name it greets "world". It never returns an empty string, `null` or `undefined`.

## Consequences

Callers can render the result without a guard. A caller that wants nothing shown when there is no name decides that itself, before calling `greet()`.
