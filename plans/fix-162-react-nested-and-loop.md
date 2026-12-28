# Nested agents and the loop count of the React version (#162)

- Leave the agents that need a nested graph out of the "Add node" list. The React version has no nested graphs, and drawing such a node removed the whole app.
- When the loop type changes, store the value that the loop box shows. The rule is a pure function with tests.
