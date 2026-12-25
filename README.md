# Sign to Text

A browser-based sign-language learning and translation prototype. It captures webcam frames locally, detects hand landmarks with MediaPipe, extracts hand features, and recognizes signs using either user-recorded samples or optional TensorFlow.js models. Recognized signs can be assembled into editable text, spoken aloud, practiced, stored in browser history, and exported.

> **Important:** This is an educational prototype, not a certified sign-language interpreter or accessibility/safety device. Recognition quality depends on the signer, camera, lighting, training data, and sign variation. Verify translations with a proficient signer. Emergency phrases only display and speak locally; they do not contact emergency services.

## Features

- Webcam-based hand landmark detection and skeleton overlay.
- Static alphabet and number recognition using examples recorded by the user.
- Optional static and dynamic TensorFlow.js classifiers loaded on demand when model files are available.
- Text editing helpers, undo, speech synthesis, and suggested alternatives from sample-based recognition.
- Local translation history, dictionary, text-to-sign reference, learning practice, emergency phrase display, and accessibility preferences.
- Local analytics and CSV/TXT exports.
- Optional PWA service worker for caching app resources after the user enables offline saving.
- Optional FastAPI service for sign lists, model labels, feedback submission, and API-key-protected aggregate analytics.

## Requirements

- Node.js and npm compatible with the Vite 8 and Vitest 5 dependency engines declared by the lockfile. Use Node.js 22.12 or newer for these tools.
- A modern browser with webcam access and WebAssembly support.
- Webcam permission and internet connectivity on first hand-detector startup because the MediaPipe WASM and hand-landmarker model are fetched from external URLs.
- Optional Python environment for backend development or model training. See the corresponding sections below.
- Optional Docker Desktop or Docker Engine for the container build.

## Quick start

From the repository root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. Grant camera permission when prompted, then select **Start camera**. Webcam access on non-localhost deployments generally requires HTTPS.

To stop the development server, press `Ctrl+C` in the terminal where it is running.

## Using the app

1. Open the app and allow camera access.
2. Select **Start camera** and wait for the hand detector to initialize.
3. Choose **Alphabet** or **Numbers**.
4. Select the sign to teach, hold it in view, and record 30 samples. Repeat with varied hand positions and lighting.
5. Record several examples for each sign you want to recognize. The built-in sample classifier compares live features to examples recorded in this browser; it is not a pretrained general-purpose model.
6. Review recognized text, correct it manually, use undo or delete controls, and optionally speak or save a translation to local history.
7. Use the dictionary, practice, text-to-sign reference, and settings panels as learning aids.

Some alphabet and number handshapes are visually similar. The app separates letters and numbers into different modes; it does not guarantee correct disambiguation.

### Local data

Recorded sample features, translation history, and feedback are stored in the browser using IndexedDB where applicable. Dataset recordings in the model panel remain in memory until exported or cleared. Clearing browser storage removes local records. Export files can contain signer IDs and hand-position feature data; handle them as sensitive personal data and get informed consent before collecting another person's data.

## Recognition and training

### Optional trained models

The app can load model files from these paths when the user enables **Use trained models**:

```text
public/models/static/model.json
public/models/static/labels.json
public/models/dynamic/model.json
public/models/dynamic/labels.json
```

Model files are not included by default. If either model or its labels are absent or incompatible, the app cannot use the trained-model mode; the sample-recording classifier remains a separate path.

### Collect a dataset

1. Open **Dataset and trained models**.
2. Enter a signer ID and confirm consent before recording.
3. Choose still or moving signs and the corresponding label.
4. Record examples, including `NONE` examples for non-sign input where the interface provides that label.
5. Export the dataset JSON before closing the page; collection data is held in memory until export. Clear recordings between signers when needed.
6. Collect data from multiple signers. The training script requires at least three distinct signer IDs and separates train, validation, and test signers.

### Train TensorFlow.js models

Create and activate an isolated Python virtual environment, then install training dependencies:

```sh
cd training
python -m venv .venv
```

Windows PowerShell activation:

```powershell
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

macOS/Linux activation:

```sh
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Pass exported dataset files to the script. Replace the example paths with the actual JSON files:

```sh
python train.py static path/to/dataset-one.json path/to/dataset-two.json path/to/dataset-three.json
python train.py dynamic path/to/dataset-one.json path/to/dataset-two.json path/to/dataset-three.json
```

To train the dynamic model with GRU layers instead of the default LSTM layers:

