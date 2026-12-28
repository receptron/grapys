# GraphAI + GUI + Vue3

## init
```
cd src/config
ln -s game-dev.ts project.ts
```
```
yarn install
yarn workspace vueweave run build:module
```

## OpenAI llm

To use OpenAI's LLM in the browser, please set your OpenAI key in the following environment variable.
This runs entirely within your browser, so your API key is never stored or sent anywhere else.

```
VITE_OPEN_API_KEY=xxxx yarn run dev
```
