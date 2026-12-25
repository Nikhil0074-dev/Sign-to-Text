# Architecture
Pipeline: camera > vision (MediaPipe) > preprocessing > ml > translation > speech / storage.

| Folder | Responsibility |
|---|---|
| camera, vision | webcam stream, landmarks, skeleton overlay |
| preprocessing | wrist/scale normalisation, joint angles, wrist motion |
| ml | kNN on own samples, Dense and LSTM/GRU inference, stabiliser |
| translation, speech | sentence formatting, text to sign, speech |
| storage, analytics | IndexedDB, export, usage summaries |
| learning, monitoring, pwa | practice scores, latency, offline |
| training | Python training and TensorFlow.js export |

Design choices to explain in a viva: signer-based splits; a NONE class plus thresholds to reject unknown input;
wrist motion added because normalisation removes it; letters and numbers separated because some handshapes match.