```sh
python train.py dynamic path/to/dataset-one.json path/to/dataset-two.json path/to/dataset-three.json --gru
```

The script writes TensorFlow.js model and label files under `public/models/<kind>/`. Review its printed held-out signer metrics; they are not evidence of general accuracy outside that dataset. Rebuild the frontend after creating models so the model files are copied into the production output.

The expected model inputs are 156 features for static signs and sequences of 30 frames by 162 features for dynamic signs. Dynamic features include wrist movement. Training is supervised and must use examples whose labels and consent are appropriate for the intended use.

## Optional feedback API

The FastAPI backend receives corrected sign labels only. The provided UI can submit feedback when `VITE_API_URL` is set. The API does not receive webcam video or landmarks.

### Install and run locally

From the repository root:

```sh
python -m venv .venv
```

Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend/requirements.txt
$env:API_KEY = "replace-with-a-private-key"
$env:ORIGINS = "http://localhost:5173"
$env:DB_PATH = "feedback.db"
python -m uvicorn app.main:app --app-dir backend --reload --host 127.0.0.1 --port 8000
```

macOS/Linux:

```sh
. .venv/bin/activate
python -m pip install -r backend/requirements.txt
export API_KEY='replace-with-a-private-key'
export ORIGINS='http://localhost:5173'
export DB_PATH='feedback.db'
python -m uvicorn app.main:app --app-dir backend --reload --host 127.0.0.1 --port 8000
```

For the frontend, set `VITE_API_URL=http://localhost:8000` in a local `.env` file at the project root before starting Vite. Vite exposes variables prefixed with `VITE_` to browser code; never put secrets in those variables. The feedback endpoint itself does not require the analytics API key. The `/api/v1/analytics` endpoint requires the `X-API-Key` header matching the server's `API_KEY` environment value.

### API endpoints

| Method | Path | Purpose | Authentication |
|---|---|---|---|
| `GET` | `/api/v1/health` | Health status | None |
| `GET` | `/api/v1/gestures` | Supported sign labels | None |
| `GET` | `/api/v1/models` | Labels found for available local models | None |
| `POST` | `/api/v1/feedback` | Save a list of predicted/corrected sign labels | None in current implementation |
| `GET` | `/api/v1/analytics` | Aggregate correction counts | `X-API-Key` required |

Feedback requests contain a JSON array, for example:

```json
[
  {"predicted": "A", "corrected": "S"}
]
```

The endpoint limits a request to 100 entries and rejects labels outside its configured sign list. Repeated submissions are stored repeatedly; the service does not deduplicate them.

### Backend tests

From the repository root:

```sh
python -m pip install -r backend/requirements.txt
python -m pytest -q backend
```

## Configuration

| Setting | Location | Description |
|---|---|---|
| `VITE_API_URL` | Frontend `.env` | Optional base URL for the feedback API, for example `http://localhost:8000` |
| `API_KEY` | Backend process environment | Protects the aggregate analytics endpoint |
| `ORIGINS` | Backend process environment | Comma-separated allowed browser origins; defaults to local Vite origin |
| `DB_PATH` | Backend process environment | SQLite database path; defaults to `feedback.db` in the process working directory |

Use `.env.example` as a reference for local frontend configuration. Do not commit real keys, credentials, or private datasets. Vite client variables are bundled into the browser and are not suitable for secrets.

## Build, test, and deploy

### Frontend checks

```sh
npm ci
npm test
npm run build
```

The build runs TypeScript checking and produces static assets in `dist/`. `npm run dev` starts Vite. No `preview` script is currently declared in `package.json`; to inspect a local production build, use:

```sh
npx vite preview
```

### Docker image

Build the static frontend image from the repository root:

```sh
docker build -t sign-translator .
```

Run it on port 8080:

```sh
docker run --rm -p 8080:80 sign-translator
```

Open `http://localhost:8080`. The image serves the built static frontend from Nginx. It does not run the optional Python API. Configure the API URL at frontend build time if deploying with the API, and deploy the API separately. Since `VITE_API_URL` is embedded in client-side assets, it must not contain credentials.

### Static hosting

The included `netlify.toml` configures `npm run build` and `dist` as the publish directory. Other static hosts should use the same build command and output directory. Serve over HTTPS for webcam access on public hostnames. MediaPipe assets are fetched from external hosting at startup, so ensure the browser can reach those URLs or configure a self-hosting strategy before expecting offline detector initialization.

### Offline use

