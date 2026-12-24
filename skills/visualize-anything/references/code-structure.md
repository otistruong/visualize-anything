# Code structure: code that reads as what it does

Read this in two cases: the subject of the explainer is a codebase or a feature in one, or the user asks how to structure the code of an application so that a person can read it. It was worked out while refactoring [Network Graph](https://network-graph-sigma.vercel.app), a browser application of several interactive tools.

It takes one idea from domain-driven design, the ubiquitous language: the code uses the same words as the people who use the product. It does not ask for the rest (aggregates, repositories, bounded contexts). If the user's project has those, keep its own terms and add them to the map below.

## Contents

1. The parts
2. Naming
3. Rules worth checking by script
4. Getting there from existing code
5. Showing it as an explainer

## 1. The parts

| Part | Holds | Must not hold |
| --- | --- | --- |
| Data | Content and catalogs as lists: lessons, resource types, demos | Behaviour |
| Model | The types, and pure functions that compute and apply the rules | The screen, storage, the framework |
| State | What the screen currently shows, chained in small hooks or stores | Rules the model already has |
| Actions | One named function for each thing a user can do | Markup |
| View | Markup, and calls to actions | Decisions |

Dependencies point one way: the view calls actions, actions call the model, the model knows neither.

```text
feature/
  catalog.ts          data
  model.ts            types and pure rules
  state/
    history.tsx       one concern per file
    actions.tsx       everything a user can do, by name
  use-feature.tsx     chains the state files into one object
  view/
    toolbar.tsx       takes that object and draws
    side-panel.tsx
```

A small screen needs fewer files: one hook that holds the state and the actions, and one view. Split when a file stops fitting in one reading, not before.

## 2. Naming

- An action is a verb and the thing it acts on, in the user's words: `splitSubnet`, `assignFreeAddresses`, `replayCheck`, `showWarningNotInSubnet`. Not `handleClick`, `process`, `doUpdate`.
- **The test:** reading only the names in the actions file, a newcomer can say what the screen does.
- A rule is named for what it decides (`validateRanges`), and lives in one place that everything calls.
- One word for one thing, on screen and in code. If the button says "Tidy", the function is not `normalizeLayout`.
- No single letters or abbreviations in a name that another file uses.
- A comment above an action says what the user sees happen, not how it is done.

```tsx
// Before: the view decides
<button onClick={() => {
  const halves = split(leaf.node)
  setRoot(mapNode(root, leaf.key, () => halves))
  setTrace(null)
  setSelected(keyOf(halves.kids[0]))
}}>Split</button>

// After: the view names what the user does
<button onClick={() => splitSubnet(leaf)}>Split</button>
```

## 3. Rules worth checking by script

A rule that nothing checks fades. These can be read from the source as text, in seconds. The numbers are the ones Network Graph uses; choose your own and keep them.

- No file is over 500 lines.
- A handler written inside a view is at most 4 lines: stop the event, guard, call the action.
- A function in a model or rule file is at most 130 lines. A longer one becomes named steps that pass one context object along.
- Browser storage is reached through one guarded helper.

## 4. Getting there from existing code

1. List what a user can do on the screen. That list is the actions file.
2. Move each handler's body into a function with the name from the list. Change no behaviour.
3. Move calculations and rules out of the actions into pure functions in the model, and test them there.
4. Split what is still long along what it does. Keep the old file name as the entry, so imports do not change.
5. Add the checks last, when they pass.

Run the tests after each step. Keep moves and behaviour changes in separate commits.

## 5. Showing it as an explainer

Do not draw the folder tree: it has no sequence, and a plain diagram does it better. Follow **one action through the parts**, from the click to the redrawn screen.

- **Actors:** the user, the view, the action, the model, the state. Give each its real file in `sub`. Leave out a part the action does not touch.
- **Zones:** one for the interface (view, action, state) and one for the pure rules (model). The boundary is the lesson, so set `"view": "2d"`.
- **Steps:** the click, the view calling the action by name, the model's rule as an inside step, the new state, the redraw.
- **Fields:** the arguments of the call. **State table:** the state before and after, under the same `title`, so the changed cells are highlighted.
- **Failure:** the rule refuses. Show which rule, that the state did not change, and what the user is told.
- **Names:** labels are the function names as written in the code.
- **Sources:** the files, with the commit you read. Read them first; do not infer the structure from folder names. If the code does not follow the parts above, show what it does and say so in `simplifications`.
- **Private code:** the built HTML contains everything in the spec. Leave out secrets and internal hostnames, and tell the user if it quotes private code before they share it.
