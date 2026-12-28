# The React version does not build (#160)

`grapys-react` shares code with the Vue version through symbolic links. Two of them still pointed to the place that the files left when `vueweave` was split off.

- Point both links at `packages/vueweave/src/package/utils`.
- Follow the shared types: a position update may hold only a part of the position, and the end of an edge that follows the mouse has no port number.
- Pass the rule for several connections to one input. It moved out of the shared function, and the React version did not take it over.
- Draw a port that refuses the connection in the refusing colour, as in the Vue version.
- Describe the configuration files that both packages need.
- Build the React version in CI, except on Windows, where Git checks out the links as text files.
