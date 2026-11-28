# Contributing

Read the [code of conduct](CODE_OF_CONDUCT.md) before contributing.

## Add a tool to the catalog

For a catalog-only change, send a pull request to [the upstream catalog](https://github.com/mxschmitt/awesome-playwright). Choose the category that matches the tool's main job. Link its documentation or repository, describe what it does with Playwright in one sentence, and check for an existing entry.

## Improve a recipe or skill

Open a pull request against this fork. Tell the reviewer what behavior matters, how to run the example, and which assertion caught a deliberately wrong result. Keep examples local and use synthetic data. For the orders recipe, the [setup and trace instructions](recipes/orders-recovery/README.md) give the commands the reviewer should repeat.

A new recipe should teach a distinct operation a reader can use in an existing Playwright project. Link the smallest runnable example and mention the behavior it leaves untested.
