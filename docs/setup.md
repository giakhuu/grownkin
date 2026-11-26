# Local development

The accepted stack is [Java/Spring Boot, Kotlin/Compose and Next.js](architecture.md). Use Node.js 24 LTS (`.nvmrc`), npm 11 and JDK 25 for a single local JDK that supports both wrappers. Spring Boot targets Java 21 bytecode; Android targets Java 17 bytecode. No globally installed Maven or Gradle is needed.

The root npm workspace contains only `grownkin-web`. Install with `npm ci` from the root. Java and Android dependencies are managed by their own Maven/Gradle projects.

| Component | Development | Build/check |
| --- | --- | --- |
| Web | `npm run dev:web` | `npm run lint`, `npm run typecheck`, `npm run build --workspace=grownkin-web` |
| Backend | `cd grownkin-backend && ./mvnw spring-boot:run` | `cd grownkin-backend && ./mvnw -B verify` |
| Android | Open `android-grownkin/` in Android Studio and run `app` | `cd android-grownkin && ./gradlew --no-daemon :app:assembleDebug` |

The root shortcuts `npm run dev:backend`, `npm run build:backend` and `npm run build:android` run the corresponding wrapper commands on POSIX shells. On Windows, use `mvnw.cmd` or `gradlew.bat` directly from the component directory.

`npm run check` runs web lint, web TypeScript generation/checking, web production build and Maven verification including the real HTTP integration test. Android assembly is a separate command because it requires an installed Android SDK. CI validates web and backend; it does not claim Android assembly.

## Environment

- The backend defaults to `127.0.0.1:3001`. Set `PORT` in your shell, for example `PORT=3002 npm run dev:backend`. Spring Boot does not automatically load `.env`; `grownkin-backend/.env.example` documents the shell variable.
- `grownkin-web/.env.example` reserves `NEXT_PUBLIC_API_URL` for future integration. Next.js loads `.env.local` in that folder. The current page makes no API requests. Public-prefixed variables are embedded in browser code and must never contain secrets.
- The native app makes no API requests and has no API URL or credentials to configure yet. A future emulator API client can use `10.0.2.2` to reach the host loopback. Physical-device access and deployment need explicit network binding and authorization setup in a later task.
- Never commit credentials, actual environment files or machine-specific `local.properties`.

## Backend

```sh
curl http://localhost:3001/v1/health
```

Expected JSON: `{"status":"ok","service":"grownkin-backend"}`. This is liveness, not database readiness. Product routes do not exist yet.

`./mvnw -B verify` compiles, starts an embedded HTTP server on a random loopback port for the health integration test, shuts it down and packages an executable JAR. Run the packaged app with `java -jar target/grownkin-backend-0.1.0-SNAPSHOT.jar` from `grownkin-backend/`.

## Android

The checked-in native project uses AGP 9.2.0, Gradle 9.4.1, AGP's built-in Kotlin 2.2.10 and the matching Compose compiler plugin. The Compose BOM is 2025.08.01. No `org.jetbrains.kotlin.android` plugin is applied, because AGP 9 already owns Kotlin compilation. The project compiles/targets API 36 and has minimum API 26.

Required local SDK packages are `platforms;android-36`, `build-tools;36.0.0` and `platform-tools`. Use Android Studio's SDK Manager after installing Android Studio, or the Android command-line tools. Point Android Studio at your SDK, set `ANDROID_HOME`, or create the ignored `android-grownkin/local.properties` containing `sdk.dir=/absolute/path/to/Android/Sdk`.

On the initialization machine, `/home/gia/Android/Sdk` exists with `emulator/`, `licenses/` and `system-images/`; required `platforms/`, `build-tools/`, `platform-tools/` and `cmdline-tools/` are absent. No SDK components were installed by this task. Automatic SDK downloading is disabled in project Gradle properties, so checking the starter cannot silently change the SDK.

After setup, run `./gradlew --no-daemon :app:assembleDebug :app:lintDebug`. The APK is under `app/build/outputs/apk/debug/`. Launching it on a device/emulator and checking Compose layout, accessibility and Android behavior is still required before claiming native readiness. No widgets, offline sync, notifications or secure-storage code exists yet.

No PostgreSQL, Redis, cloud account or AI key is required for these starter shells. Add infrastructure when a feature actually consumes it.
