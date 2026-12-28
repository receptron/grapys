# GraphAI + GUI + React


## init

The app shares source files with `grapys-vue` and `vueweave`, so both packages need the configuration file. In the root folder of the repository:

```
yarn install
mkdir -p packages/grapys-react/src/config
cp packages/grapys-vue/src/config/game-dev.ts packages/grapys-react/src/config/project.ts
cp packages/grapys-vue/src/config/game-dev.ts packages/grapys-vue/src/config/project.ts
```

Start it with `yarn workspace grapys-react run dev`. To build it, build the `vueweave` module first:

```
yarn workspace vueweave run build:module
yarn workspace grapys-react run build
```

The shared files are symbolic links. On Windows, clone the repository with `git clone -c core.symlinks=true`, with Developer Mode on or as an administrator.
