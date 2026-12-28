# The TinySwallow chat does not load its model (#158)

web-llm 0.2.80 changed the names of its model libraries and reads `tensor-cache.json`, which the TinySwallow model does not provide. web-llm is pinned to 0.2.79, the last version that reads this model.

Not chosen: only correcting the library address. The model files still fail to load then.
