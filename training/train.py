"""python train.py static|dynamic data/*.json [--gru]"""
import json, sys, pathlib
import numpy as np
import tensorflow as tf
import tensorflowjs as tfjs
from sklearn.metrics import classification_report, confusion_matrix

kind = sys.argv[1]
files = [a for a in sys.argv[2:] if a != "--gru"]
samples = [s for f in files for s in json.load(open(f)) if s["kind"] == kind]
labels = sorted({s["label"] for s in samples})
signers = sorted({s["signer"] for s in samples})
if len(signers) < 3:
    sys.exit("Need at least 3 signers: train, validation and test must be different people.")

def with_motion(frames):  # must match motionFeatures.ts
    first = [next((f["w"][o:o+3] for f in frames if f["w"][o+2] > 0), None) for o in (0, 3)]
    out = []
    for f in frames:
        row = list(f["v"])
        for o, s in zip((0, 3), first):
            x, y, z = f["w"][o:o+3]
            row += [(x-s[0])/s[2], (y-s[1])/s[2], z/s[2]-1] if s and z > 0 else [0, 0, 0]
        out.append(row)
    return out

def build(chosen):
    X, y = [], []
    for s in samples:
        if s["signer"] not in chosen: continue
        if kind == "static":
            rows = [f["v"] for f in s["frames"] if any(f["v"]) or s["label"] == "NONE"]
        else:
            rows = [with_motion(s["frames"])]
        X += rows
        y += [labels.index(s["label"])] * len(rows)
    return np.array(X, "float32"), np.array(y)

train, val, test = build(signers[:-2]), build(signers[-2:-1]), build(signers[-1:])
missing = set(range(len(labels))) - set(train[1])
if missing:
    sys.exit(f"No training data for: {[labels[i] for i in missing]}")

X, y = train
noisy = X + np.random.normal(0, 0.02, X.shape).astype("float32") * (X != 0)
X, y = np.concatenate([X, noisy]), np.concatenate([y, y])

L = tf.keras.layers
if kind == "static":
    body = [L.InputLayer((156,)), L.Dense(256, "relu"), L.Dropout(0.3),
            L.Dense(128, "relu"), L.Dropout(0.2), L.Dense(64, "relu")]
else:
    if "--gru" in sys.argv:
        rnn = lambda n, **k: L.GRU(n, reset_after=False, **k)  # TF.js needs reset_after=False
    else:
        rnn = L.LSTM
    body = [L.InputLayer((30, 162)), rnn(128, return_sequences=True), L.Dropout(0.3),
            rnn(64), L.Dense(64, "relu")]
model = tf.keras.Sequential(body + [L.Dense(len(labels), "softmax")])
model.compile("adam", "sparse_categorical_crossentropy", metrics=["accuracy"])
model.fit(X, y, validation_data=val, epochs=100, batch_size=32,
          callbacks=[tf.keras.callbacks.EarlyStopping(patience=12, restore_best_weights=True)])

pred = model.predict(test[0]).argmax(1)
ids = range(len(labels))
print("Test signer:", signers[-1])
print(classification_report(test[1], pred, labels=ids, target_names=labels, zero_division=0))
print(confusion_matrix(test[1], pred, labels=ids))

out = pathlib.Path(__file__).parent.parent / "public" / "models" / kind
out.mkdir(parents=True, exist_ok=True)
tfjs.converters.save_keras_model(model, str(out))
(out / "labels.json").write_text(json.dumps(labels))
