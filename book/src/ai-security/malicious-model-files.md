# Malicious Model Files

A model file looks like data. Some formats are really **programs**: loading them runs code. This is one of the classic finding types on [huntr](https://huntr.com), a bug bounty platform for AI and machine learning projects.

## Why pickle runs code

Python's `pickle` rebuilds objects by following instructions stored in the file. An object can define `__reduce__`, which says "to rebuild me, call this function with these arguments". The function can be anything.

A harmless proof, for your own lab:

```python
import os, pickle

class Proof:
    def __reduce__(self):
        return (os.system, ("echo code ran while loading",))

with open("model.pkl", "wb") as f:
    pickle.dump(Proof(), f)

with open("model.pkl", "rb") as f:
    pickle.load(f)        # the command runs here
```

Nobody had to call a method on the model. Loading was enough.

## Formats to know

| Format | Risk |
|---|---|
| pickle, `.pkl`, joblib | runs code on load |
| PyTorch `.pt`, `.pth`, `.bin` | pickle inside. Newer `torch.load` defaults to `weights_only=True`, and code that turns it off is exposed again |
| Keras models with `Lambda` layers | can carry code. Look for `safe_mode=False` |
| safetensors | tensors only, built to avoid this |

## How to look for it

1. Find where the project loads models: `pickle.load`, `torch.load`, `joblib.load`, `numpy.load(..., allow_pickle=True)`.
2. Ask who controls the file. An upload, a download from a public hub or a shared folder makes it reachable.
3. Check the safety flags, and any "safe loader" or scanner the project relies on.
4. Prove it with a harmless command in your own lab.

## Look inside without loading

```bash
python3 -m pickletools model.pkl
```

Scanners such as `picklescan`, `modelscan` and `fickling` help. A clean scan is not a guarantee, and getting past a scanner is a finding of its own.

## Reporting

- Say what the attacker must control, and what the victim has to do (usually just load the model).
- Attach the smallest file and script that reproduce it.
- Report privately and wait for the fix before publishing details.

## Fix

Load only formats that hold data (safetensors), keep the safe defaults on, take models only from sources you trust, and verify their checksums.

More: [RAG, Data and the Model Supply Chain](rag-and-data.md).
