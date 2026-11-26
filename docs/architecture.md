# Accepted implementation stack

Status: accepted by the user on 2026-11-26. This document and the updated handbook supersede conflicting stack recommendations in the archived draft.

The user's decision is: **"Mobile dùng jetpack compose android. Backend dùng java spring boot."**

| Folder | Technology | Responsibility |
| --- | --- | --- |
| `grownkin-web/` | Next.js, React, TypeScript; Three.js for the planned pet scene | Responsive web client and 3D pet display |
| `grownkin-backend/` | Java, Spring Boot | Modular-monolith API, authorization and future domain rules |
| `android-grownkin/` | Kotlin, Jetpack Compose | Native Android application |
| `docs/` | Markdown | Current decisions and product handbook; original documents under `reference/` |
| `.firstmate-desktop/` | Local runtime only | Firstmate records and Treehouse task pool, excluded from Git |

PostgreSQL remains the planned source of truth. The Spring persistence approach, authentication provider, job transport and hosting are not selected by this scaffold. Add them only when a feature consumes them. Android widgets will use Jetpack Glance in a later task. iOS has no implementation commitment in this repository.

The Java API owns authoritative task, permission and XP rules. Web and Android communicate over versioned HTTP; OpenAPI is the future language-neutral contract source for Java, TypeScript and Kotlin clients. Domain implementation is not shared TypeScript code. No generated client package is necessary before a real product API exists.

The draft's NestJS, React Native/Expo, Prisma/Drizzle and BullMQ choices are superseded. This is an explicit stack decision, not a change to private-by-default behavior, deterministic/idempotent XP or the solo-first product roadmap. AI stays optional and social stays deferred.

## Accepted web pet direction

The user added **Three.js for a 3D pet** on 2026-11-26. The web implementation will load optimized GLB/glTF assets and play their authored animation clips with Three.js. Original or appropriately licensed models, textures and animations must be produced separately; Three.js is the runtime renderer, not an artwork authoring tool. Start with one species and idle, celebrate and rest clips.

Keep the scene client-only in Next.js and load it lazily. Provide a static image/text fallback while loading, after asset/GPU failure and when 3D is unavailable. Respect reduced motion, pause animation/render loops when hidden, and release owned GPU resources/listeners on unmount. The backend remains authoritative for XP, stages and unlocks; visual animation follows confirmed state.

Native Android remains Kotlin/Jetpack Compose. Its pet 3D renderer is undecided; this choice does not imply a WebView or a Three.js runtime on Android. Glance widgets consume a static privacy-safe projection. This decision adds no implementation, asset or dependency to the starter.

## Starter versions and boundaries

- Web: Next.js 16.4.6; exact npm dependencies in the root lockfile.
- Backend: Spring Boot 4.2.0, Java 21 bytecode target, Maven wrapper. A JDK 21 or newer supported by Spring Boot can compile it; the initialization machine uses JDK 25.
- Android: AGP 9.2.0, Gradle 9.4.1, built-in Kotlin and Compose compiler plugin 2.2.10, Compose BOM 2025.08.01, Activity Compose 1.11.0. API 36 compile/target and API 26 minimum are starter choices. Gradle 9.4.1 supports the existing JDK 25; Android output targets Java 17.

The backend currently exposes only `GET /v1/health`. The web and Android app contain welcome shells. No auth, database, tasks, XP, 3D pet scene/model, widget, sync, AI or social behavior is implemented.

The source documents under `docs/reference/` are preserved verbatim and retain their historical recommendations. The handbook is a maintained copy with this stack decision applied. Illustrative TypeScript algorithms or JSON examples in product chapters describe behavior; they do not prescribe sharing backend implementation code.

## Version sources

- [Three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html), [AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html) and [renderer API](https://threejs.org/docs/pages/WebGLRenderer.html)

- [Spring Boot requirements](https://docs.spring.io/spring-boot/system-requirements.html) and [Spring Initializr](https://start.spring.io/)
- [AGP 9.2 compatibility](https://developer.android.com/build/releases/agp-9-2-0-release-notes)
- [Built-in Kotlin](https://developer.android.com/build/migrate-to-built-in-kotlin) and [Compose compiler setup](https://developer.android.com/jetpack/compose/compiler)
- [Compose BOM mapping](https://developer.android.com/develop/ui/compose/bom/bom-mapping) and official Google Maven artifacts
- [Gradle Java compatibility](https://docs.gradle.org/current/userguide/compatibility.html)