The project contains a service worker in `public/sw.js`. The app includes controls to save resources for offline use. Build and serve the site from a secure origin, enable offline saving using the app's status/settings UI, and test a reload with networking disabled. The development server does not prove that offline behavior works in a deployed environment. External detector assets and model files need to have been cached successfully for offline use.

## Privacy and security

- Camera frames are processed in the browser by the app; the optional API is designed to receive labels rather than video or landmarks.
- User-created datasets can contain identifiable signer IDs and biometric-like hand-position features. Obtain consent, minimize collection, secure exports, and delete data when no longer needed.
- Browser storage is local to that browser profile and is not an encrypted account backup.
- The optional API has no user accounts, roles, rate limiting, or production hardening in this implementation. Do not expose it publicly without adding appropriate authentication, abuse controls, transport security, and operational safeguards.
- Keep API keys in the backend environment, not in frontend `.env` variables beginning with `VITE_`.
- Emergency content is informational only; the app does not contact responders or provide emergency monitoring.

## Troubleshooting

### Camera does not start

- Use `localhost` during development or deploy through HTTPS.
- Check browser camera permissions and close other applications holding the webcam.
- Confirm internet connectivity during initial MediaPipe asset download.
- Read the status message shown under the camera controls.

### No signs are recognized

- Record multiple examples for each target label in the same browser profile.
- Ensure the selected mode matches the type of sign and the hand remains in frame.
- Improve lighting and avoid backgrounds or camera angles that obscure the hand.
- The local sample classifier depends on the examples you recorded; a fresh browser has no examples.
- Trained-model mode requires valid static and dynamic model files and matching labels under `public/models/`.

### Feedback API requests fail

- Confirm the backend is running and that `VITE_API_URL` points to its reachable base URL.
- Add the frontend origin to the backend `ORIGINS` value.
- Restart Vite after changing frontend environment variables.
- Analytics requests need the correct `X-API-Key`; feedback submission does not use this key in the current implementation.

### Docker build is slow or cannot fetch images

- The first build downloads the Node and Nginx base images and npm packages.
- Confirm Docker Desktop is running and can resolve/reach Docker Hub and npm registry endpoints.
- Retry after network or registry access is restored; the build uses `npm ci` against the committed lockfile.

## Project structure

```text
.
├── backend/                 Optional FastAPI and SQLite feedback service
│   ├── app/                 API routes, validation, and persistence
│   ├── requirements.txt     Backend Python dependencies
│   └── test_api.py          Backend API test
├── docs/                    Architecture notes and screenshot directory
├── public/                  Static assets, PWA files, optional models
├── src/
│   ├── analytics/           Local usage summaries
│   ├── app/                 Main React application
│   ├── camera/              Webcam lifecycle
│   ├── components/          UI panels and controls
│   ├── dictionary/          Sign reference content
│   ├── learning/            Practice progress logic
│   ├── ml/                  Sample classifier, stabilizer, model inference
│   ├── monitoring/          Client-side performance measurements
│   ├── preprocessing/       Landmark and motion features
│   ├── pwa/                 Offline support
│   ├── speech/               Browser speech synthesis
│   ├── storage/              IndexedDB and exports
│   ├── translation/          Text building and sign reference helpers
│   └── vision/               MediaPipe detector and drawing utilities
├── tests/                   Frontend unit tests
├── training/                Python model-training script and requirements
├── Dockerfile               Multi-stage static frontend image
├── package.json             Frontend scripts and dependencies
├── tsconfig.json            TypeScript compiler settings
└── vite.config.ts           Vite, React, Tailwind, and chunk configuration
```

## Known limitations

- This project is a prototype and does not provide certified translation or guaranteed recognition accuracy.
- Default sample-based classification is user-taught and has no bundled general-purpose ASL recognition model.
- Optional trained model artifacts are not present by default and require compatible, consented datasets and local training.
- ASL is a complete language with regional and signer variation; alphabet/number labels do not represent full language understanding or grammar.
- The optional API is a small development service, not a hardened production deployment.
- Offline behavior depends on successful caching of the app and external detector/model assets and must be tested on the target host.
- Automated tests cover selected frontend utilities and backend API behavior; they do not replace browser camera, accessibility, deployment, or real-signer evaluation.

## Contributing and validation

Before sharing a change, run the frontend and backend checks relevant to it:

```sh
npm ci
npm test
npm run build
python -m pytest -q backend
```

For container changes, also run `docker build -t sign-translator .` in an environment with registry access. Keep documentation aligned with the actual scripts, available model files, and verified behavior.
