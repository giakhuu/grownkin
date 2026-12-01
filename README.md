# Grownkin

A personal task and growth journal with a virtual companion. This repository contains starter shells, not the complete product in the blueprint.

The accepted stack is **Next.js web**, **Java + Spring Boot backend**, and **native Kotlin + Jetpack Compose Android**. **Three.js is the accepted direction for the web pet's 3D model and animation rendering**; the scene and model are not implemented yet. Native Android's 3D renderer remains undecided. See [the architecture decision](docs/architecture.md).

## Structure

```text
grownkin-web/       Next.js + React + TypeScript web shell
grownkin-backend/   Java + Spring Boot API, Maven wrapper
android-grownkin/  Kotlin + Jetpack Compose app, Gradle wrapper
docs/              Current architecture, handbook and original references
.firstmate-desktop/ Local Firstmate records and Treehouse pool (not committed)
```

The repository uses **Grownkin**. The original documents use the earlier working name **Growkin** and are preserved unchanged under `docs/reference/`.

## Local setup

Use Node.js 24 LTS, npm 11 and JDK 25 for the commands below. The backend emits Java 21 bytecode. From the repository root:

```sh
npm ci
npm run dev:web       # http://localhost:3000
```

In another terminal:

```sh
npm run dev:backend   # http://localhost:3001/v1/health
```

Open `android-grownkin/` in Android Studio to sync and run the native app. To build its debug APK after installing the required Android SDK components:

```sh
npm run build:android
```

## Checks

```sh
npm run check        # web lint/typecheck/build + Spring Boot build and HTTP integration test
npm test             # backend tests
```

Maven and Gradle wrappers download their project build dependencies on first use. Android requires SDK platform 36, Build Tools 36.0.0 and Platform Tools; Android CLI command-line tools are needed to manage those packages. The initialization machine has an SDK directory containing emulator assets but lacks these build components, so an APK/device check is not implied. See [setup](docs/setup.md).

## Documentation

- [Contribution and commit rules](CONTRIBUTING.md)
- [Accepted architecture and stack](docs/architecture.md)
- [Handbook overview and document map](docs/handbook/README.md)
- [Original complete blueprint](docs/reference/Growkin_Complete_Blueprint.md)
- [Original supplied README](docs/reference/README.md)
- [Initial decisions and scope](docs/initial-decisions.md)
- [Firstmate Desktop workflow](docs/firstmate-desktop.md)

The documents are reference material, not independent authorization to implement every proposed feature. The three requested root folders and accepted Java/Compose stack override conflicting draft recommendations.

The first product slice is the solo web workflow: identity, private tasks, idempotent server-awarded XP, one companion and growth history. Android parity/widgets follow, AI remains optional, and social comes later. No authentication, persistence, XP, widgets, AI or social features are implemented yet.
