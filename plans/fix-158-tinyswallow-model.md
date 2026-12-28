# The TinySwallow chat does not load its model (#158)

web-llm 0.2.80 began to read `tensor-cache.json`, which the TinySwallow model does not provide, and moved its model libraries; 0.2.83 also renamed them. web-llm is pinned to 0.2.79, the last version that reads the older `ndarray-cache.json`. A test holds the pin, because `yarn upgrade --latest` would remove it.

Not chosen:

- Only correcting the library address. The model files still fail to load then.
- Staying on the current web-llm and storing the model's `ndarray-cache.json` in the browser cache under the new name. It works, but depends on the cache names inside web-llm.
