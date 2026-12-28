# Nested agents and the loop count of the React version (#162)

- Leave the agents that need a nested graph out of the "Add node" list. The React version has no nested graphs, and drawing such a node removed the whole app.
- When the loop type changes, store the value that the loop box shows. The value of the other type stays, so switching back restores it. The rule is a pure function with tests.
- Remove the handler that stored the count once more when the field lost the focus. Every change is stored already, and the handler dropped the value of "While".
