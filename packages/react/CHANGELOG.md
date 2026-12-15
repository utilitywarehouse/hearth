# @utilitywarehouse/hearth-react

## 0.37.5

### Patch Changes

- [#1945](https://github.com/utilitywarehouse/hearth/pull/1945) [`9c30221`](https://github.com/utilitywarehouse/hearth/commit/9c302218df7da29cf56cc2263fe47d81b3ed06de) Thanks [@robphoenix](https://github.com/robphoenix)! - 📦 [DEPS]: `@utilitywarehouse/hearth-react-icons` peer dependency accepts `>=0.8.7`
  
  Previously the peer range was `^0.9.2`, which for `0.x` versions excludes newer
  icons releases such as `0.10.x` and caused peer dependency warnings or conflicts.
  
  **Developer changes**:
  
  No action required. Apps using `@utilitywarehouse/hearth-react-icons` `0.8.7` or
  later can upgrade the icons package without being blocked by `hearth-react`.

## 0.37.4

### Patch Changes

- [#1931](https://github.com/utilitywarehouse/hearth/pull/1931) [`dfc2945`](https://github.com/utilitywarehouse/hearth/commit/dfc29453fa4abb7e2a71a0f0b91432ab0ed04859) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Custom `data-testid` ignored by `DatePicker`

- [#1929](https://github.com/utilitywarehouse/hearth/pull/1929) [`e78ac62`](https://github.com/utilitywarehouse/hearth/commit/e78ac62a43ea886f289cabdf8d3b51bc52ae5764) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Missing `data-testid` on `DatePickerTrigger`

## 0.37.3

### Patch Changes

- [#1882](https://github.com/utilitywarehouse/hearth/pull/1882) [`876d5ac`](https://github.com/utilitywarehouse/hearth/commit/876d5acba2a94e616b2753699171770296b85e1b) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `SKILL.md` tells agents to run `hearth changes` before hand-rolling code a newer Hearth release may already provide

- [#1877](https://github.com/utilitywarehouse/hearth/pull/1877) [`113b703`](https://github.com/utilitywarehouse/hearth/commit/113b703a7680c57215ad553de3682860e726cbcb) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `init-ai` tells Claude Code to install the `hearth-ai-toolkit` plugin and invoke the `hearth-react` skill before any UI work
  
  `npx @utilitywarehouse/hearth-react init-ai` no longer `@`-imports the package's `SKILL.md` into `CLAUDE.md`. That import made the skill look already loaded, so agents skipped invoking it, and it added the skill's full text to every session.
  
  The block it writes now says the `hearth-react` skill and MCP server come from the `hearth-ai-toolkit` plugin, and tells agents to invoke the skill before any UI work, even in files that don't import Hearth yet. The command also adds `hearth-ai-toolkit@hearth-plugins` to `enabledPlugins` and the `hearth-plugins` marketplace to `extraKnownMarketplaces` in `.claude/settings.json`, creating the file if needed and keeping existing settings.
  
  **Developer changes**:
  
  Re-run `npx @utilitywarehouse/hearth-react init-ai` in apps that have the old block. It replaces the old block in place, and further runs make no changes. Install the `hearth-ai-toolkit` plugin when Claude Code prompts for it.

- [#1881](https://github.com/utilitywarehouse/hearth/pull/1881) [`1e2cf66`](https://github.com/utilitywarehouse/hearth/commit/1e2cf666dbd9ce9d36196714d92157389b6ff75d) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [BUG]: `init-ai` crashing on a non-object `.claude/settings.json`, overwriting a project's own plugin settings and half-migrating old `CLAUDE.md` blocks in CRLF files
  
  `npx @utilitywarehouse/hearth-react init-ai` now leaves a `.claude/settings.json` that isn't a JSON object, or whose `enabledPlugins` or `extraKnownMarketplaces` aren't objects, unchanged with a warning. Before, valid JSON such as `null` crashed it.
  
  An existing `enabledPlugins["hearth-ai-toolkit@hearth-plugins"]` value (for example `false`) and an existing `hearth-plugins` marketplace entry are kept instead of overwritten. Old `@…/SKILL.md` blocks in `CLAUDE.md` files with CRLF line endings are replaced in full, and the new block uses the file's line endings. The closing message also tells you to install the `hearth-ai-toolkit` plugin when `CLAUDE.md` is updated.

## 0.37.2

### Patch Changes

- [#1860](https://github.com/utilitywarehouse/hearth/pull/1860) [`2c5a018`](https://github.com/utilitywarehouse/hearth/commit/2c5a0180fd4d03baaba2f38d1b5e7dc256dff8f7) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `SKILL.md` points agents at the `hearth` CLI to look up tokens instead of checking by hand

## 0.37.1

### Patch Changes

- [#1787](https://github.com/utilitywarehouse/hearth/pull/1787) [`43735bb`](https://github.com/utilitywarehouse/hearth/commit/43735bb31997e421bc65f2027e594960556bfde7) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Shorter `SKILL.md` consumer skill, with worked examples in `references/` read on demand

## 0.37.0

### Minor Changes

- [#1769](https://github.com/utilitywarehouse/hearth/pull/1769) [`81eb95a`](https://github.com/utilitywarehouse/hearth/commit/81eb95a5b4d334341beef65629b417e44ec14a2f) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: `VisuallyHidden` component and `Slot` export
  
  `VisuallyHidden` hides content visually while keeping it available to screen readers. `Slot` is re-exported from `radix-ui`, so consumers use the same version as Hearth React.
  
  ```tsx
  import { Slot, VisuallyHidden } from '@utilitywarehouse/hearth-react';
  
  <VisuallyHidden>Opens in a new tab</VisuallyHidden>;
  ```
  
  **Components affected**:
  
  - `VisuallyHidden`
  - `Slot`

### Patch Changes

- [#1827](https://github.com/utilitywarehouse/hearth/pull/1827) [`ed3d8ce`](https://github.com/utilitywarehouse/hearth/commit/ed3d8ce086b25b8ce64411eb62d2d50e462d05bb) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Modal scrollbars showing with BannerImage

## 0.36.3

### Patch Changes

- [#1822](https://github.com/utilitywarehouse/hearth/pull/1822) [`d841ccb`](https://github.com/utilitywarehouse/hearth/commit/d841ccbc22ac04753bef8b74064485a9ae89d13a) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `wrap` prop to `Badge`
  
  Set `wrap` to let long badge content wrap onto multiple lines, left-aligned. By default the content stays on a single line.
  
  **Developer changes**:
  
  No action is required. Add `wrap` to a `Badge` to opt in.

## 0.36.2

### Patch Changes

- [#1818](https://github.com/utilitywarehouse/hearth/pull/1818) [`14b11a5`](https://github.com/utilitywarehouse/hearth/commit/14b11a57ca820ceac3914cc860271a81ced7446f) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `BannerImage` component and deprecate `CardBannerImage`
  
  `BannerImage` wraps a banner image with a border and rounded corners. Use it in the `image` prop of `Modal` (with `imageSize="lg"`) or alongside `CardBannerContent` in a `Card`. `CardBannerImage` is deprecated and will be removed in v1.
  
  ```tsx
  <BannerImage width="160px" height="174px">
    <img src={banner} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
  </BannerImage>
  ```
  
  **Components affected**:
  
  - `BannerImage` (new)
  - `CardBannerImage` (deprecated)
  
  **Developer changes**:
  
  Replace `CardBannerImage` with `BannerImage`. A codemod will follow before `CardBannerImage` is removed in v1.

- [#1818](https://github.com/utilitywarehouse/hearth/pull/1818) [`14b11a5`](https://github.com/utilitywarehouse/hearth/commit/14b11a57ca820ceac3914cc860271a81ced7446f) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: `Modal` supports an `imageSize` prop
  
  Use `imageSize` to set the maximum size of the `image`. `md` (default) is for standard illustrations, `lg` is for larger banner images. The image is now also centre aligned.
  
  ```tsx
  <Modal imageSize="lg" image={<img src={banner} alt="" />} heading="Want predictable monthly bills?" />
  ```
  
  **Components affected**:
  
  - `Modal`
  
  **Developer changes**:
  
  No action required. `imageSize` defaults to `md`.

## 0.36.1

### Patch Changes

- Updated dependencies [[`9e1e9ec`](https://github.com/utilitywarehouse/hearth/commit/9e1e9ec568700684a979e48bde77c17fec592d1e)]:
  - @utilitywarehouse/hearth-fonts@0.1.2

## 0.36.0

### Minor Changes

- [#1767](https://github.com/utilitywarehouse/hearth/pull/1767) [`164eb02`](https://github.com/utilitywarehouse/hearth/commit/164eb0260f4149388161395befebf318e7e3f4e7) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `keepMounted` added to `AccordionContent`, `forceMount` deprecated
  
  `AccordionContent` accepts a new `keepMounted` prop to keep collapsed content
  mounted in the DOM. `forceMount` is deprecated in favour of it and will be
  removed when `Accordion` migrates to Base UI. Passing it logs a warning in
  development.
  
  **Developer changes**:
  
  ```diff
  - <AccordionContent forceMount>Content</AccordionContent>
  + <AccordionContent keepMounted>Content</AccordionContent>
  ```

- [#1767](https://github.com/utilitywarehouse/hearth/pull/1767) [`164eb02`](https://github.com/utilitywarehouse/hearth/commit/164eb0260f4149388161395befebf318e7e3f4e7) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `keepMounted` added to `Modal`, `forceMount` deprecated
  
  `Modal` accepts a new `keepMounted` prop to keep its content mounted in the DOM
  while closed. `forceMount` is deprecated in favour of it and will be removed
  when `Modal` migrates to Base UI. Passing it logs a warning in development.
  
  **Developer changes**:
  
  ```diff
  - <Modal forceMount heading="Hearth modal">
  + <Modal keepMounted heading="Hearth modal">
  ```

### Patch Changes

- [#1768](https://github.com/utilitywarehouse/hearth/pull/1768) [`e5a05d0`](https://github.com/utilitywarehouse/hearth/commit/e5a05d08e4cfbd3756d1706069e4f30590c688eb) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `CurrencyInput`'s `onChange` event loses `target.name`, `target.id` and event methods
  
  `CurrencyInput` rebuilt the `onChange` event by spreading the real DOM element
  and `SyntheticEvent`, which dropped prototype properties and methods. As a
  result `event.target.name`, `event.target.id`, `event.preventDefault()` and
  `event.stopPropagation()` were all unavailable, and `event.target` was no
  longer `instanceof HTMLInputElement`. This broke integrations like React Hook
  Form's `register()`, which reads `event.target.name` to update form state.
  
  `onChange` now receives the real event and element (via a transparent
  `Proxy`), with only `target.value`/`currentTarget.value` overridden to the
  raw, comma-free numeric string, as before. No API change — this is a
  backward-compatible fix.

## 0.35.3

### Patch Changes

- [#1764](https://github.com/utilitywarehouse/hearth/pull/1764) [`3bc067e`](https://github.com/utilitywarehouse/hearth/commit/3bc067e65482cd35d8c0e47c0b0475f72c54e252) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Checkbox` tick icon stays in place when its scroll container scrolls
  
  The tick icon was absolutely positioned without a positioned parent, so inside a scrolling container such as `Modal` it did not move with the checkbox. The checkbox now anchors the icon to itself.
  
  **Components affected**:
  
  - `Checkbox`
  
  **Developer changes**:
  
  No action required.

## 0.35.2

### Patch Changes

- [#1743](https://github.com/utilitywarehouse/hearth/pull/1743) [`59ed7f6`](https://github.com/utilitywarehouse/hearth/commit/59ed7f6f8f932126e7917dd9bd7350f7d012d096) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `List` items can use a `subtle` border when the `List` itself uses a stronger `variant`
  
  The new `listItemsVariant` prop overrides the border styling of the child list
  items. For example, a `List` with `variant="emphasis"` can render its items with
  a subtle border by setting `listItemsVariant="subtle"`.
  
  **Components affected**:
  
  - `List`
  
  **Developer changes**:
  
  No action required. To opt in, add the `listItemsVariant` prop:
  
  ```tsx
  <List variant="emphasis" listItemsVariant="subtle">
    ...
  </List>
  ```

## 0.35.1

### Patch Changes

- [#1697](https://github.com/utilitywarehouse/hearth/pull/1697) [`1a100e9`](https://github.com/utilitywarehouse/hearth/commit/1a100e938f939d93814c4e47197ced5e7cc2cd25) Thanks [@fillyD](https://github.com/fillyD)! - 🐛 [FIX]: `DatePicker` gets stuck on the month or year grid when the highlighted option is picked again
  
  Picking a year highlights January, so a customer born in January who then
  picks January stays on the month grid and never sees the days. The field
  silently keeps the 1st of the month, so the customer has to pick a different
  month and come back, or submits the wrong date. Picking the highlighted month
  or year now always moves on to the next grid.
  
  **Components affected**:
  
  - `DatePicker`
  
  **Developer changes**:
  
  No action is required. A custom `onSelect` handler is still called.

## 0.35.0

### Minor Changes

- [#1685](https://github.com/utilitywarehouse/hearth/pull/1685) [`5d4701d`](https://github.com/utilitywarehouse/hearth/commit/5d4701df365a7adf5e47bf413226253d66511bb0) Thanks [@robphoenix](https://github.com/robphoenix)! - 💔 [BREAKING CHANGE]: `Modal`'s `fullScreen` prop no longer has an effect
  
  `fullScreen` made desktop modals grow to 90vh even though it was documented
  as a mobile-only behaviour. Rather than patch the height rules for one
  breakpoint, the modal's content area now automatically caps its height (70vh
  on mobile, 60vh on tablet and above, 40vh when an image is present) and
  scrolls internally whenever content overflows, on every viewport, without
  needing an opt-in prop.
  
  `fullScreen` is deprecated and will be removed in a future major version.
  
  **Components affected**:
  - `Modal`
  
  **Developer changes**:
  
  No replacement prop is needed — remove `fullScreen` from your `Modal` usage,
  long content now scrolls automatically.
  
  ```diff
  - <Modal heading="Tariff details" fullScreen>
  + <Modal heading="Tariff details">
  ```

## 0.34.6

### Patch Changes

- [#1680](https://github.com/utilitywarehouse/hearth/pull/1680) [`679516a`](https://github.com/utilitywarehouse/hearth/commit/679516a3872e0638d7b0f8f677f6e845ce107915) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `equalizeLineHeight` prop overrides line-height to 1 on typography components
  
  Typography line-height is normally driven by the `size` prop's token, which can
  affect layout when a single line of text needs to sit tightly inside a
  fixed-height container. The `equalizeLineHeight` prop overrides the
  line-height to `1`, regardless of `size`.
  
  **Components affected**:
  - `BodyText`
  - `DetailText`
  - `Heading`

## 0.34.5

### Patch Changes

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Alert` close button submits a surrounding form
  
  The close button shown when `onClose` is set had no `type`, so it defaulted
  to `type="submit"` and submitted any form the `Alert` was in. It now has
  `type="button"`.
  
  **Components affected**:
  
  - `Alert`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Checkbox` and `CheckboxTile` lose their accessible name when given `aria-labelledby`
  
  - An `aria-labelledby` passed by consumers was replaced with the ID of the
    component's own label, so a `Checkbox` or `CheckboxTile` labelled externally
    (without `label`) had no accessible name. The consumer's value is now used,
    matching `Radio` and `RadioTile`.
  - An invalid `Checkbox` or `CheckboxTile` now sets `aria-invalid` whenever
    `validationStatus` is `invalid`, even without `validationText`, and only
    references its validation text from `aria-describedby`/`aria-errormessage`
    when it's rendered (a `Checkbox` without a `label` doesn't render it).
  - Inside a `CheckboxGroup` with its own `helperText`, an item's hidden
    `helperText` is no longer referenced by `aria-describedby`.
  - `CheckboxTile` rendered a `label` nested inside its outer `label`, which is
    invalid HTML. The inner label is now a `span`.
  
  **Components affected**:
  
  - `Checkbox`
  - `CheckboxTile`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Disabled or read-only `DatePicker` announced as invalid while its validation text is hidden
  
  A `disabled` or `readOnly` `DatePicker` hides its validation text, but its
  trigger still set `aria-invalid` and `aria-errormessage` when
  `validationStatus` was `invalid`. These are now only set when the validation
  text is shown.
  
  **Components affected**:
  
  - `DatePicker`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Disabled or loading `Button`, `IconButton` and `UnstyledIconButton` still submit forms and follow links
  
  These buttons use `aria-disabled` instead of the native `disabled` attribute
  so they stay focusable. That only removed their `onClick` handler and didn't
  cancel the browser's default action, so a disabled or loading
  `type="submit"` button still submitted its form (by click, or by pressing
  Enter in a field), and a disabled or loading `asChild` link still navigated.
  The default action of clicks and middle-clicks is now cancelled while disabled
  or loading.
  
  `UnstyledIconButton` also no longer calls `onClick` while `loading`,
  matching `Button` and `IconButton`.
  
  **Components affected**:
  
  - `Button`
  - `IconButton`
  - `UnstyledIconButton`
  
  **Developer changes**:
  
  No changes required. A disabled `asChild` link can still be opened from the
  browser's context menu, so remove its `href` while disabled if that matters.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Consumer `aria-describedby` and `aria-errormessage` dropped by form groups, and `DateInput` month segment accepts unlimited digits
  
  - `DateInput`, `CheckboxGroup` and `RadioGroup` replaced an `aria-describedby`
    passed by consumers with the helper text's ID, and pointed at a helper text
    element that wasn't rendered when no `helperText` was set. The consumer's
    value is now kept alongside the helper and validation text.
  - They likewise replaced a consumer `aria-errormessage` with the validation
    text's ID, even when no validation text was shown. The consumer's value is
    now used as-is.
  - The `DateInput` month segment now accepts at most 2 characters, matching
    the day segment.
  
  **Components affected**:
  
  - `DateInput`
  - `CheckboxGroup`
  - `RadioGroup`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Pagination` and `Tabs` buttons submit a surrounding form
  
  `Pagination`'s page and navigation buttons, `TabsList`'s scroll buttons and
  `DatePicker`'s calendar header buttons had no `type`, so they defaulted to
  `type="submit"`. Inside a `form`, clicking them submitted it. For `DatePicker`
  this only applied when the calendar renders inside the form (for example with
  `inline`), as it's portaled out of it by default. They now have
  `type="button"`.
  
  **Components affected**:
  
  - `Pagination`
  - `Tabs`
  - `DatePicker`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `ListItemButton`, `ListActionButton` and `ProgressStepButton` submit a surrounding form
  
  These rendered a `button` without a `type`, so it defaulted to
  `type="submit"`. Inside a `form`, clicking one, even while `disabled`,
  submitted it. They now default to `type="button"`, and you can still pass
  `type` to override it.
  
  **Components affected**:
  
  - `List` (`ListItemButton`, `ListActionButton`)
  - `ProgressStepper` (`ProgressStepButton`)
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `PasswordInput` doesn't announce the password being hidden again when toggled quickly
  
  Showing and then hiding the password within 1.5 seconds cleared the
  screen-reader announcement instead of updating it, so "Your password is
  hidden!" was never announced. Each toggle now announces the current state.
  
  **Components affected**:
  
  - `PasswordInput`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `RadioCard` and `RadioTile` render a `label` inside their radio button
  
  `RadioCard` and `RadioTile` rendered their label as a `label` element inside
  the radio's `button`, which is invalid HTML (interactive content inside a
  button). The label is now a `span`. Its text still names the radio via
  `aria-labelledby`, and clicking it still selects the option.
  
  **Components affected**:
  
  - `RadioCard`
  - `RadioTile`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `aria-describedby` passed to `Radio`, `RadioTile`, `Checkbox` or `CheckboxTile` ignored
  
  These components overwrote an `aria-describedby` passed by consumers with
  their own helper, validation or group text IDs. The consumer's value is now
  kept alongside them.
  
  **Components affected**:
  
  - `Radio`
  - `RadioTile`
  - `Checkbox`
  - `CheckboxTile`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `SearchInput` shows a clear button that does nothing when `onClear` isn't set
  
  The clear button appeared whenever `SearchInput` had a value, even without
  an `onClear` handler, so clicking it had no effect. As documented, it now
  only appears when `onClear` is provided.
  
  **Components affected**:
  
  - `SearchInput`
  
  **Developer changes**:
  
  If you rely on the clear button, make sure you pass `onClear`.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Select` and `Combobox` helper and validation text not announced by screen readers
  
  The `Select` trigger and `Combobox` input are now described by their
  `helperText` and `validationText` via `aria-describedby`, and set
  `aria-invalid` and `aria-errormessage` when `validationStatus` is `invalid`,
  matching `TextInput`. A disabled field, which hides its validation text, is
  no longer marked invalid. Both now also keep an `aria-describedby` passed by
  consumers, which was previously dropped.
  
  **Components affected**:
  
  - `Select`
  - `Combobox`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Disabled `Switch` still toggles when given a callback `ref`
  
  A disabled `Switch` blocked clicks through a listener attached via its
  `ref`, which only worked for object refs. With a callback ref (for example
  from a merged-refs helper or a form library), clicking a disabled,
  uncontrolled `Switch` still toggled it. Clicks are now blocked regardless of
  the kind of `ref`, and the `Switch` stays focusable when disabled.
  
  A disabled `Switch` also no longer calls a consumer `onClick`, matching its
  docs and `Button`.
  
  **Components affected**:
  
  - `Switch`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Table` doesn't forward its `ref` without a `variant`
  
  A `ref` passed to `Table` only reached the `table` element when `variant`
  was set. With the default variant it stayed `null`. It's now forwarded in
  both cases.
  
  **Components affected**:
  
  - `Table`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Disabled or read-only `TextInput` and `TextArea` announced as invalid while their validation text is hidden
  
  A `disabled` or `readOnly` `TextInput` or `TextArea` hides its validation
  text, but still set `aria-invalid` and `aria-errormessage` when
  `validationStatus` was `invalid`. These are now only set when the validation
  text is shown, matching `Select`, `Combobox` and `DatePicker`. This also
  applies to `PasswordInput`, `SearchInput` and `CurrencyInput`, which are
  built on `TextInput`.
  
  **Components affected**:
  
  - `TextInput`
  - `TextArea`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `ToastProvider` viewport props such as `className` and `style` ignored
  
  `ToastProvider` accepts the toast viewport's props, but they were passed to
  the context-only provider and never reached the rendered viewport. They now
  apply to the viewport, with `className` merged alongside the default class.
  
  **Components affected**:
  
  - `ToastProvider`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Form fields reference validation text that isn't rendered
  
  Validation text only renders when both `validationStatus` and
  `validationText` are set. These fields still pointed `aria-describedby` at it
  when only `validationText` was set, and `aria-errormessage` at it when only
  `validationStatus="invalid"` was set, leaving references to an element that
  doesn't exist. They now only reference it when it's rendered.
  `aria-invalid` is still set for an invalid field without validation text.
  
  **Components affected**:
  
  - `TextInput` (and `PasswordInput`, `SearchInput`, `CurrencyInput`)
  - `TextArea`
  - `Select`
  - `Combobox`
  - `DatePicker`
  - `VerificationInput`
  
  **Developer changes**:
  
  No changes required.

- [#1674](https://github.com/utilitywarehouse/hearth/pull/1674) [`469269d`](https://github.com/utilitywarehouse/hearth/commit/469269d3d1dbc9d7e41093826d3f95f5ec7f1234) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Disabled or read-only `VerificationInput` announced as invalid while its validation text is hidden
  
  A `disabled` or `readOnly` `VerificationInput` hides its validation text, but
  still set `aria-invalid` and `aria-errormessage` when `validationStatus` was
  `invalid`. These are now only set when the validation text is shown.
  
  **Components affected**:
  
  - `VerificationInput`
  
  **Developer changes**:
  
  No changes required.

## 0.34.4

### Patch Changes

- [#1633](https://github.com/utilitywarehouse/hearth/pull/1633) [`189ee8c`](https://github.com/utilitywarehouse/hearth/commit/189ee8c2302ab5ef8a456742cf52b971f5cd6605) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Excess space below a full-screen `Modal` with a single-button footer
  
  The scrollable content area in a full-screen `Modal` reserved a fixed
  proportion of the viewport height for the header and footer on mobile,
  assuming a two-button footer. With a single-button footer this left a large
  gap between the button and the bottom of the modal. Content now fills
  whatever space remains after the header and footer, regardless of how many
  buttons the footer has.

## 0.34.3

### Patch Changes

- [#1624](https://github.com/utilitywarehouse/hearth/pull/1624) [`d27249a`](https://github.com/utilitywarehouse/hearth/commit/d27249af2e2d68967346604320950d7c153c5f8b) Thanks [@jordmccord](https://github.com/jordmccord)! - 🐛 [FIX]: Consumer builds log autoprefixer "mixed support" warnings for `styles.css`

  Several flex containers used `start` and `end` alignment values, which
  autoprefixer flags as having mixed browser support in flex layouts. Apps that
  run `styles.css` through autoprefixer (for example, every Next.js app) logged
  six warnings on each compile. These now use `flex-start` and `flex-end`, which
  lay out identically in these containers.

  **Components affected**:

  - `Alert`
  - `CardAccordion`
  - `CardActionContent`
  - `CheckboxTile`
  - `List`
  - `Modal`

  **Developer changes**:

  No changes required.

## 0.34.2

### Patch Changes

- [#1616](https://github.com/utilitywarehouse/hearth/pull/1616) [`f3033dd`](https://github.com/utilitywarehouse/hearth/commit/f3033dd862efea0827a4c3ee6b07075870c2461c) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Unselected `RadioTile` displaying wrong border colour

- Updated dependencies [[`8235653`](https://github.com/utilitywarehouse/hearth/commit/823565390334f115f8625f3cbe65310fbfc97a2e)]:
  - @utilitywarehouse/hearth-react-icons@0.9.4

## 0.34.1

### Patch Changes

- [#1609](https://github.com/utilitywarehouse/hearth/pull/1609) [`df90d96`](https://github.com/utilitywarehouse/hearth/commit/df90d9642c3f9bf5ad8e8b4f05b78643fbb9b8e7) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `ListItemContent` trailing content shrinking with long text

- [#1608](https://github.com/utilitywarehouse/hearth/pull/1608) [`0a1f6be`](https://github.com/utilitywarehouse/hearth/commit/0a1f6be25cffee7479415248e188b1e40c98baf9) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Enable and apply disabled state on all RadioGroup components

- [#1610](https://github.com/utilitywarehouse/hearth/pull/1610) [`df3e886`](https://github.com/utilitywarehouse/hearth/commit/df3e88683c47a510814f92f8514bf92573c54df3) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `CardActions` text not wrapping

## 0.34.0

### Minor Changes

- [#1601](https://github.com/utilitywarehouse/hearth/pull/1601) [`d6bface`](https://github.com/utilitywarehouse/hearth/commit/d6bfaceef99127b864cb65ec772084b5fcd5a70b) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: `ProgressStepperText` component

  Adds `ProgressStepperText`, a condensed "Step X of Y" text summary for a
  multi-step process — a compact alternative to a full `ProgressStepper` list.

  ```tsx
  <ProgressStepperText currentStep={1} totalSteps={4} />
  ```

  **Components affected**:
  - `ProgressStepperText`

## 0.33.1

### Patch Changes

- [#1597](https://github.com/utilitywarehouse/hearth/pull/1597) [`97f1620`](https://github.com/utilitywarehouse/hearth/commit/97f16207c7e7ab904fe0a0479ed8cfa16c05a905) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX] Pass div element props to `ListItemContent` component

- [#1598](https://github.com/utilitywarehouse/hearth/pull/1598) [`2ddad7f`](https://github.com/utilitywarehouse/hearth/commit/2ddad7f89f6e051352da24c16a84a20b55140984) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Modal content height when there is not footer present

- Updated dependencies [[`5a1987a`](https://github.com/utilitywarehouse/hearth/commit/5a1987abbb8e8a0f75275bcb35c65b13e8a31a79)]:
  - @utilitywarehouse/hearth-react-icons@0.9.3

## 0.33.0

### Minor Changes

- [#1589](https://github.com/utilitywarehouse/hearth/pull/1589) [`0666aa8`](https://github.com/utilitywarehouse/hearth/commit/0666aa8d483270c876bc141fea8a5fda4e527f84) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: `Timeline` and `TimelineItem` components for showing a sequence of events or steps

  `Timeline` renders an ordered list of `TimelineItem`s, each with a `label`,
  optional `helperText`, and a `state` (`complete`, `active`, or
  `incomplete`) shown via an indicator and connector line. Use the `static`
  variant for a purely informational history or schedule, and the `progress`
  variant when the sequence represents the user's advancement through it. Set
  `danglingRail` on `Timeline` to extend the final item's connector beyond
  the list and fade it to transparent, for a final `incomplete` item that
  suggests the timeline continues.

  **Components affected**:
  - `Timeline`
  - `TimelineItem`

## 0.32.3

### Patch Changes

- [#1504](https://github.com/utilitywarehouse/hearth/pull/1504) [`e2419a5`](https://github.com/utilitywarehouse/hearth/commit/e2419a5d57d41efcf8bb14593efe8972fea2ed38) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Be more specific when applying CSS for disabled states

## 0.32.2

### Patch Changes

- [#1575](https://github.com/utilitywarehouse/hearth/pull/1575) [`c24537d`](https://github.com/utilitywarehouse/hearth/commit/c24537deaefd3c01d5078ba24dd878bf1e5ad2ec) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Missing `space-1000` and `border-radius-lg` CSS utility classes

## 0.32.1

### Patch Changes

- [#1571](https://github.com/utilitywarehouse/hearth/pull/1571) [`22a5562`](https://github.com/utilitywarehouse/hearth/commit/22a556266e53453ed10f1307075304c2abe5bb25) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `hearth-react` skill now defaults to the MCP server over local markdown

  The skill guidance used by AI coding agents building with this package
  previously defaulted to reading local markdown files for component lookups.
  It now defaults to the `hearth-react` MCP server for component lookups and
  general/cross-cutting guidance, falling back to markdown only for a specific
  story's exact code beyond what `get-documentation` or
  `get-documentation-for-story` already surfaces.

  **Developer changes**:

  No action required — this only affects the guidance given to AI coding
  agents using this library, not the runtime API.

## 0.32.0

### Minor Changes

- [#1570](https://github.com/utilitywarehouse/hearth/pull/1570) [`1b18793`](https://github.com/utilitywarehouse/hearth/commit/1b18793e8d3eebf515eeaa5176464f7c75bd2938) Thanks [@robphoenix](https://github.com/robphoenix)! - 💔 [BREAKING CHANGE]: `Select` no longer accepts an `asChild` prop

  `asChild` was declared on `SelectProps` but had no effect — `Select` never
  read it or forwarded it to the underlying trigger. It has been removed from
  the public API.

  **Developer changes**:

  If you were passing `asChild` to `Select`, remove it — it was already being
  ignored, so this has no effect on rendered behaviour.

### Patch Changes

- [#1560](https://github.com/utilitywarehouse/hearth/pull/1560) [`f9880ef`](https://github.com/utilitywarehouse/hearth/commit/f9880efdf1344a6b810be297b582d83bb39adeee) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `collapsible` leaking into DOM for Accordion when type="multiple"

- [#1568](https://github.com/utilitywarehouse/hearth/pull/1568) [`6f4a9ea`](https://github.com/utilitywarehouse/hearth/commit/6f4a9ea6b16feeceb5cc2f6c97ffc7e3390225f2) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `DetailText` `as` prop type didn't reflect that `span` is the default

  Omitting `as` previously type-checked against the `div`/`p` variants instead of
  `span`, the actual runtime default. `as="span"` is now optional and
  `as="div"`/`as="p"` are required, matching the rendered output.

## 0.31.9

### Patch Changes

- [#1553](https://github.com/utilitywarehouse/hearth/pull/1553) [`6483208`](https://github.com/utilitywarehouse/hearth/commit/6483208279badb5cdc4d5c45ffa2702765835f66) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Bump react-icons peer dependency

## 0.31.8

### Patch Changes

- [#1545](https://github.com/utilitywarehouse/hearth/pull/1545) [`2a74705`](https://github.com/utilitywarehouse/hearth/commit/2a74705c4540cc579a849170cdce94c3e820342a) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `Chip` & `ChipGroup` components

  `Chip` is a compact, interactive element that represents an input, attribute,
  or filter, letting users see active selections at a glance and remove them
  with a single click.

  ```tsx
  <Chip onClick={() => removeFilter(filter)}>{filter.label}</Chip>
  ```

  `ChipGroup` lays out a collection of `Chip` components, such as the filters
  currently applied to a list of results, with an optional leading label.

  ```tsx
  <ChipGroup label="Currently showing:">
    <Chip onClick={() => removeFilter('gas')}>Gas</Chip>
    <Chip onClick={() => removeFilter('electricity')}>Electricity</Chip>
  </ChipGroup>
  ```

## 0.31.7

### Patch Changes

- [#1539](https://github.com/utilitywarehouse/hearth/pull/1539) [`411a6f5`](https://github.com/utilitywarehouse/hearth/commit/411a6f51ea22d066243396af477fc77de0d009d4) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `ComboboxItem` supports layout props for custom content

  `ComboboxItem` now accepts `flex`, `flexBasis`, `flexShrink`, `flexGrow`,
  `alignItems`, `justifyContent`, and `gap` props, making it easier to lay out
  custom multi-element item content (e.g. a label alongside a trailing action)
  without wrapping children in extra markup.

  **Components affected**:
  - `ComboboxItem`

## 0.31.6

### Patch Changes

- [#1516](https://github.com/utilitywarehouse/hearth/pull/1516) [`844f463`](https://github.com/utilitywarehouse/hearth/commit/844f4635d1bb30939e1512ae335925176a4b8c80) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Add piggy-pink-400

## 0.31.5

### Patch Changes

- [#1511](https://github.com/utilitywarehouse/hearth/pull/1511) [`44c6f7d`](https://github.com/utilitywarehouse/hearth/commit/44c6f7d4f6a9fe8b34d0f27880617e5fc405411e) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Add back in piggy-pink-0 and piggy-pink-100 tokens

## 0.31.4

### Patch Changes

- [#1508](https://github.com/utilitywarehouse/hearth/pull/1508) [`1973e69`](https://github.com/utilitywarehouse/hearth/commit/1973e69ab15b5ed9c0dd17cb5069e1c926924605) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Button` and `IconButton` lost all styling when `asChild` was used with the `emphasis` variant

  Using `asChild` together with `variant="emphasis"` rendered the slotted
  element with no classes, ARIA attributes, or event handlers at all, leaving it
  completely unstyled and non-functional.

  **Components affected**:
  - `Button`
  - `IconButton`

  **Developer changes**:

  No action required. `asChild` and `variant="emphasis"` can now be combined as
  expected.

- [#1508](https://github.com/utilitywarehouse/hearth/pull/1508) [`1973e69`](https://github.com/utilitywarehouse/hearth/commit/1973e69ab15b5ed9c0dd17cb5069e1c926924605) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Emphasis `Button` styles on hover

## 0.31.3

### Patch Changes

- [#1487](https://github.com/utilitywarehouse/hearth/pull/1487) [`e154ad6`](https://github.com/utilitywarehouse/hearth/commit/e154ad63cd52e0985962368db5d3d6c3671d6e9a) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Add missing colour, border radius, line height and space tokens

## 0.31.2

### Patch Changes

- [#1448](https://github.com/utilitywarehouse/hearth/pull/1448) [`3ee6250`](https://github.com/utilitywarehouse/hearth/commit/3ee62505c243c1cebed3d44cb3e349517eb13dd4) Thanks [@jordmccord](https://github.com/jordmccord)! - 🧹 [HOUSEKEEPING]: Strengthen Claude Code skill trigger reliability

  The `hearth-react` and `hearth-react-native` Claude Code skills used
  descriptive trigger language ("use this implicitly", "do not wait for
  explicit mention"), which made them easy to skip in favour of more
  specifically-scoped, hard-gated skills such as `figma-design-to-code`. The
  skill description and a new mandatory "when to use" section now use
  gate-style language and anchor the trigger to concrete moments: writing or
  editing a file that imports the package, adapting Figma `get_design_context`
  reference output, and delegating component research to a subagent.

  No runtime behaviour changes for consumers of either package.

## 0.31.1

### Patch Changes

- [#1422](https://github.com/utilitywarehouse/hearth/pull/1422) [`f3edf91`](https://github.com/utilitywarehouse/hearth/commit/f3edf918524d7fd45cdde3d20a524a89c1d7244b) Thanks [@robphoenix](https://github.com/robphoenix)! - 📦 [DEPS]: Upgrade TypeScript to 6.0.3

  Updated TypeScript from 5.x to 6.0.3 across the monorepo, and cleaned up
  compiler options deprecated since TypeScript 5.0 (`ignoreDeprecations`,
  `noImplicitUseStrict`, `noStrictGenericChecks`) and 6.0 (`moduleResolution:
node`, `baseUrl` as a module resolution root).

  **Developer changes**:

  No changes required. Published output (JS bundles and `.d.ts` declarations) is
  unaffected — this is a devDependency and tooling upgrade only.

- Updated dependencies [[`f3edf91`](https://github.com/utilitywarehouse/hearth/commit/f3edf918524d7fd45cdde3d20a524a89c1d7244b)]:
  - @utilitywarehouse/hearth-react-icons@0.8.7

## 0.31.0

### Minor Changes

- [#1370](https://github.com/utilitywarehouse/hearth/pull/1370) [`2b60a81`](https://github.com/utilitywarehouse/hearth/commit/2b60a818022068d957aefef65cb112a79a5166ef) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `SegmentedControl` component for switching between alternative views

  A new `SegmentedControl` compound component is now available. Use it to switch
  between alternative views of closely related content — distinct from `Tabs`
  (navigation) and `Switch` (settings).

  **Components affected**:

  - `SegmentedControl`
  - `SegmentedControlOption`

  **Developer changes**:

  ```tsx
  import { SegmentedControl, SegmentedControlOption } from '@utilitywarehouse/hearth-react';
  import { GasSmallIcon, ElectricitySmallIcon } from '@utilitywarehouse/hearth-react-icons';

  <SegmentedControl defaultValue={['gas']} size="sm">
    <SegmentedControlOption value="gas" label="Gas" icon={<GasSmallIcon />} />
    <SegmentedControlOption
      value="electricity"
      label="Electricity"
      icon={<ElectricitySmallIcon />}
    />
  </SegmentedControl>;
  ```

  Two sizes are available: `sm` (32px, default) and `md` (48px). The `size` prop
  accepts a responsive value for breakpoint-specific sizing.

  Use the `icon` prop to display an icon before the label — either add icons to
  all options or none.

- [#1374](https://github.com/utilitywarehouse/hearth/pull/1374) [`ee6fdd9`](https://github.com/utilitywarehouse/hearth/commit/ee6fdd958222f155e54901a8129d6afd39fa1f4b) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Migrate `Menu` from Radix UI to Base UI.

  **Deprecations:**

  - `MenuItem: onSelect` is deprecated. Use `onClick` instead — it fires for both mouse and keyboard activation. `onSelect` continues to work with a dev-mode warning.
  - `MenuItem: textValue` is deprecated. Use `label` instead — it is used for accessibility and keyboard navigation. `textValue` continues to work with a dev-mode warning.
  - `MenuContent: forceMount` is deprecated. Use `keepMounted` instead. `forceMount` continues to work with a dev-mode warning.

  **Consumer migration prompt**

  Paste the following into an agent to update all Menu usages in your codebase:

  ```
  I'm upgrading @utilitywarehouse/hearth-react. The Menu component has migrated
  from Radix UI to Base UI internally. The following prop changes affect consumers:

  RENAMED (deprecated — old name still works but logs a dev-mode warning):
    - `MenuItem: onSelect` → `onClick`: Base UI uses standard React onClick for
      both mouse and keyboard activation.
    - `MenuItem: textValue` → `label`: used for keyboard text navigation and
      accessibility.
    - `MenuContent: forceMount` → `keepMounted`: aligned with Base UI's API.

  Please search this codebase for all usages of MenuItem and MenuContent imported
  from '@utilitywarehouse/hearth-react' and apply the following changes:
    - Replace every `onSelect=` on MenuItem with `onClick=`
    - Replace every `textValue=` on MenuItem with `label=`
    - Replace every `forceMount` on MenuContent with `keepMounted`

  Do not change any other logic, styling, or structure. After making changes,
  run TypeScript to confirm no type errors remain.
  ```

## 0.30.3

### Patch Changes

- [#1352](https://github.com/utilitywarehouse/hearth/pull/1352) [`e067ce8`](https://github.com/utilitywarehouse/hearth/commit/e067ce82c3d9226becd663a671ea845b001297c5) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add visible scrollbar to `Modal`

  This change ensures there is a visible scrollbar on `Modal` content when it is
  longer than the available viewport height. This improves usability and
  accessibility.

## 0.30.2

### Patch Changes

- [#1347](https://github.com/utilitywarehouse/hearth/pull/1347) [`ddf92fc`](https://github.com/utilitywarehouse/hearth/commit/ddf92fccf8e5c5e20ca9a318311c9ba6a26947ac) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: `BodyText` `xl` size (20px / 28px line-height)

  The `xl` size is now available on the `BodyText` component, making `Body Text XL` and `Body Text XL SemiBold` (`size="xl" weight="semibold"`) usable in
  React.

  **Developer changes**:

  No migration required. Use the new size alongside the existing `weight` prop:

  ```tsx
  <BodyText size="xl">Body Text XL</BodyText>
  <BodyText size="xl" weight="semibold">Body Text XL SemiBold</BodyText>
  ```

  The `xl` size is fully responsive:

  ```tsx
  <BodyText size={{ mobile: 'lg', desktop: 'xl' }}>Responsive</BodyText>
  ```

- [#1345](https://github.com/utilitywarehouse/hearth/pull/1345) [`fea4e6f`](https://github.com/utilitywarehouse/hearth/commit/fea4e6fd110e2a44e0762fd3f05deaef86e9eff0) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `ToggleButton` component

  A new standalone `ToggleButton` component is now available for use with
  `ToggleGroup`. Unlike `ToggleButtonCard`, `ToggleButton` is just the button
  itself — it has no card wrapper — making it suitable for layouts where the
  toggle controls need to live inside a custom container, such as a tariff
  comparison table.

  `ToggleButtonCard` has been updated to use `ToggleButton` internally, so its
  visual appearance and behaviour are unchanged.

  **Developer changes**:

  ```tsx
  import { ToggleButton, ToggleGroup } from '@utilitywarehouse/hearth-react';

  <ToggleGroup type="single" gap="200">
    <ToggleButton value="fixed">Select plan</ToggleButton>
    <ToggleButton value="variable">Select plan</ToggleButton>
  </ToggleGroup>;
  ```

  No changes are required if you are already using `ToggleButtonCard`.

## 0.30.1

### Patch Changes

- [#1341](https://github.com/utilitywarehouse/hearth/pull/1341) [`2165fd8`](https://github.com/utilitywarehouse/hearth/commit/2165fd820cc879fe169df878944b41e337a06c89) Thanks [@robphoenix](https://github.com/robphoenix)! - 🧹 [HOUSEKEEPING]: Make all packages public

- Updated dependencies [[`2165fd8`](https://github.com/utilitywarehouse/hearth/commit/2165fd820cc879fe169df878944b41e337a06c89)]:
  - @utilitywarehouse/hearth-css-reset@0.1.5
  - @utilitywarehouse/hearth-fonts@0.1.1
  - @utilitywarehouse/hearth-react-icons@0.8.4

## 0.30.0

### Minor Changes

- [#1336](https://github.com/utilitywarehouse/hearth/pull/1336) [`7130a94`](https://github.com/utilitywarehouse/hearth/commit/7130a9470b38ec70b553aabb4d3ab46dbba188a1) Thanks [@robphoenix](https://github.com/robphoenix)! - 💔 [BREAKING_CHANGE]: Remove pruned design tokens and the CSS classes that use them

  # Breaking Changes: Removed CSS Classes and Tokens

  ## Removed CSS Classes

  ### Border Radius

  | Class            | Token Used             |
  | ---------------- | ---------------------- |
  | `.h-r-radius-lg` | `--h-border-radius-lg` |

  ### Font Weight

  | Class           | Token Used              |
  | --------------- | ----------------------- |
  | `.h-r-fw-heavy` | `--h-font-weight-heavy` |

  ### Gap

  | Class                  | Token Used       |
  | ---------------------- | ---------------- |
  | `.h-r-gap-1000`        | `--h-space-1000` |
  | `.h-r-row-gap-1000`    | `--h-space-1000` |
  | `.h-r-column-gap-1000` | `--h-space-1000` |

  ### Margin

  | Class          | Token Used       |
  | -------------- | ---------------- |
  | `.h-r-m-1000`  | `--h-space-1000` |
  | `.h-r-mx-1000` | `--h-space-1000` |
  | `.h-r-my-1000` | `--h-space-1000` |
  | `.h-r-mt-1000` | `--h-space-1000` |
  | `.h-r-mr-1000` | `--h-space-1000` |
  | `.h-r-mb-1000` | `--h-space-1000` |
  | `.h-r-ml-1000` | `--h-space-1000` |

  ### Padding

  | Class          | Token Used       |
  | -------------- | ---------------- |
  | `.h-r-p-1000`  | `--h-space-1000` |
  | `.h-r-px-1000` | `--h-space-1000` |
  | `.h-r-py-1000` | `--h-space-1000` |
  | `.h-r-pt-1000` | `--h-space-1000` |
  | `.h-r-pr-1000` | `--h-space-1000` |
  | `.h-r-pb-1000` | `--h-space-1000` |
  | `.h-r-pl-1000` | `--h-space-1000` |

  ### Position

  | Class              | Token Used       |
  | ------------------ | ---------------- |
  | `.h-r-inset-1000`  | `--h-space-1000` |
  | `.h-r-top-1000`    | `--h-space-1000` |
  | `.h-r-right-1000`  | `--h-space-1000` |
  | `.h-r-bottom-1000` | `--h-space-1000` |
  | `.h-r-left-1000`   | `--h-space-1000` |

### Patch Changes

- Updated dependencies [[`79fa79d`](https://github.com/utilitywarehouse/hearth/commit/79fa79d029dbd493ee5149f5013b5b152c6e55de)]:
  - @utilitywarehouse/hearth-fonts@0.1.0

## 0.29.9

### Patch Changes

- [#1334](https://github.com/utilitywarehouse/hearth/pull/1334) [`7808f9d`](https://github.com/utilitywarehouse/hearth/commit/7808f9df12b33d28b399c885ba71531969ecbc08) Thanks [@robphoenix](https://github.com/robphoenix)! - 🧹 [HOUSEKEEPING]: Regenerate fixed llms docs

## 0.29.8

### Patch Changes

- [#1331](https://github.com/utilitywarehouse/hearth/pull/1331) [`2cd55ea`](https://github.com/utilitywarehouse/hearth/commit/2cd55eaa143079d46eed2130629c7f5b6576e4f9) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Accept token values in the `borderWidth` prop

## 0.29.7

### Patch Changes

- [#1321](https://github.com/utilitywarehouse/hearth/pull/1321) [`da5a25f`](https://github.com/utilitywarehouse/hearth/commit/da5a25fdc3bafbf38f7db9cd4014e0607ce3a29d) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Undefined variant styles when `Table` is a child of `Card`

## 0.29.6

### Patch Changes

- [#1316](https://github.com/utilitywarehouse/hearth/pull/1316) [`179fa89`](https://github.com/utilitywarehouse/hearth/commit/179fa8971bc87a08cbac53478e0ff679031a6411) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Improve Typography documentation

## 0.29.5

### Patch Changes

- [#1310](https://github.com/utilitywarehouse/hearth/pull/1310) [`e84d2f0`](https://github.com/utilitywarehouse/hearth/commit/e84d2f088e235e1e07e503fa4ca8cdd3798a99d2) Thanks [@robphoenix](https://github.com/robphoenix)! - 🧹 [HOUSEKEEPING]: Update token usage for `Divider`

## 0.29.4

### Patch Changes

- [#1304](https://github.com/utilitywarehouse/hearth/pull/1304) [`9e9d150`](https://github.com/utilitywarehouse/hearth/commit/9e9d150a3fdfeef8bd443553121e429b1d515373) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `init-ai` script adds h1 headings to markdown config files

  The comment block appended by `npx @utilitywarehouse/hearth-react init-ai` used
  `#`-prefixed lines, which render as h1 headings in any Markdown renderer. The
  comments are now written as HTML comments (`<!-- ... -->`) so they remain
  invisible in rendered output.

- [#1303](https://github.com/utilitywarehouse/hearth/pull/1303) [`2aaa51e`](https://github.com/utilitywarehouse/hearth/commit/2aaa51e4cd77696e62f2b6cf373429e4c31fcb7a) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `shadowColor` prop to `HighlightBanner` component

## 0.29.3

### Patch Changes

- [#1297](https://github.com/utilitywarehouse/hearth/pull/1297) [`e13a1d1`](https://github.com/utilitywarehouse/hearth/commit/e13a1d1369801e65ef7e7a7b9b7c85fc4f5368c5) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `init-ai` script resolves correct skill path in monorepos

  In monorepos where `@utilitywarehouse/hearth-react` is hoisted to the root
  `node_modules`, the `init-ai` script was writing an incorrect local path to AI
  assistant config files.

  The script now walks up the directory tree from the project root to find where
  the package is actually installed, and writes a path relative to the project
  root. The SKILL.md documentation has also been updated to guide agents to
  resolve the package location at runtime rather than assuming a fixed relative
  path.

  **Developer changes**:

  No changes required. Re-run `npx @utilitywarehouse/hearth-react init-ai` to
  update your config file with the correct path if you previously ran it from
  within a monorepo app.

- [#1300](https://github.com/utilitywarehouse/hearth/pull/1300) [`53a14a8`](https://github.com/utilitywarehouse/hearth/commit/53a14a8469b7b6d0a5cc1db3adc844084187d8f8) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Move `data-testid` to the outer element in `ToggleGroup`

  `data-testid` was being applied to the inner `ToggleGroupPrimitive.Root` rather
  than the outer `Flex` wrapper, inconsistent with how other components expose
  their test IDs.

## 0.29.2

### Patch Changes

- [#1293](https://github.com/utilitywarehouse/hearth/pull/1293) [`e33a808`](https://github.com/utilitywarehouse/hearth/commit/e33a80837453dba6bb849c8fd62fefe4dcb11d3d) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Reinstate `Combobox` props previously removed
  - `autoHighlight`
  - `onItemHighlighted`

## 0.29.1

### Patch Changes

- [#1291](https://github.com/utilitywarehouse/hearth/pull/1291) [`54b36e9`](https://github.com/utilitywarehouse/hearth/commit/54b36e935de82a1cbf9551cbfb725cbe008b0f3c) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: convert script to ESM syntax

## 0.29.0

### Minor Changes

- [#1289](https://github.com/utilitywarehouse/hearth/pull/1289) [`f2cd720`](https://github.com/utilitywarehouse/hearth/commit/f2cd7207bff7b183f70e831e900133615c4bba39) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Include AI agents docs in package

  This change includes documentation for AI agents in the
  `@utilitywarehouse/hearth-react` package. This documentation provides markdown
  files that can be referenced be AI agents to give coding assistants deep
  knowledge of the component library.

- [#1287](https://github.com/utilitywarehouse/hearth/pull/1287) [`6aced2f`](https://github.com/utilitywarehouse/hearth/commit/6aced2f26417d5728593821627609b4ff04acedc) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `hearth-react` agentic skill

  This release includes a new agentic skill file for
  `@utilitywarehouse/hearth-react`, which provides AI coding assistants with deep
  knowledge of the component library. The skill covers component APIs, usage
  patterns, design tokens, accessibility requirements, common mistakes, and
  migration guidance. It can be easily set up with a single command or manually
  added to your AI tool's config file. Upgrading the package will automatically
  update the skill to keep it current.

  ## AI Assistant Setup

  `@utilitywarehouse/hearth-react` ships with an AI skill file that gives your
  coding assistant deep knowledge of the component library — including component
  APIs, usage patterns, design tokens, and best practices.

  ## Setup

  After installing the package, run the init command to wire it up for your AI tool:

  ```bash
  npx @utilitywarehouse/hearth-react init-ai
  ```

  This detects your AI tool's config file and adds the skill reference automatically.

  ### Manual setup

  If you prefer to add it yourself, append the appropriate line to your project's AI config file:

  | Tool                  | Config file                       | Line to add                                                                                |
  | --------------------- | --------------------------------- | ------------------------------------------------------------------------------------------ |
  | Claude Code           | `CLAUDE.md`                       | `@node_modules/@utilitywarehouse/hearth-react/SKILL.md`                                    |
  | Cursor                | `.cursorrules`                    | `@node_modules/@utilitywarehouse/hearth-react/SKILL.md`                                    |
  | Windsurf              | `.windsurfrules`                  | `@node_modules/@utilitywarehouse/hearth-react/SKILL.md`                                    |
  | Codex / OpenAI agents | `AGENTS.md`                       | `See node_modules/@utilitywarehouse/hearth-react/SKILL.md for component usage guidelines.` |
  | GitHub Copilot        | `.github/copilot-instructions.md` | `See node_modules/@utilitywarehouse/hearth-react/SKILL.md for component usage guidelines.` |
  | Cline / Roo           | `.clinerules`                     | `@node_modules/@utilitywarehouse/hearth-react/SKILL.md`                                    |

  ## What the skill covers
  - Component inventory and when to use each one
  - Props, variants, and composition patterns
  - Design token usage and theming
  - Accessibility requirements and patterns
  - Common mistakes and anti-patterns
  - Migration guidance between versions

  ## Keeping it up to date

  The skill file is versioned with the package — upgrading
  `@utilitywarehouse/hearth-react` automatically updates the skill. No changes
  needed to your config file after the initial setup.

## 0.28.7

### Patch Changes

- [#1259](https://github.com/utilitywarehouse/hearth/pull/1259) [`782d1e6`](https://github.com/utilitywarehouse/hearth/commit/782d1e6bac63b706aafc537d88433d3f0cd468d4) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Update tokens

## 0.28.6

### Patch Changes

- [#1238](https://github.com/utilitywarehouse/hearth/pull/1238) [`4514f71`](https://github.com/utilitywarehouse/hearth/commit/4514f7123c41d0270ac48ae856a5755240c041b1) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `CurrencyInput` `defaultValue` prop renders empty input

  `CurrencyInput` ignored the `defaultValue` prop because the component always
  set a controlled `value` on the underlying input, causing uncontrolled usage
  with `defaultValue` to render an empty field instead of the provided initial
  value.

- [#1239](https://github.com/utilitywarehouse/hearth/pull/1239) [`eac44c4`](https://github.com/utilitywarehouse/hearth/commit/eac44c4c65c56f4579cee2b1f4cfab387c91f146) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Linear `ProgressBar` width when parent `Flex` has no explicit width

## 0.28.5

### Patch Changes

- [#1202](https://github.com/utilitywarehouse/hearth/pull/1202) [`9303f88`](https://github.com/utilitywarehouse/hearth/commit/9303f88ee85d9bf9b23af15f2a8b0e5ab61e01c0) Thanks [@robphoenix](https://github.com/robphoenix)! - 🧹 [HOUSEKEEPING]: Build update; insert 'use client' directive

## 0.28.4

### Patch Changes

- [#1207](https://github.com/utilitywarehouse/hearth/pull/1207) [`b10d0d0`](https://github.com/utilitywarehouse/hearth/commit/b10d0d0e2352666646a1d324e7145e414d25dfc2) Thanks [@robphoenix](https://github.com/robphoenix)! - 🧹 [HOUSEKEEPING]: Improve build pipeline

  CI was failing as it did not have the memory heap to build the react and
  react-icons packages. Generation of declarations has been passed to tsc, while
  tsup now only bundles the code.

- [#1207](https://github.com/utilitywarehouse/hearth/pull/1207) [`b10d0d0`](https://github.com/utilitywarehouse/hearth/commit/b10d0d0e2352666646a1d324e7145e414d25dfc2) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Deprecate incorrectly named `wrap` prop

  The `TextWrap` prop was incorrectly named `wrap` in the `Text` component. This
  patch deprecates the `wrap` prop and introduces the correctly named `textWrap`
  prop. The `wrap` prop will be removed in a future major version.

  ```diff
  - <BodyText wrap="pretty">...</BodyText>
  + <BodyText textWrap="pretty">...</BodyText>
  ```

  ## Components Affected
  - `Heading`
  - `BodyText`
  - `DetailText`
  - `Em`
  - `Strong`

- Updated dependencies [[`b10d0d0`](https://github.com/utilitywarehouse/hearth/commit/b10d0d0e2352666646a1d324e7145e414d25dfc2)]:
  - @utilitywarehouse/hearth-react-icons@0.8.2

## 0.28.3

### Patch Changes

- [#1204](https://github.com/utilitywarehouse/hearth/pull/1204) [`d4fb990`](https://github.com/utilitywarehouse/hearth/commit/d4fb990830dec551be624615f1860995f9706e95) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add default `data-testid` attributes to all components

  All components now render with a default `data-testid` attribute using the
  pattern `h-ComponentName` (e.g. `data-testid="h-Spinner"`), making it easier
  to target Hearth components in automated tests without relying on class names
  or other selectors.

  The default value can be overridden by passing your own `data-testid` prop:

  ```tsx
  <Spinner data-testid="my-custom-spinner" />
  ```

  **Developer changes**:

  No changes required. The test IDs are added automatically and are fully
  backward-compatible.

## 0.28.2

### Patch Changes

- [#1192](https://github.com/utilitywarehouse/hearth/pull/1192) [`a74bf02`](https://github.com/utilitywarehouse/hearth/commit/a74bf02c58c12e1b42351e0d7f8e3e79ea0acbd6) Thanks [@robphoenix](https://github.com/robphoenix)! - 🧹 [HOUSEKEEPING]: Fix missing dependencies

## 0.28.1

### Patch Changes

- [#1185](https://github.com/utilitywarehouse/hearth/pull/1185) [`7393005`](https://github.com/utilitywarehouse/hearth/commit/73930057f6aceb8c46e8ed0ccc9e05bbe2c5e230) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `forceMount` support for `AccordionContent` and `MenuContent`

  When `forceMount` is set, content remains in the DOM at all times — making it
  indexable by search engine crawlers — while still being hidden from view and the
  accessibility tree when closed.

  **Components affected**:
  - `AccordionContent`
  - `MenuContent`

  **Developer changes**:

  No changes required. Pass `forceMount` to opt in:

  ```tsx
  <Accordion>
    <AccordionItem value="item-1">
      <AccordionTrigger>Trigger</AccordionTrigger>
      <AccordionContent forceMount>Content</AccordionContent>
    </AccordionItem>
  </Accordion>
  ```

  ```tsx
  <Menu>
    <MenuTrigger>
      <Button>Open</Button>
    </MenuTrigger>
    <MenuContent forceMount>
      <MenuItem>Item</MenuItem>
    </MenuContent>
  </Menu>
  ```

## 0.28.0

### Minor Changes

- [#1178](https://github.com/utilitywarehouse/hearth/pull/1178) [`7452b83`](https://github.com/utilitywarehouse/hearth/commit/7452b83d5e3860f35fdf328825991f5e3e793aef) Thanks [@robphoenix](https://github.com/robphoenix)! - 💔 [BREAKING CHANGE]: `validationPlacement` prop removed from `DateInput`

  This prop has been removed from the public API as it should not have been
  exposed in the first place.

  **Developer changes**:

  Remove any `validationPlacement` usage from `DateInput`:

  ```diff
  - <DateInput validationPlacement="bottom" ... />
  + <DateInput ... />
  ```

### Patch Changes

- [#1174](https://github.com/utilitywarehouse/hearth/pull/1174) [`bc13e50`](https://github.com/utilitywarehouse/hearth/commit/bc13e50880eaaaddfeb8d44654cffb566927f832) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `DatePickerTrigger` ref not forwarded to underlying button element

- [#1179](https://github.com/utilitywarehouse/hearth/pull/1179) [`d9b40f6`](https://github.com/utilitywarehouse/hearth/commit/d9b40f61133e5b4b2946ea83eda7358f90f5f201) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Do not display the open icon in `AlertLink` as it clashes with the default icon

  This change also removes the `hideOpenIcon` prop from `AlertLink` as it is no
  longer needed.

## 0.27.14

### Patch Changes

- [#1171](https://github.com/utilitywarehouse/hearth/pull/1171) [`2afd1bb`](https://github.com/utilitywarehouse/hearth/commit/2afd1bb3bba60e20be9c0f8edc2c35ac8c418002) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `ExpandableCard` component

  ```tsx
  <ExpandableCard
    heading="Heading"
    helperText="Helper text"
    leadingIcon={<SettingsMediumIcon aria-hidden />}
  >
    <BodyText size="md">
      This is the expandable content area. It can contain any content you need to show when the card
      is expanded.
    </BodyText>
  </ExpandableCard>
  ```

## 0.27.13

### Patch Changes

- [#1166](https://github.com/utilitywarehouse/hearth/pull/1166) [`722f4d7`](https://github.com/utilitywarehouse/hearth/commit/722f4d7f0acff331c78959457d4715046c4676b0) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `textAlign` prop to `TableCell` & `TableHeaderCell` components

- Updated dependencies [[`e4167f2`](https://github.com/utilitywarehouse/hearth/commit/e4167f27325dacc0cbc1feae456697387162aa77)]:
  - @utilitywarehouse/hearth-react-icons@0.8.1

## 0.27.12

### Patch Changes

- [#1162](https://github.com/utilitywarehouse/hearth/pull/1162) [`506088e`](https://github.com/utilitywarehouse/hearth/commit/506088ef414c0caee57597c5e688dd5cba8afde0) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Modal` position in Safari

  The `Modal` was pushed down beyond the visible scroll area due to redundant CSS
  positioning.

## 0.27.11

### Patch Changes

- [#1157](https://github.com/utilitywarehouse/hearth/pull/1157) [`5874c4b`](https://github.com/utilitywarehouse/hearth/commit/5874c4b1ced9963d1adef92811c4ac4ac4e7541e) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Modal` close button inaccessible on mobile when browser UI bars are visible

  The modal max height on mobile was calculated using `100vh`, which does not
  account for the browser's dynamic UI elements such as the address bar. This
  could cause the modal to overflow the visible area, pushing the close button
  out of reach.

  The calculation now uses `100dvh` (dynamic viewport height), which correctly
  accounts for browser UI bars. A `100vh`-based fallback is included for older
  browsers that don't support `dvh`.

## 0.27.10

### Patch Changes

- [#1151](https://github.com/utilitywarehouse/hearth/pull/1151) [`69532ae`](https://github.com/utilitywarehouse/hearth/commit/69532ae430f863964b12fc576ea901198c61680d) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Fix `Radio` indicator getting squashed when label text is long

## 0.27.9

### Patch Changes

- [#1148](https://github.com/utilitywarehouse/hearth/pull/1148) [`e392c18`](https://github.com/utilitywarehouse/hearth/commit/e392c18a3df206e3b5b1365450c0bf2b8a9a139b) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Modal` hidden on Safari and in React Native webviews

- [#1146](https://github.com/utilitywarehouse/hearth/pull/1146) [`43b56bb`](https://github.com/utilitywarehouse/hearth/commit/43b56bb66138ba3e7d2d28fdd19b6d3b3ea03839) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Prevent `ToggleButtonCard` hover background from triggering when hovering over interactive content inside the card

## 0.27.8

### Patch Changes

- [#1141](https://github.com/utilitywarehouse/hearth/pull/1141) [`0e6e15e`](https://github.com/utilitywarehouse/hearth/commit/0e6e15ec5908e04044498dcebd1d70d7ea2710fd) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add fallback fonts to `BodyText`, `DetailText`, and `Heading` components

  Add system font fallbacks to the `font-family` declarations so text renders
  correctly when custom fonts have not yet loaded or are unavailable.

  **Components affected**:
  - `BodyText`
  - `DetailText`
  - `Heading`

  **Developer changes**:

  No changes required. The fallback fonts are applied automatically.

- [#1137](https://github.com/utilitywarehouse/hearth/pull/1137) [`782dbba`](https://github.com/utilitywarehouse/hearth/commit/782dbbaa5bfa89cd450b934653e094c2e0e9fb1c) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Modal aria description

  Modal no longer sets `aria-describedby` when no description is provided. [Radix UI docs](https://www.radix-ui.com/primitives/docs/components/dialog#description)

## 0.27.7

### Patch Changes

- [#1105](https://github.com/utilitywarehouse/hearth/pull/1105) [`557e3c9`](https://github.com/utilitywarehouse/hearth/commit/557e3c90f9a43d8cde6a56c503051ed4a49645dd) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `Tooltip` component

  ```tsx
  import { Tooltip } from '@utilitywarehouse/hearth-react';
  import { InfoSmallIcon } from '@utilitywarehouse/hearth-react-icons';

  <Tooltip description="Helpful information">
    <UnstyledIconButton label="further information">
      <InfoSmallIcon />
    </UnstyledIconButton>
  </Tooltip>;
  ```

- [#1105](https://github.com/utilitywarehouse/hearth/pull/1105) [`557e3c9`](https://github.com/utilitywarehouse/hearth/commit/557e3c90f9a43d8cde6a56c503051ed4a49645dd) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `HearthProvider` component

  This component provides the necessary context for all Hearth components. It
  should be used at the root of your application to ensure that all components
  have access to the required context.

  Currently it provides context for the `Tooltip` component, but it may also
  include other providers in the future, so it is recommended to use
  `HearthProvider` instead of individual providers like `TooltipProvider`.

  ```tsx
  import { HearthProvider } from '@utilitywarehouse/hearth-react';

  function App({ children }) {
    return <HearthProvider>{children}</HearthProvider>;
  }
  ```

- [#1131](https://github.com/utilitywarehouse/hearth/pull/1131) [`e0441b8`](https://github.com/utilitywarehouse/hearth/commit/e0441b88607ce2ebd2fc2c78889f730a96a5f25c) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Render only valid `CardActions` children

  We were rendering a `li` element for `null` children of `CardActions`, so we now
  filter out any invalid children before rendering. This should prevent any
  unexpected elements from being rendered in the DOM and ensure that only valid
  `CardActions` children are displayed.

## 0.27.6

### Patch Changes

- [#1126](https://github.com/utilitywarehouse/hearth/pull/1126) [`fb275b6`](https://github.com/utilitywarehouse/hearth/commit/fb275b639400fa9b94386398eed09b4bf89c6c97) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [BUG]: Fix `InlineLink` inverted visited color

## 0.27.5

### Patch Changes

- [#1125](https://github.com/utilitywarehouse/hearth/pull/1125) [`f1b992a`](https://github.com/utilitywarehouse/hearth/commit/f1b992a0923814dbfa3c045320366e9a87c1018a) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Long `Modal` content scrolling

  This change ensures that when the content of a `Modal` exceeds the viewport
  height, it becomes scrollable, allowing users to access all content without
  issues. For this to work correctly, the `fullScreen` prop must be set to `true`
  on the `Modal` component.

- [#1122](https://github.com/utilitywarehouse/hearth/pull/1122) [`7f4c337`](https://github.com/utilitywarehouse/hearth/commit/7f4c337e8452bc05e1e2c2c141c9e0aa2901b620) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Only render `Combobox` popup when there are contents to display

- [#1122](https://github.com/utilitywarehouse/hearth/pull/1122) [`7f4c337`](https://github.com/utilitywarehouse/hearth/commit/7f4c337e8452bc05e1e2c2c141c9e0aa2901b620) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `Combobox` status text styling

## 0.27.4

### Patch Changes

- [#1098](https://github.com/utilitywarehouse/hearth/pull/1098) [`bf4a515`](https://github.com/utilitywarehouse/hearth/commit/bf4a515ee856c3bb9b1038c610de7b7ab0917c58) Thanks [@robphoenix](https://github.com/robphoenix)! - 🧹 [HOUSEKEEPING]: Update tokens in Hearth React

- [#1102](https://github.com/utilitywarehouse/hearth/pull/1102) [`55e82ad`](https://github.com/utilitywarehouse/hearth/commit/55e82ade4afaa85af7f146f4678e7926757fb96e) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add Grid & Flex item props to `Alert`

- [#1101](https://github.com/utilitywarehouse/hearth/pull/1101) [`97db42d`](https://github.com/utilitywarehouse/hearth/commit/97db42d0282a8f336d9285e409bcb21418b90f6d) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Make `RadioGroup` direction responsive

## 0.27.3

### Patch Changes

- [#1057](https://github.com/utilitywarehouse/hearth/pull/1057) [`1daead3`](https://github.com/utilitywarehouse/hearth/commit/1daead3dd6ce9931a8c12e87e901441fa48db3cd) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `placeholder prop to `Combobox`

- [#1058](https://github.com/utilitywarehouse/hearth/pull/1058) [`532fd5f`](https://github.com/utilitywarehouse/hearth/commit/532fd5fad11b82af516085efe18ff6af8195bc30) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `loadingHeading` & `loadingDescription` to `Modal`.

  This change adds two new props, `loadingHeading` and `loadingDescription`, to
  the `Modal` component. These props allow developers to specify custom loading
  text that will be displayed when the modal is in a loading state.

  This change also deprecates the `loadingText` prop, which was previously used to
  display loading text in the modal. The new props provide more flexibility and
  allow for a clearer separation of the heading and description in the loading
  state.

  Consumers should update their code to use the new `loadingHeading` and
  `loadingDescription` props instead of the deprecated `loadingText` prop.

  ```diff
  - <Modal loadingText="Loading...">
  + <Modal loadingHeading="Loading..." loadingDescription="Please wait while we fetch the data.">
  ```

## 0.27.2

### Patch Changes

- [#1052](https://github.com/utilitywarehouse/hearth/pull/1052) [`9d203e3`](https://github.com/utilitywarehouse/hearth/commit/9d203e3f9beddcd931bfe13a354f9b39e0fe547c) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Remove inconsistent animation override

- [#1054](https://github.com/utilitywarehouse/hearth/pull/1054) [`ffa4f3b`](https://github.com/utilitywarehouse/hearth/commit/ffa4f3b401a83e965bad5799226f9b68badde70d) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Modal heading alignment

## 0.27.1

### Patch Changes

- [#1032](https://github.com/utilitywarehouse/hearth/pull/1032) [`c7e9c9c`](https://github.com/utilitywarehouse/hearth/commit/c7e9c9cd34778f3c5fc0e1ae03fb6a68247e6a3d) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `data-current-color` casing on `Spinner`

## 0.27.0

### Minor Changes

- [#1022](https://github.com/utilitywarehouse/hearth/pull/1022) [`8e25cde`](https://github.com/utilitywarehouse/hearth/commit/8e25cde3f25767d314b9b6a54122daed8f6cc037) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `Skeleton` components

  This update introduces the `Skeleton` components, which provide a visual
  placeholder for content that is loading. The `Skeleton` components include:
  - `Skeleton`
  - `SkeletonHeading`
  - `SkeletonBox`
  - `SkeletonBodyText`

  These are each designed to mimic the appearance of their respective content
  types while data is being fetched.

  ```tsx
  <div aria-busy={isLoading}>
    {isLoading ? (
      <Skeleton loadingTitle="storybook demo">
        <Flex direction="column" gap="100">
          <SkeletonHeading width="60%" />
          <SkeletonBodyText width="80%" lines="3" />
          <SkeletonBox width="100%" height="200px" />
          <SkeletonBox width="64px" height="64px" borderRadius="full" />
        </Flex>
      </Skeleton>
    ) : (

      {...}

    )}
  </div>
  ```

## 0.26.0

### Minor Changes

- [#993](https://github.com/utilitywarehouse/hearth/pull/993) [`2bb6ae7`](https://github.com/utilitywarehouse/hearth/commit/2bb6ae7a530762968aa0b2d82b43cc06134614c8) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `CardAccordion` component

  `CardAccordion` breaks a form journey into multiple collapsible cards, allowing
  users to progress step-by-step on a single page while keeping previously
  completed steps visible and editable. Each card represents one logical step in
  the journey. As the user progresses, completed cards collapse into a summary
  view while the next card expands.

  ```tsx
  <CardAccordion>
    <CardAccordionItem value="step-1" title="Step 1: Personal details">
      ...
      <CardAccordionFooter>
        <CardAccordionButton action="next" />
      </CardAccordionFooter>
    </CardAccordionItem>
    <CardAccordionItem value="step-2" title="Step 2: Address details">
      ...
      <CardAccordionFooter>
        <CardAccordionButton action="previous" />
        <CardAccordionButton action="next" />
      </CardAccordionFooter>
    </CardAccordionItem>
    <CardAccordionItem value="step-3" title="Step 3: Payment details">
      ...
      <CardAccordionFooter>
        <CardAccordionButton action="previous" />
      </CardAccordionFooter>
    </CardAccordionItem>
  </CardAccordion>
  ```

### Patch Changes

- [#1017](https://github.com/utilitywarehouse/hearth/pull/1017) [`747dd78`](https://github.com/utilitywarehouse/hearth/commit/747dd780862512aab53f7bdf89a8a389926f2e6a) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Ensure `style` prop is passed to `DescriptionList`

- [#1017](https://github.com/utilitywarehouse/hearth/pull/1017) [`747dd78`](https://github.com/utilitywarehouse/hearth/commit/747dd780862512aab53f7bdf89a8a389926f2e6a) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `width`, `minWidth`, and `maxWidth` props to `DescriptionList`

## 0.25.5

### Patch Changes

- [#1004](https://github.com/utilitywarehouse/hearth/pull/1004) [`0585a9f`](https://github.com/utilitywarehouse/hearth/commit/0585a9f2a779692f60d1fc26bfa0fe235e5dacf6) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add today indicator

  This change adds a visual indicator for the current day. It can be disabled
  with the `disableTodayIndicator` prop.

## 0.25.4

### Patch Changes

- [#996](https://github.com/utilitywarehouse/hearth/pull/996) [`eb8ab7a`](https://github.com/utilitywarehouse/hearth/commit/eb8ab7a652b963b61b36b458843c40c32506d1dc) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `order` prop

  ## Affected Components
  - `Box`
  - `Flex`
  - `Grid`

- [#997](https://github.com/utilitywarehouse/hearth/pull/997) [`13d30b6`](https://github.com/utilitywarehouse/hearth/commit/13d30b69dcd717f4c364d431fb9097bb06f360bc) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Modal description text alignment

- [#1002](https://github.com/utilitywarehouse/hearth/pull/1002) [`7f05ed8`](https://github.com/utilitywarehouse/hearth/commit/7f05ed811e7faa0572f5964faaec07bb03aa7aac) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Broken layout on `Alert` when only children rendered as content

- [#1001](https://github.com/utilitywarehouse/hearth/pull/1001) [`ddc21c0`](https://github.com/utilitywarehouse/hearth/commit/ddc21c06565e739be31bc2007ce6f1e656ad8bcf) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: incorrect casing for data-attribute on `Alert`

- [#999](https://github.com/utilitywarehouse/hearth/pull/999) [`8093f0a`](https://github.com/utilitywarehouse/hearth/commit/8093f0aefca8b1677f80e48470569a6b0fc11ff8) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Set `pointer-events: auto` on `Combobox`

  This fixes an issue when using `Combobox` with `Modal` where it would not be
  possible to click on the `Combobox` options when the `Modal` is open. This is
  because `Modal` sets `pointer-events: none` on all elements outside of the
  `Modal` to prevent interaction with them, but this also affects the `Combobox`
  options.

- [#1000](https://github.com/utilitywarehouse/hearth/pull/1000) [`61d834a`](https://github.com/utilitywarehouse/hearth/commit/61d834a91959088dd187abc6a31d8e4655030f32) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `direction` prop to `SectionHeader`

- [#995](https://github.com/utilitywarehouse/hearth/pull/995) [`f09ef6c`](https://github.com/utilitywarehouse/hearth/commit/f09ef6c165f312c958bfa1ce189b19c412c4c0c8) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `alignSelf` prop

  ## Affected Components
  - `Box`
  - `Flex`
  - `Grid`

## 0.25.3

### Patch Changes

- [#984](https://github.com/utilitywarehouse/hearth/pull/984) [`8973336`](https://github.com/utilitywarehouse/hearth/commit/89733367c0675953cf189b6986a4c4630fb4a309) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `asChild` prop to link based components for better integration with Next.js

  ## Components affected
  - `ListActionLink`
  - `ToastActionLink`
  - `ProgressStepLink`
  - `CardActionLink`

## 0.25.2

### Patch Changes

- [#976](https://github.com/utilitywarehouse/hearth/pull/976) [`548f925`](https://github.com/utilitywarehouse/hearth/commit/548f925463186ef2736570f9e23bb1228ac20373) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Reinstate `forwardRef` on all components

## 0.25.1

### Patch Changes

- [#970](https://github.com/utilitywarehouse/hearth/pull/970) [`7829fdc`](https://github.com/utilitywarehouse/hearth/commit/7829fdc8c4accab0f5e25ae121ff457681f1c94c) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `SectionHeader` margin props now applied to the container, not the heading.

- [#972](https://github.com/utilitywarehouse/hearth/pull/972) [`9914d76`](https://github.com/utilitywarehouse/hearth/commit/9914d7617603777e2dd77823fec7e4c88dee956f) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Disabled button styles

  This change ensures the following button components correctly apply disabled
  styles when the `disabled` prop is set.

  ## Components affected
  - `CardActionButton`
  - `ListActionButton`
  - `ListItemButton`

## 0.25.0

### Minor Changes

- [#964](https://github.com/utilitywarehouse/hearth/pull/964) [`c21e661`](https://github.com/utilitywarehouse/hearth/commit/c21e6610af597b9a252c64032a6ab116f084bfc1) Thanks [@robphoenix](https://github.com/robphoenix)! - 💔 [BREAKING VISUAL CHANGE]: `RadioTile` default layout change

  This change updates the default layout for `RadioTile`, when used in a row, to
  hug the content instead of filling the available space. This is a breaking
  change as it may affect existing layouts where `RadioTile` was used in a row and
  relied on the previous default behaviour of filling the available space. To
  restore the previous behaviour, you can set the `flex` prop to `1` on each `RadioTile`:

  ```diff
   <RadioGroup direction="row" label="Numbers">
  +  <RadioTile value="1" label="One" flex="1" />
  +  <RadioTile value="2" label="Two" flex="1" />
   </RadioGroup>
  ```

### Patch Changes

- [#964](https://github.com/utilitywarehouse/hearth/pull/964) [`c21e661`](https://github.com/utilitywarehouse/hearth/commit/c21e6610af597b9a252c64032a6ab116f084bfc1) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add flex item props to `RadioTile` component

  This change adds all the `flexItem` props to the `RadioTile` component to
  support better layout control when using `RadioTile` within flex containers. The
  following props have been added:
  - `flex`
  - `flexBasis`
  - `flexGrow`
  - `flexShrink`

## 0.24.19

### Patch Changes

- [#960](https://github.com/utilitywarehouse/hearth/pull/960) [`fd1b98e`](https://github.com/utilitywarehouse/hearth/commit/fd1b98e1ef3a62ca8675b316854e00d4d5a2df93) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `paddingBottomNone` prop to `CardContent`

- [#951](https://github.com/utilitywarehouse/hearth/pull/951) [`25698c1`](https://github.com/utilitywarehouse/hearth/commit/25698c112ed7f0f2b7c1f814481d00ca74561f4a) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Improve disabled `Link` styles

  The `Link` styles were being displayed when `aria-disabled` was both false &
  true. This change ensures that the correct styles are applied only when
  `aria-disabled='true'`.

- [#950](https://github.com/utilitywarehouse/hearth/pull/950) [`680d770`](https://github.com/utilitywarehouse/hearth/commit/680d7708bc85d57263837697eee01e33f574dd01) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Improve labelling of `List`

  This change ensures that the `List` component is properly labelled for assistive
  technologies, enhancing accessibility for users relying on screen readers.

  This change also updates the documentation, removing `aria-label` props on list
  items, as we are changing the guidance to not include them. This is because the
  list items are already labelled by their content, and adding an `aria-label` can
  create confusion for screen readers.

- Updated dependencies [[`25698c1`](https://github.com/utilitywarehouse/hearth/commit/25698c112ed7f0f2b7c1f814481d00ca74561f4a)]:
  - @utilitywarehouse/hearth-css-reset@0.1.4

## 0.24.18

### Patch Changes

- [#945](https://github.com/utilitywarehouse/hearth/pull/945) [`34404fe`](https://github.com/utilitywarehouse/hearth/commit/34404feec4fda152f1670be5f6ac23bc442359b1) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Pass refs to `ListItem*` components

  ## Components affected
  - `ListItem`
  - `ListItemContent`
  - `ListItemButton`
  - `ListItemLink`
  - `BodyText`
  - `Flex`

- [#942](https://github.com/utilitywarehouse/hearth/pull/942) [`4228cf0`](https://github.com/utilitywarehouse/hearth/commit/4228cf0a34d257f6c3e0fb76b8bfdde37ebba694) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `loading` prop to `Combobox`

- [#943](https://github.com/utilitywarehouse/hearth/pull/943) [`96c247b`](https://github.com/utilitywarehouse/hearth/commit/96c247bcc36f3190423a0c37f0d7f6ce7b436932) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Ensure refs are forwarded for `Link` & `BreadcrumbItem` components

- [#945](https://github.com/utilitywarehouse/hearth/pull/945) [`34404fe`](https://github.com/utilitywarehouse/hearth/commit/34404feec4fda152f1670be5f6ac23bc442359b1) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Better support for custom `ListItem*` trailing content

  ## Components affected
  - `ListItemContent`
  - `ListItemButton`
  - `ListItemLink`

- [#943](https://github.com/utilitywarehouse/hearth/pull/943) [`96c247b`](https://github.com/utilitywarehouse/hearth/commit/96c247bcc36f3190423a0c37f0d7f6ce7b436932) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Add missing `alignContent` prop defs to `Flex` component

- [#946](https://github.com/utilitywarehouse/hearth/pull/946) [`acacada`](https://github.com/utilitywarehouse/hearth/commit/acacadae520b026179c5e982bfa4c3760ea0a29e) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Scroll area border radius

  ## Components affected
  - `Menu`
  - `ComboBox`
  - `Select`

## 0.24.17

### Patch Changes

- [#928](https://github.com/utilitywarehouse/hearth/pull/928) [`54baa29`](https://github.com/utilitywarehouse/hearth/commit/54baa29a40a8dd109d455cc23c4ea9bdddc90ca1) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Change `List` items `helperText` type to `ReactNode`

  **Components affected**:
  - `ListItemContent`
  - `ListItemLink`
  - `ListItemButton`

- [#931](https://github.com/utilitywarehouse/hearth/pull/931) [`6b1d4ba`](https://github.com/utilitywarehouse/hearth/commit/6b1d4bade5119f5a7e9ecce567f7d290ca313007) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Include `modal` prop to change behaviour of `Menu` as needed

  **Components affected**:
  - `Menu`

  This change adds a `modal` prop to `Menu` to allow users to change the behaviour
  of the `Menu` when multiple `Menu` components are used together. When `modal` is
  set to `false`, if a user has an open `Menu` and they click on a different
  `MenuTrigger` the second `Menu` opens immediately, closing the first `Menu`
  without the need for the user to click outside of the first `Menu` to close it.

- [#929](https://github.com/utilitywarehouse/hearth/pull/929) [`2bfeeed`](https://github.com/utilitywarehouse/hearth/commit/2bfeeed64d1b670f31ec1d7da209acc09b492ada) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add props to `Modal` to control the ability to dismiss

  **Components affected**:
  - `Modal`

  This change adds the `onPointerDownOutside`, `onEscapeKeyDown` & `onInteractOutside`
  props to `Modal` to allow users to prevent the modal from closing when users
  click outside of the modal or press the escape key.

  These props are inherited from the underlying `Dialog.Content` component from
  [Radix UI](https://www.radix-ui.com/primitives/docs/components/dialog#content).

## 0.24.16

### Patch Changes

- [#920](https://github.com/utilitywarehouse/hearth/pull/920) [`9dead1a`](https://github.com/utilitywarehouse/hearth/commit/9dead1a33302b265f54881d6dd00709749660f44) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Add `opacity` prop to layout components

  **Components affected**:
  - `Box`
  - `Flex`
  - `Grid`

  These components now accept an `opacity` prop that allows you to set the opacity
  of the component and its children. The `opacity` prop accepts a string value between
  `0` and `1`, as well as Hearth browser tokens and CSS custom properties.

  ```tsx
  import {semantic} from '@utilitywarehouse/hearth-tokens/browser';

  <Box opacity="0.5" />
  <Box opacity={semantic.opacity.disabled}/>
  <Box opacity="var(--h-opacity-disabled)" />

  <Flex opacity="0.5" />
  <Flex opacity={semantic.opacity.disabled}/>
  <Flex opacity="var(--h-opacity-disabled)" />

  <Grid opacity="0.5" />
  <Grid opacity={semantic.opacity.disabled}/>
  <Grid opacity="var(--h-opacity-disabled)" />
  ```

- [#921](https://github.com/utilitywarehouse/hearth/pull/921) [`d1b5fce`](https://github.com/utilitywarehouse/hearth/commit/d1b5fceae3f2b01747201cf29995c320878cb5fd) Thanks [@robphoenix](https://github.com/robphoenix)! - 🧹 [HOUSEKEEPING]: Improve `CurrencyInput` ref handling

- [#924](https://github.com/utilitywarehouse/hearth/pull/924) [`f93901c`](https://github.com/utilitywarehouse/hearth/commit/f93901c878bd21082fdc954778a8f90a543a7fd4) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `CardActions` trailing icon shrink

- [#919](https://github.com/utilitywarehouse/hearth/pull/919) [`dd5c2ea`](https://github.com/utilitywarehouse/hearth/commit/dd5c2ea63424b3e64a5881bdcbfcaf42444a8d38) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Ensure `CardActions` borders render properly when direction is set responsively

- [#919](https://github.com/utilitywarehouse/hearth/pull/919) [`dd5c2ea`](https://github.com/utilitywarehouse/hearth/commit/dd5c2ea63424b3e64a5881bdcbfcaf42444a8d38) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Apply correct border width to the `CardActions`. Previously this was
  variable depending on the parent `Card` variant, but is now always set to
  `--h-border-width-1`.

## 0.24.15

### Patch Changes

- [#907](https://github.com/utilitywarehouse/hearth/pull/907) [`a9e2a40`](https://github.com/utilitywarehouse/hearth/commit/a9e2a40d0a2ce05284d84aa0f02f7b0618061b07) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `CurrencyInput` styles

- [#908](https://github.com/utilitywarehouse/hearth/pull/908) [`c870ad4`](https://github.com/utilitywarehouse/hearth/commit/c870ad4f829cfc193d80ec67a87367e91c3d9153) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Ensure refs are forwarded for input components

- [#915](https://github.com/utilitywarehouse/hearth/pull/915) [`6f29e1e`](https://github.com/utilitywarehouse/hearth/commit/6f29e1eb911d989c1ee0eea85c72a70f72362a4b) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `CardActions` will now inherit the parent `Card` border styles

- [#916](https://github.com/utilitywarehouse/hearth/pull/916) [`54248d0`](https://github.com/utilitywarehouse/hearth/commit/54248d07199ea3c427b9d22a8016e1431dc78162) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `CardActions` width

## 0.24.14

### Patch Changes

- [#895](https://github.com/utilitywarehouse/hearth/pull/895) [`6190fcb`](https://github.com/utilitywarehouse/hearth/commit/6190fcbd23d2f6117f9a23c11c938c79d46325af) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Styles incorrectly applied on `TextInput`, `TextArea` & `VerificationInput`

  Thank you @msrch for finding the issue and pinpointing its cause. 🙌

## 0.24.13

### Patch Changes

- [#876](https://github.com/utilitywarehouse/hearth/pull/876) [`d956819`](https://github.com/utilitywarehouse/hearth/commit/d956819308578226cd8f6bb70b65922bd924ba50) Thanks [@robphoenix](https://github.com/robphoenix)! - 📦 [DEPS]: Bump @utilitywarehouse/hearth-react-icons peerDependency to 0.8.0

- [#890](https://github.com/utilitywarehouse/hearth/pull/890) [`9a54516`](https://github.com/utilitywarehouse/hearth/commit/9a54516f8def4dcaa18e8975a777b0e6c69b315d) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `DescriptionListItem` heading width

  Ensure the heading text doesn't wrap unnecessarily, especially when the
  direction is set to 'column'.

## 0.24.12

### Patch Changes

- [#872](https://github.com/utilitywarehouse/hearth/pull/872) [`e870754`](https://github.com/utilitywarehouse/hearth/commit/e8707546773432d3f346d19ade946feb0b64dddd) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add explicit ref forwarding to better support React v18

  **Components affected**:
  - `Button`
  - `IconButton`

## 0.24.11

### Patch Changes

- [#863](https://github.com/utilitywarehouse/hearth/pull/863) [`b753e8a`](https://github.com/utilitywarehouse/hearth/commit/b753e8a920420b7f6d48d4ce30d39138a27e600d) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `ToggleButtonCard` - Add flexbox props, and apply sensible defaults.

## 0.24.10

### Patch Changes

- [#842](https://github.com/utilitywarehouse/hearth/pull/842) [`c7a530d`](https://github.com/utilitywarehouse/hearth/commit/c7a530d96f7e4d6c533eaa0a3b1c57ccc21730f2) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `CurrencyInput` text styles

- [#844](https://github.com/utilitywarehouse/hearth/pull/844) [`738a065`](https://github.com/utilitywarehouse/hearth/commit/738a065f8e2c0314cb455a97dc2221000702d803) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Include flex-item props on `ToggleButtonCard`

## 0.24.9

### Patch Changes

- [#838](https://github.com/utilitywarehouse/hearth/pull/838) [`dc030be`](https://github.com/utilitywarehouse/hearth/commit/dc030be5fe00c02a9fe66014081a8f5d9def2df7) Thanks [@robphoenix](https://github.com/robphoenix)! - 📦 [DEPS]: Bump `hearth-react-icons` peer dep

- [#840](https://github.com/utilitywarehouse/hearth/pull/840) [`980b503`](https://github.com/utilitywarehouse/hearth/commit/980b5031431989ac203c4b444357832030c10dff) Thanks [@robphoenix](https://github.com/robphoenix)! - 📦 [DEPS]: Bump base-ui

## 0.24.8

### Patch Changes

- [#830](https://github.com/utilitywarehouse/hearth/pull/830) [`c2a1156`](https://github.com/utilitywarehouse/hearth/commit/c2a1156b1ae9faa484951c77fc8e41d0566d2751) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Refactor `TextArea`.

  This refactor does not affect the external API of the `TextArea` component, but
  addresses the sizing issues previously encountered. The component now behaves in
  the same way as the `TextInput` component, while keeping the same visual
  appearance.

## 0.24.7

### Patch Changes

- [#822](https://github.com/utilitywarehouse/hearth/pull/822) [`f6e92b0`](https://github.com/utilitywarehouse/hearth/commit/f6e92b00b9d85ea830ea0f2bc271d5af06db8a9e) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add validation to `Checkbox` & `CheckboxTile`

- [#824](https://github.com/utilitywarehouse/hearth/pull/824) [`4244533`](https://github.com/utilitywarehouse/hearth/commit/4244533d324adda52f145153fb160b647a258d34) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `asChild` to `ListItemLink` component.

  You can use the `ListItemLink` component with Next.js's `Link` component by using the
  `asChild` prop. This allows you to wrap the `ListItemLink` around Next.js's `Link`
  component, enabling client-side navigation while maintaining the styling and
  functionality of the `ListItemLink`.

  ```tsx
  import NextLink from 'next/link';
  import { List, ListItem, ListItemLink } from '@utilitywarehouse/hearth-react';

  [...]

  <List>
    <ListItem>
      <ListItemLink heading="Page One" asChild>
        <NextLink href="/one" />
      </ListItemLink>
    </ListItem>
    <ListItem>
      <ListItemLink heading="Page Two" asChild>
        <NextLink href="/two" />
      </ListItemLink>
    </ListItem>
  </List>
  ```

- [#820](https://github.com/utilitywarehouse/hearth/pull/820) [`bfac360`](https://github.com/utilitywarehouse/hearth/commit/bfac3609df812b7d9876f9691ee0e1ff3e8edbb1) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `paddingNone` prop to `List` component.

  Setting this prop on the `List` component will remove the inline padding on
  child list item components. This change will not have an effect if either
  `variant` or `colorScheme` are set as `undefined`.

- [#821](https://github.com/utilitywarehouse/hearth/pull/821) [`61cc627`](https://github.com/utilitywarehouse/hearth/commit/61cc6271873f3c55eab427651366c79428f8d9a4) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Don't show `Card` shadows when interactive cards are focused.

## 0.24.6

### Patch Changes

- [#811](https://github.com/utilitywarehouse/hearth/pull/811) [`2ef3b12`](https://github.com/utilitywarehouse/hearth/commit/2ef3b124cc45284bbe18c0022dc0bf6ccd7a0d5a) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: Add `spacing` prop to `Tabs` to control the space between `TabsList` & `TabContent`.

  You can now customize the spacing between the `TabsList` and `TabContent` in the
  `Tabs` component by using the new `spacing` prop. This prop from the `Flex`
  component and accepts predefined values (`'none'`, `'2xs'`, `'xs'`, `'sm'`, `'md'`, `'lg'`, `'xl'`, `'2xl'`) to
  adjust the gap according to your design needs.

  No changes are needed from consumers, however you may find this is a better way
  to manage the spacing in your `TabContent` layouts, possibly removing any
  `paddingTop` within the `TabContent` component in favour of this approach.

## 0.24.5

### Patch Changes

- [#802](https://github.com/utilitywarehouse/hearth/pull/802) [`f9a357b`](https://github.com/utilitywarehouse/hearth/commit/f9a357b79e7cbbe871bbc96c26d4729853114079) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Remove default padding from `TabContent`.

  We have removed the default padding on `TabContent`, as it shouldn't have been
  there in the first place.

  Consumers will need to visual check and adjust their own padding in response to
  this change as `TabContent` layouts will change slightly as a result.

## 0.24.4

### Patch Changes

- [#797](https://github.com/utilitywarehouse/hearth/pull/797) [`c748148`](https://github.com/utilitywarehouse/hearth/commit/c7481484cef981f0c634e5041a6f76e3b1cc5214) Thanks [@robphoenix](https://github.com/robphoenix)! - 💅 [ENHANCEMENT]: `Select` - truncate selected value.
  This change requires no changes from consumers.

- [#794](https://github.com/utilitywarehouse/hearth/pull/794) [`b09bfa1`](https://github.com/utilitywarehouse/hearth/commit/b09bfa1f690e15437ab6038ec4c92c96c561e753) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Unable to click `Modal` close icon button.
  This change requires no changes from consumers.

## 0.24.3

### Patch Changes

- [#781](https://github.com/utilitywarehouse/hearth/pull/781) [`434854e`](https://github.com/utilitywarehouse/hearth/commit/434854e269bcae2dce647efca667d024b38450c7) Thanks [@robphoenix](https://github.com/robphoenix)! - Ensure long content is handled properly in `Modal`. This change adds a
  `ModalContent` component that can be used to wrap long content within a modal,
  ensuring it is scrollable and fits within the viewport.

## 0.24.2

### Patch Changes

- [#777](https://github.com/utilitywarehouse/hearth/pull/777) [`ede161a`](https://github.com/utilitywarehouse/hearth/commit/ede161abb1be82582223f64209b5fa4bdaa57954) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: Modal content spacing when `description` is not used.

  Ideally users should use the `description` prop for modal content, but in cases
  where they don't, we need to ensure proper spacing is maintained. This fix
  doesn't require any changes from the users' side.

## 0.24.1

### Patch Changes

- [#765](https://github.com/utilitywarehouse/hearth/pull/765) [`e47f6bf`](https://github.com/utilitywarehouse/hearth/commit/e47f6bfba9f54adf62c034186f696bee1c563acc) Thanks [@robphoenix](https://github.com/robphoenix)! - 🐛 [FIX]: `DatePicker` usage inside `Modal`

  When using the `DatePicker` component inside a `Modal`, users were unable to
  select dates properly. This was caused by the Radix UI dialog component we use
  in `Modal` setting `pointer-events: none` on the `body` element. This is fixed
  by explicitly setting `pointer-events: auto` on the `DatePicker` popper.

## 0.24.0

### Minor Changes

- [#753](https://github.com/utilitywarehouse/hearth/pull/753) [`a68da7e`](https://github.com/utilitywarehouse/hearth/commit/a68da7ee1eb87270336ee0a2269f082c994926da) Thanks [@robphoenix](https://github.com/robphoenix)! - 🌟 [FEATURE]: Display an open icon when links are set to open in a new tab.

  This change enhances user experience by providing a visual cue for links that
  open in new tabs. An open icon will now be displayed next to the link text when
  `target` is set to `_blank`.

  You can override this behaviour by setting the `hideOpenIcon` prop to true.

  Additionally, "opens in new tab" will be read out by screen readers. This will
  happen even when `hideOpenIcon` is set to true.

  **Components affected**:
  - `InlineLink`
  - `Link`

  **Developer changes**:

  If you already have links that open in new tabs, you don't need to make any
  changes. However, if you want to hide the open icon for specific links, you can
  do so by adding the `hideOpenIcon` prop:

  ```tsx
  <Link href="/faqs" target="_blank" hideOpenIcon>
    Visit FAQs
  </Link>
  ```

  ```tsx
  <InlineLink href="/faqs" target="_blank" hideOpenIcon>
    Visit FAQs
  </InlineLink>
  ```

  Remember, use `target="_blank"` sparingly! ([When to use target="\_blank"](https://css-tricks.com/use-target_blank/)).

### Patch Changes

- [#759](https://github.com/utilitywarehouse/hearth/pull/759) [`cdc8063`](https://github.com/utilitywarehouse/hearth/commit/cdc806343e3cdd4002668f5044f804083cb01d38) Thanks [@robphoenix](https://github.com/robphoenix)! - 🪲 [BUGFIX]: Add missing border color CSS classes

## 0.23.4

### Patch Changes

- [#746](https://github.com/utilitywarehouse/hearth/pull/746) [`8832481`](https://github.com/utilitywarehouse/hearth/commit/88324814f51976cc8e4330199ebe3dbfc69f0656) Thanks [@robphoenix](https://github.com/robphoenix)! - [FEATURE]: Add `minHeight` & `maxHeight` props to `TextArea`

- [#743](https://github.com/utilitywarehouse/hearth/pull/743) [`f7e8d94`](https://github.com/utilitywarehouse/hearth/commit/f7e8d947cd4150a77b91e42c7620f7486a49b2ed) Thanks [@robphoenix](https://github.com/robphoenix)! - [BUG]: Fix `DatePicker` trigger type

  Explicitly set the `DatePickerTrigger` type to `button` to prevent it from
  defaulting to `submit` in forms, which could cause unintended form submissions.

  This update requires no changes to existing code that uses `DatePicker`, as it
  only alters the default behaviour of the trigger element.

- [#748](https://github.com/utilitywarehouse/hearth/pull/748) [`b165e12`](https://github.com/utilitywarehouse/hearth/commit/b165e127b8049bb3784fd345df389d429646d129) Thanks [@robphoenix](https://github.com/robphoenix)! - [BUG]: Fix `TextInput` focus with react-hook-form

  `react-hook-form` was causing the `TextInput` to lose focus when typing, this
  has been fixed.

  Be aware that you will probably want to set `noValidate` on your form to prevent
  the browser from displaying its own validation messages.

  Otherwise, this shouldn't cause any changes to consumer code.

## 0.23.3

### Patch Changes

- [#734](https://github.com/utilitywarehouse/hearth/pull/734) [`f5e50ed`](https://github.com/utilitywarehouse/hearth/commit/f5e50ed591170f8313d7435c30387998b90962d2) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `loading` & `loadingText` props to `Modal`

- [#732](https://github.com/utilitywarehouse/hearth/pull/732) [`3a785c4`](https://github.com/utilitywarehouse/hearth/commit/3a785c4cff2c2f69d4aaa14e9b237c41fb40a195) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `Modal` heading text wrap

## 0.23.2

### Patch Changes

- [#729](https://github.com/utilitywarehouse/hearth/pull/729) [`40ad6b9`](https://github.com/utilitywarehouse/hearth/commit/40ad6b9c8bf4abae7c0f3772609f88a69c8ebf4f) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `DatePicker` props

## 0.23.1

### Patch Changes

- [#727](https://github.com/utilitywarehouse/hearth/pull/727) [`58d8f21`](https://github.com/utilitywarehouse/hearth/commit/58d8f21ed9e1875ce9e2b7d4b5fe20c739da776c) Thanks [@robphoenix](https://github.com/robphoenix)! - Multiple fixes
  - fix `Box` display prop
  - fix `CurrencyInput` styles
  - fix `ListItem` trailing content
  - fix `Button` loading label
  - fix `SearchInput` role
  - fix `UnstyledIconButton` label
  - fix `ProgressBar` percentage calculation

## 0.23.0

### Minor Changes

- [#711](https://github.com/utilitywarehouse/hearth/pull/711) [`358c38b`](https://github.com/utilitywarehouse/hearth/commit/358c38b97ce44b86c44c9d2f4c5950833ba11dde) Thanks [@Utakato](https://github.com/Utakato)! - Add `Toast`

### Patch Changes

- [#725](https://github.com/utilitywarehouse/hearth/pull/725) [`59eca05`](https://github.com/utilitywarehouse/hearth/commit/59eca052a823b9dbf582e6dd100fa593d25e13e3) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `asChild` to `InlineLink`

- [#723](https://github.com/utilitywarehouse/hearth/pull/723) [`097ea5d`](https://github.com/utilitywarehouse/hearth/commit/097ea5dec680cdb02d9e219697d6b66bb71e2308) Thanks [@robphoenix](https://github.com/robphoenix)! - Replace clsx with local helper function

## 0.22.0

### Minor Changes

- [#710](https://github.com/utilitywarehouse/hearth/pull/710) [`c354913`](https://github.com/utilitywarehouse/hearth/commit/c354913e1bd2e33b615a68b993432e40399d1c16) Thanks [@robphoenix](https://github.com/robphoenix)! - Breaking changes to `borderRadius` props. The following props have been removed:
  - `borderTopLeftRadius`
  - `borderTopRightRadius`
  - `borderBottomLeftRadius`
  - `borderBottomRightRadius`

  These have been replaced with the following props:
  - `borderRadiusTopLeftNone`
  - `borderRadiusTopRightNone`
  - `borderRadiusTopNone`
  - `borderRadiusBottomLeftNone`
  - `borderRadiusBottomRightNone`
  - `borderRadiusBottomNone`

  If you were using the above removed props previously, you can now set your
  desired border-radius using `borderRadius` and override any sides or corners you
  do not need it applied to:

  ```diff
  - <Box borderTopLeftRadius='lg' borderTopRightRadius='lg' />
  + <Box borderRadius='lg' borderRadiusBottomNone />
  ```

- [#710](https://github.com/utilitywarehouse/hearth/pull/710) [`c354913`](https://github.com/utilitywarehouse/hearth/commit/c354913e1bd2e33b615a68b993432e40399d1c16) Thanks [@robphoenix](https://github.com/robphoenix)! - Breaking changes to padding & margin props. These were made for better
  readability and familiarity with prop naming conventions.

  Rename `marginInline` & `marginBlock` to `marginX` & `marginY`
  Rename `paddingInline` & `paddingBlock` to `paddingX` & `paddingY`

  ```diff
  - <Box marginInline="200" marginBlock="200" paddingInline="200" paddingBlock="200" />
  + <Box marginX="200" marginY="200" paddingX="200" paddingY="200" />
  ```

### Patch Changes

- [#710](https://github.com/utilitywarehouse/hearth/pull/710) [`c354913`](https://github.com/utilitywarehouse/hearth/commit/c354913e1bd2e33b615a68b993432e40399d1c16) Thanks [@robphoenix](https://github.com/robphoenix)! - Export breakpoints.css

- [#721](https://github.com/utilitywarehouse/hearth/pull/721) [`eb8a8c1`](https://github.com/utilitywarehouse/hearth/commit/eb8a8c125173cd126794f5737f34e3e1f0011212) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `zIndex` & `overflow` props

## 0.21.1

### Patch Changes

- [#717](https://github.com/utilitywarehouse/hearth/pull/717) [`36fb968`](https://github.com/utilitywarehouse/hearth/commit/36fb968802bb364d57fd3f99e4be1857e86e9514) Thanks [@robphoenix](https://github.com/robphoenix)! - Add label variant

- [#718](https://github.com/utilitywarehouse/hearth/pull/718) [`a6ba6b0`](https://github.com/utilitywarehouse/hearth/commit/a6ba6b095f97c903f240e98dc933dbbdc124c7f5) Thanks [@robphoenix](https://github.com/robphoenix)! - Add visible label to `SearchInput`

- [#716](https://github.com/utilitywarehouse/hearth/pull/716) [`e754226`](https://github.com/utilitywarehouse/hearth/commit/e7542265dea0bdb79d6eb200c811fea75bd4a23d) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `2xl` heading size

- [#712](https://github.com/utilitywarehouse/hearth/pull/712) [`8a384e0`](https://github.com/utilitywarehouse/hearth/commit/8a384e0b0e994ecb3a281fbbfb614dd8a230a73f) Thanks [@robphoenix](https://github.com/robphoenix)! - Update `Modal` padding

## 0.21.0

### Minor Changes

- [#700](https://github.com/utilitywarehouse/hearth/pull/700) [`bb556e6`](https://github.com/utilitywarehouse/hearth/commit/bb556e67219e806f0b8ff4fe21d1a7a84a9fa7db) Thanks [@robphoenix](https://github.com/robphoenix)! - Remove usage of `forwardRef`. While this change shouldn't change any public APIs, it's significant enough to warrant a release bump.

- [#700](https://github.com/utilitywarehouse/hearth/pull/700) [`bb556e6`](https://github.com/utilitywarehouse/hearth/commit/bb556e67219e806f0b8ff4fe21d1a7a84a9fa7db) Thanks [@robphoenix](https://github.com/robphoenix)! - [BREAKING CHANGE] Refactor `ProgressStepper`
  - `ProgressStepContent` has been removed.
  - `ProgressStepButton` & `ProgressStepLink` should no longer be wrapped in a `ProgressStep` component.

### Patch Changes

- Updated dependencies [[`bb556e6`](https://github.com/utilitywarehouse/hearth/commit/bb556e67219e806f0b8ff4fe21d1a7a84a9fa7db)]:
  - @utilitywarehouse/hearth-css-reset@0.1.3

## 0.20.0

### Minor Changes

- [#703](https://github.com/utilitywarehouse/hearth/pull/703) [`03e4928`](https://github.com/utilitywarehouse/hearth/commit/03e492801f4457d85a7e0fbda322ac6aa5aa28f9) Thanks [@robphoenix](https://github.com/robphoenix)! - BREAKING CHANGE - Rename `TextInputSlot` to `InputSlot`

### Patch Changes

- [#703](https://github.com/utilitywarehouse/hearth/pull/703) [`03e4928`](https://github.com/utilitywarehouse/hearth/commit/03e492801f4457d85a7e0fbda322ac6aa5aa28f9) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `Combobox`

- [#701](https://github.com/utilitywarehouse/hearth/pull/701) [`99b7f07`](https://github.com/utilitywarehouse/hearth/commit/99b7f0726638fb840d107b52f3968c009e994e09) Thanks [@Utakato](https://github.com/Utakato)! - Add `VerificationInput`

## 0.19.1

### Patch Changes

- [#698](https://github.com/utilitywarehouse/hearth/pull/698) [`d7095fb`](https://github.com/utilitywarehouse/hearth/commit/d7095fba7a215e742fafdac8b3dd44180b3f312d) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `'use client'` directive where necessary

## 0.19.0

### Minor Changes

- [#696](https://github.com/utilitywarehouse/hearth/pull/696) [`6ce785d`](https://github.com/utilitywarehouse/hearth/commit/6ce785da957edea98952c3043721aad4e6567dc3) Thanks [@robphoenix](https://github.com/robphoenix)! - Revert `Table` breaking changes with further BREAKING CHANGES
  - Remove `TableContainer`
  - Add `pagination` prop

## 0.18.0

### Minor Changes

- [#695](https://github.com/utilitywarehouse/hearth/pull/695) [`1e5f3c4`](https://github.com/utilitywarehouse/hearth/commit/1e5f3c45241fc3893d6b3ead394dcc6cb978a72c) Thanks [@robphoenix](https://github.com/robphoenix)! - `Table` component BREAKING changes
  - Remove `footer` prop
  - Remove `variant` prop from `Table` component
  - Add `TableContainer` component, with `variant` prop
  - Add `TablePagination` component

- [#691](https://github.com/utilitywarehouse/hearth/pull/691) [`d8eba84`](https://github.com/utilitywarehouse/hearth/commit/d8eba847f104c17e0b069e9cf66331a0bd433f88) Thanks [@robphoenix](https://github.com/robphoenix)! - Remove `as` prop from `Card`

### Patch Changes

- [#688](https://github.com/utilitywarehouse/hearth/pull/688) [`b0ff651`](https://github.com/utilitywarehouse/hearth/commit/b0ff6511924989dadeca1ae7ccf0c012424e08e7) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix missing tokens

- [#689](https://github.com/utilitywarehouse/hearth/pull/689) [`311ab8e`](https://github.com/utilitywarehouse/hearth/commit/311ab8e7dcc3f78136d4b62415f013ed2c0b6b94) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `alignItems` prop to `ToggleButtonCard` to improve layout opportunities

- [#678](https://github.com/utilitywarehouse/hearth/pull/678) [`a9326cf`](https://github.com/utilitywarehouse/hearth/commit/a9326cf3dad34145b42491ce578a7b13021cb89d) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `DatePicker`

- [#690](https://github.com/utilitywarehouse/hearth/pull/690) [`461a9a4`](https://github.com/utilitywarehouse/hearth/commit/461a9a42f74a0acaffcfdec2e23bcbd02d016867) Thanks [@robphoenix](https://github.com/robphoenix)! - Ensure spacing between heading & close button in `Modal`

## 0.17.4

### Patch Changes

- [#681](https://github.com/utilitywarehouse/hearth/pull/681) [`ca261b1`](https://github.com/utilitywarehouse/hearth/commit/ca261b1134233505afa1939e03167c20935989e7) Thanks [@MichalCiesliczka](https://github.com/MichalCiesliczka)! - fix: remove Table min width value

## 0.17.3

### Patch Changes

- [#679](https://github.com/utilitywarehouse/hearth/pull/679) [`0a9d740`](https://github.com/utilitywarehouse/hearth/commit/0a9d74094f4729f4005f71927b5f25f340314eff) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `footer` prop to `Table`, for use with `Pagination`

## 0.17.2

### Patch Changes

- [#677](https://github.com/utilitywarehouse/hearth/pull/677) [`e85f3c7`](https://github.com/utilitywarehouse/hearth/commit/e85f3c7abf8eeccdb19c0ef56b8af85b3170ba57) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `Modal` tokens

## 0.17.1

### Patch Changes

- [#634](https://github.com/utilitywarehouse/hearth/pull/634) [`0f809d3`](https://github.com/utilitywarehouse/hearth/commit/0f809d387d1932b204ba71f84125b2dfc00e52ce) Thanks [@MichalCiesliczka](https://github.com/MichalCiesliczka)! - Add `Table` & `Pagination` components

## 0.17.0

### Minor Changes

- [#667](https://github.com/utilitywarehouse/hearth/pull/667) [`5439927`](https://github.com/utilitywarehouse/hearth/commit/5439927b0fa52fcf366af44479ed5585174653af) Thanks [@robphoenix](https://github.com/robphoenix)! - Update `DateInput` props

### Patch Changes

- [#640](https://github.com/utilitywarehouse/hearth/pull/640) [`dde0470`](https://github.com/utilitywarehouse/hearth/commit/dde0470250f35f60f35b7cafc82d00c6e59873b0) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `HighlightBanner`, `CardBannerContent` & `CardBannerImage` components.

- [#664](https://github.com/utilitywarehouse/hearth/pull/664) [`09d3a24`](https://github.com/utilitywarehouse/hearth/commit/09d3a24e2377f2835fa8677969a803d8ea02026a) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `List` actions

- [#662](https://github.com/utilitywarehouse/hearth/pull/662) [`b0ba9a2`](https://github.com/utilitywarehouse/hearth/commit/b0ba9a260f2236f3094c169cd3fb841392f05b79) Thanks [@robphoenix](https://github.com/robphoenix)! - Add shadow colours to `Card`, extract layout spacing tokens to own file and add shadow tokens.

## 0.16.3

### Patch Changes

- [#646](https://github.com/utilitywarehouse/hearth/pull/646) [`2f9eb96`](https://github.com/utilitywarehouse/hearth/commit/2f9eb96b7b46f64a9c0ffea2a54f5df497967d31) Thanks [@robphoenix](https://github.com/robphoenix)! - Change `Label` display to support top & bottom margin

## 0.16.2

### Patch Changes

- [#644](https://github.com/utilitywarehouse/hearth/pull/644) [`0fd7fa4`](https://github.com/utilitywarehouse/hearth/commit/0fd7fa45de32866f6af4472d0a0979846cf65380) Thanks [@robphoenix](https://github.com/robphoenix)! - Update `ToggleGroup` to have responsive direction

## 0.16.1

### Patch Changes

- [#642](https://github.com/utilitywarehouse/hearth/pull/642) [`fee2d0c`](https://github.com/utilitywarehouse/hearth/commit/fee2d0cb964f7ad9e2e0dd5e18b97b5921b8a33b) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix Button & IconButton polymorphism, again.

## 0.16.0

### Minor Changes

- [#619](https://github.com/utilitywarehouse/hearth/pull/619) [`62cdffc`](https://github.com/utilitywarehouse/hearth/commit/62cdffc6c789b6815d397db081ae5639331663dd) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `CardActions`.
  Split `BorderRadius` props out from `Border` props.
  Add `fill` & border props to `IconContainer`.

### Patch Changes

- [#637](https://github.com/utilitywarehouse/hearth/pull/637) [`8274c07`](https://github.com/utilitywarehouse/hearth/commit/8274c0791f97602422e6d391164148dffbd68c2d) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `CardActions` border-radius & focus outline

- [#617](https://github.com/utilitywarehouse/hearth/pull/617) [`3397878`](https://github.com/utilitywarehouse/hearth/commit/339787804b7527cd49ceb99d5fe8bb277514f9a3) Thanks [@MichalCiesliczka](https://github.com/MichalCiesliczka)! - Add `ProgressBar` component

## 0.15.0

### Minor Changes

- [#574](https://github.com/utilitywarehouse/hearth/pull/574) [`620052d`](https://github.com/utilitywarehouse/hearth/commit/620052d1bf6ad43f98bb182076bff5098fad0cdc) Thanks [@Utakato](https://github.com/Utakato)! - Add `Tabs` component

## 0.14.3

### Patch Changes

- [#626](https://github.com/utilitywarehouse/hearth/pull/626) [`5180885`](https://github.com/utilitywarehouse/hearth/commit/51808858e5d8a69084f76c126c10faaa918be23b) Thanks [@robphoenix](https://github.com/robphoenix)! - Bump icons dependency

## 0.14.2

### Patch Changes

- [#624](https://github.com/utilitywarehouse/hearth/pull/624) [`493ca22`](https://github.com/utilitywarehouse/hearth/commit/493ca22e6824ccda79ff9e7b8e363b72bdd8ad1a) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `ListItem` trailing content alignment

- Updated dependencies [[`8a5c5ce`](https://github.com/utilitywarehouse/hearth/commit/8a5c5cec7543463c66e54a95cc4677f5bc6fc11e)]:
  - @utilitywarehouse/hearth-react-icons@0.7.2

## 0.14.1

### Patch Changes

- [#621](https://github.com/utilitywarehouse/hearth/pull/621) [`134514b`](https://github.com/utilitywarehouse/hearth/commit/134514bca3105077a37b6fc6897a4569182d027b) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `DescriptionList` docs; updating usage of `link` to `trailingContent`

## 0.14.0

### Minor Changes

- [#616](https://github.com/utilitywarehouse/hearth/pull/616) [`3d4cbe9`](https://github.com/utilitywarehouse/hearth/commit/3d4cbe94d362838c5ece6fa09fa62dd9876aec56) Thanks [@robphoenix](https://github.com/robphoenix)! - Rename `CardAction` to `CardInteraction`. This is a breaking change.

### Patch Changes

- [#611](https://github.com/utilitywarehouse/hearth/pull/611) [`60598bf`](https://github.com/utilitywarehouse/hearth/commit/60598bfb2a0a91e2cd70471f3f601a6c3ff33d6c) Thanks [@robphoenix](https://github.com/robphoenix)! - Bump React Icons dependency

- [#615](https://github.com/utilitywarehouse/hearth/pull/615) [`b146891`](https://github.com/utilitywarehouse/hearth/commit/b1468914544938162af5ab0c1b12456c17c38ab1) Thanks [@robphoenix](https://github.com/robphoenix)! - Update tokens

## 0.13.9

### Patch Changes

- [#592](https://github.com/utilitywarehouse/hearth/pull/592) [`0e30d9f`](https://github.com/utilitywarehouse/hearth/commit/0e30d9ff4c615fad40591d5a205c9d0e4a9ddd80) Thanks [@MichalCiesliczka](https://github.com/MichalCiesliczka)! - Adds `ProgressStepper` component

- [#608](https://github.com/utilitywarehouse/hearth/pull/608) [`9e26261`](https://github.com/utilitywarehouse/hearth/commit/9e26261ef8679cc2e4fc30a5a1b83bfda17a41b2) Thanks [@robphoenix](https://github.com/robphoenix)! - Bump icons dependency

## 0.13.8

### Patch Changes

- [#598](https://github.com/utilitywarehouse/hearth/pull/598) [`d7c19fe`](https://github.com/utilitywarehouse/hearth/commit/d7c19fe459c45d4ac2a7a008c3d48b1a9cc57e5b) Thanks [@robphoenix](https://github.com/robphoenix)! - Update interactive font family

- [#602](https://github.com/utilitywarehouse/hearth/pull/602) [`be72078`](https://github.com/utilitywarehouse/hearth/commit/be72078d5dbbd9319fcd5d82afd799b65ab04722) Thanks [@robphoenix](https://github.com/robphoenix)! - Add flex, gap & size props to `ListItem`

- [#600](https://github.com/utilitywarehouse/hearth/pull/600) [`1a46171`](https://github.com/utilitywarehouse/hearth/commit/1a46171e75e758c7f1b282d1afc75b8547b6749b) Thanks [@robphoenix](https://github.com/robphoenix)! - Visual changes to `Modal` and addition of `fullScreen` prop

## 0.13.7

### Patch Changes

- [#595](https://github.com/utilitywarehouse/hearth/pull/595) [`e85d11a`](https://github.com/utilitywarehouse/hearth/commit/e85d11ace270f3ec79bdce7fac1032c878410759) Thanks [@robphoenix](https://github.com/robphoenix)! - Update tokens

- [#593](https://github.com/utilitywarehouse/hearth/pull/593) [`c72a1de`](https://github.com/utilitywarehouse/hearth/commit/c72a1de274ee0a4d538d24d0b70ce6034882037e) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix polymorphism for buttons when loading

- Updated dependencies [[`e707eec`](https://github.com/utilitywarehouse/hearth/commit/e707eec790550cab71f2541c26a38c5691e9cbca)]:
  - @utilitywarehouse/hearth-react-icons@0.7.0

## 0.13.6

### Patch Changes

- [#584](https://github.com/utilitywarehouse/hearth/pull/584) [`a2a0434`](https://github.com/utilitywarehouse/hearth/commit/a2a0434b53ab25dd05f22600470cba154cf98681) Thanks [@dorota-uw](https://github.com/dorota-uw)! - Add underline to `Button` `ghost` variant

- Updated dependencies [[`8345d8c`](https://github.com/utilitywarehouse/hearth/commit/8345d8c365167d2bea2875c78430e4a89c216798)]:
  - @utilitywarehouse/hearth-react-icons@0.6.0

## 0.13.5

### Patch Changes

- [#578](https://github.com/utilitywarehouse/hearth/pull/578) [`a1c4601`](https://github.com/utilitywarehouse/hearth/commit/a1c4601770ac48533876853b9db0105a3c7ced6f) Thanks [@robphoenix](https://github.com/robphoenix)! - Add flex item props to `Container`

- [#582](https://github.com/utilitywarehouse/hearth/pull/582) [`7c9f09f`](https://github.com/utilitywarehouse/hearth/commit/7c9f09f265828f6c8b2191c57cfc45f5e46e9e65) Thanks [@robphoenix](https://github.com/robphoenix)! - Prevent `onCloseAutoFocus` on `Menu`

- [#577](https://github.com/utilitywarehouse/hearth/pull/577) [`78fd9ff`](https://github.com/utilitywarehouse/hearth/commit/78fd9ffb2916fa994b5304c928874bf4b021e2d7) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `padding` props to `Container` component

- [#580](https://github.com/utilitywarehouse/hearth/pull/580) [`405877e`](https://github.com/utilitywarehouse/hearth/commit/405877eec98db0d03c6fc2b0f0408007f28a6057) Thanks [@robphoenix](https://github.com/robphoenix)! - Add missing `spacing` values

- [#580](https://github.com/utilitywarehouse/hearth/pull/580) [`405877e`](https://github.com/utilitywarehouse/hearth/commit/405877eec98db0d03c6fc2b0f0408007f28a6057) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `rowSpacing` & `columnSpacing` props

- [#576](https://github.com/utilitywarehouse/hearth/pull/576) [`bb2851a`](https://github.com/utilitywarehouse/hearth/commit/bb2851a38980bc352bad8ac6a0cabc50ef01bb2a) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `Menu` dropdown content width

## 0.13.4

### Patch Changes

- [#575](https://github.com/utilitywarehouse/hearth/pull/575) [`05f9461`](https://github.com/utilitywarehouse/hearth/commit/05f94610704ddecfdcda1ff93c2c2f20ea2e2fd6) Thanks [@robphoenix](https://github.com/robphoenix)! - Update deps

## 0.13.3

### Patch Changes

- [#561](https://github.com/utilitywarehouse/hearth/pull/561) [`866e1be`](https://github.com/utilitywarehouse/hearth/commit/866e1be2b778f778a234f3eecb295e34166945a1) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `inverted` prop to `Breadcrumbs`

- [#562](https://github.com/utilitywarehouse/hearth/pull/562) [`b059a60`](https://github.com/utilitywarehouse/hearth/commit/b059a60ee6e65a6573f329b98e2e2a6c16be5b40) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `Container` component

## 0.13.2

### Patch Changes

- [#549](https://github.com/utilitywarehouse/hearth/pull/549) [`5407963`](https://github.com/utilitywarehouse/hearth/commit/54079632cdb4a9c6175c53e86b53a61f79dc30d8) Thanks [@robphoenix](https://github.com/robphoenix)! - Enable Hearth tokens to be used in some props.

## 0.13.1

### Patch Changes

- [#551](https://github.com/utilitywarehouse/hearth/pull/551) [`f3740f5`](https://github.com/utilitywarehouse/hearth/commit/f3740f54f802139909bc94f03907c00773387929) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `Avatar` component

- [#554](https://github.com/utilitywarehouse/hearth/pull/554) [`8afecab`](https://github.com/utilitywarehouse/hearth/commit/8afecabbd2d4df61ee43c9bcad038ff01db43d11) Thanks [@robphoenix](https://github.com/robphoenix)! - Enable rendering of `AlertLink` as `button`

- [#556](https://github.com/utilitywarehouse/hearth/pull/556) [`088f801`](https://github.com/utilitywarehouse/hearth/commit/088f80101013360f6c81d2333281ff6f8dab9779) Thanks [@robphoenix](https://github.com/robphoenix)! - Make all component tokens available for the browser

- Updated dependencies [[`a82a29c`](https://github.com/utilitywarehouse/hearth/commit/a82a29c258a6e93d5dd920c0674f0980f492b79a), [`a82a29c`](https://github.com/utilitywarehouse/hearth/commit/a82a29c258a6e93d5dd920c0674f0980f492b79a)]:
  - @utilitywarehouse/hearth-fonts@0.0.4

## 0.13.0

### Minor Changes

- [#547](https://github.com/utilitywarehouse/hearth/pull/547) [`0a271dc`](https://github.com/utilitywarehouse/hearth/commit/0a271dcc78818eba089a1395c8a52d43503d6ee0) Thanks [@robphoenix](https://github.com/robphoenix)! - Replace `InlineLink` `inverted` prop with `color` prop

### Patch Changes

- [#542](https://github.com/utilitywarehouse/hearth/pull/542) [`83f11ab`](https://github.com/utilitywarehouse/hearth/commit/83f11abdd8a04a44baec251dae31afa82aee861c) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `Breadcrumbs` component

## 0.12.0

### Minor Changes

- [#543](https://github.com/utilitywarehouse/hearth/pull/543) [`0e3d236`](https://github.com/utilitywarehouse/hearth/commit/0e3d2368c271327d0fb5d4c2d8c3cac9b42e2f5f) Thanks [@robphoenix](https://github.com/robphoenix)! - Change `SectionHeader` `link` prop to `trailingContent` and add validation

## 0.11.1

### Patch Changes

- [#535](https://github.com/utilitywarehouse/hearth/pull/535) [`126a8a6`](https://github.com/utilitywarehouse/hearth/commit/126a8a657d1afa2e1e65f880b087a0ae9b10e997) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `RadioCard` alignment

- [#533](https://github.com/utilitywarehouse/hearth/pull/533) [`fc99389`](https://github.com/utilitywarehouse/hearth/commit/fc99389b014a87995b40c88852861b4c533e9982) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `ToggleButtonCard` component

- [#538](https://github.com/utilitywarehouse/hearth/pull/538) [`e4a1cbe`](https://github.com/utilitywarehouse/hearth/commit/e4a1cbee7c7f1a305df4af6354aa213550ff48d5) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `Menu` component

- [#534](https://github.com/utilitywarehouse/hearth/pull/534) [`9860516`](https://github.com/utilitywarehouse/hearth/commit/986051691c3cfec9eded814a2da882dad76dfda4) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `DescriptionList`

- [#537](https://github.com/utilitywarehouse/hearth/pull/537) [`86a6726`](https://github.com/utilitywarehouse/hearth/commit/86a6726139c0ced6f323da65ae0270bb1d2a6558) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `Button` & `Link` font-family, from detail to body text.

- Updated dependencies [[`86a6726`](https://github.com/utilitywarehouse/hearth/commit/86a6726139c0ced6f323da65ae0270bb1d2a6558)]:
  - @utilitywarehouse/hearth-css-reset@0.1.2

## 0.11.0

### Minor Changes

- [#532](https://github.com/utilitywarehouse/hearth/pull/532) [`6f87ed8`](https://github.com/utilitywarehouse/hearth/commit/6f87ed8bd9d3874115475880b3e58fca51fd71dd) Thanks [@robphoenix](https://github.com/robphoenix)! - Change colour props to use semantic values. The colour props will no longer use
  the primitive tokens for values, and will instead use a more specific set of
  semantic values.

  All colour values are still available via the design tokens, which can be
  accessed via CSS or JS variables in your preferred styling method.

  The following props are affected by this change:
  - `color`
  - `backgroundColor`
  - `borderColor`

  The following components are affected by this change:
  - `Box`
  - `Flex`
  - `Grid`
  - `BodyText`
  - `Spinner`

### Patch Changes

- [#529](https://github.com/utilitywarehouse/hearth/pull/529) [`51fe838`](https://github.com/utilitywarehouse/hearth/commit/51fe83850e68d7b218fe292b2d72ad5e507569e9) Thanks [@robphoenix](https://github.com/robphoenix)! - add `disableGroupSeparators` prop to `CurrencyInput`

## 0.10.5

### Patch Changes

- [#512](https://github.com/utilitywarehouse/hearth/pull/512) [`59e6167`](https://github.com/utilitywarehouse/hearth/commit/59e6167900ab6750a291ca877967ae0d4db2591e) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `Select` component

- [#526](https://github.com/utilitywarehouse/hearth/pull/526) [`44817ac`](https://github.com/utilitywarehouse/hearth/commit/44817ac80c14f3d38eb7b32f09b63a6831db443e) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `CurrencyInput` height & gap

## 0.10.4

### Patch Changes

- [#522](https://github.com/utilitywarehouse/hearth/pull/522) [`3bb77ad`](https://github.com/utilitywarehouse/hearth/commit/3bb77ad8cccc6cf7d42f9dbb5e758813afd07843) Thanks [@robphoenix](https://github.com/robphoenix)! - fix `RadioTile` layout

## 0.10.3

### Patch Changes

- [#518](https://github.com/utilitywarehouse/hearth/pull/518) [`c268f77`](https://github.com/utilitywarehouse/hearth/commit/c268f7711fb409151ac089599bc95dd1fe5ce2f6) Thanks [@robphoenix](https://github.com/robphoenix)! - Bump `hearth-react-icons` dependency

- [#520](https://github.com/utilitywarehouse/hearth/pull/520) [`7485349`](https://github.com/utilitywarehouse/hearth/commit/748534919f0ba0267731ba3136055f17ec019953) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `Checkbox` icon colour

- [#521](https://github.com/utilitywarehouse/hearth/pull/521) [`01c25d4`](https://github.com/utilitywarehouse/hearth/commit/01c25d4c6c77471fd5c3ec9df369810bae45c11f) Thanks [@robphoenix](https://github.com/robphoenix)! - Update `Alert` tokens

## 0.10.2

### Patch Changes

- [#509](https://github.com/utilitywarehouse/hearth/pull/509) [`f4236b0`](https://github.com/utilitywarehouse/hearth/commit/f4236b02769c6e1b4277e8c23b74537125728d23) Thanks [@robphoenix](https://github.com/robphoenix)! - Revert component displayName change

## 0.10.1

### Patch Changes

- [#506](https://github.com/utilitywarehouse/hearth/pull/506) [`ec0c084`](https://github.com/utilitywarehouse/hearth/commit/ec0c0846fee62fcb05e076b99b39b43ed7843550) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix Button styles

- [#506](https://github.com/utilitywarehouse/hearth/pull/506) [`ec0c084`](https://github.com/utilitywarehouse/hearth/commit/ec0c0846fee62fcb05e076b99b39b43ed7843550) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `Accordion` styles

## 0.10.0

### Minor Changes

- [#498](https://github.com/utilitywarehouse/hearth/pull/498) [`1fa0828`](https://github.com/utilitywarehouse/hearth/commit/1fa0828d0bd6996963c959646f4f2c5c519755c4) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `Accordion` component

### Patch Changes

- [#503](https://github.com/utilitywarehouse/hearth/pull/503) [`e1923f6`](https://github.com/utilitywarehouse/hearth/commit/e1923f63c684dc2b3f7fdc0a27f7a188456600e8) Thanks [@robphoenix](https://github.com/robphoenix)! - Update component display names to include `Hearth` prefix

- [#505](https://github.com/utilitywarehouse/hearth/pull/505) [`21c63d5`](https://github.com/utilitywarehouse/hearth/commit/21c63d5100119cd29e23d9ef093958ba849c9f7d) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix input border colours on focus

- Updated dependencies [[`b0cbecb`](https://github.com/utilitywarehouse/hearth/commit/b0cbecbd19556b088475195be4b030a5ea03677a)]:
  - @utilitywarehouse/hearth-css-reset@0.1.1

## 0.9.0

### Minor Changes

- [#497](https://github.com/utilitywarehouse/hearth/pull/497) [`f109931`](https://github.com/utilitywarehouse/hearth/commit/f1099315f871a0f68c16679ff164978e3f135166) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `IconContainer` component.

- [#495](https://github.com/utilitywarehouse/hearth/pull/495) [`509deb5`](https://github.com/utilitywarehouse/hearth/commit/509deb5e74f54318aaf94a25e6c5d7733d735923) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `CurrencyInput` component

### Patch Changes

- [#500](https://github.com/utilitywarehouse/hearth/pull/500) [`cc49e74`](https://github.com/utilitywarehouse/hearth/commit/cc49e74e3736b9647e8c5576ce45020add258625) Thanks [@jordmccord](https://github.com/jordmccord)! - - Updated dependencies [[`8dac8c1`](https://github.com/utilitywarehouse/hearth/commit/8dac8c1def9083d8e4efa1385e0ee7be23428c46)]:
  - @utilitywarehouse/hearth-react-icons@0.4.0

## 0.8.0

### Minor Changes

- [#477](https://github.com/utilitywarehouse/hearth/pull/477) [`1e9001d`](https://github.com/utilitywarehouse/hearth/commit/1e9001d7790427f4fe80991093e116b80da58f57) Thanks [@robphoenix](https://github.com/robphoenix)! - Refactor `SectionHeader` & `List` APIs.

  Both `SectionHeader` and `List` now have a single `link` prop, which accepts a
  `Link` component to be rendered. All other `link` prefixed props have been
  removed and are now handled directly by the Link component, including the
  rendering of child icons.

  ```tsx
  <SectionHeader
    heading="Heading"
    helperText="Helper text"
    link={
      <Link>
        Link text
        <ChevronRightSmallIcon />
      </Link>
    }
  />
  ```

## 0.7.0

### Minor Changes

- [#428](https://github.com/utilitywarehouse/hearth/pull/428) [`8486120`](https://github.com/utilitywarehouse/hearth/commit/848612059721f1b524a0c659907b2994c85079ef) Thanks [@dorota-uw](https://github.com/dorota-uw)! - Added image prop to radio/checkbox

- [#470](https://github.com/utilitywarehouse/hearth/pull/470) [`6a27b8b`](https://github.com/utilitywarehouse/hearth/commit/6a27b8b8c6c8b97255801963815f8bbbd015a835) Thanks [@robphoenix](https://github.com/robphoenix)! - Badge updates. This is a breaking change.
  - Add `size` prop
  - Change font family, font size & line-height
  - Rename `solid` variant to `emphasis`
  - Add `subtle` variant
  - Add colorSchemes: `pig`, `highlight`, `energy`, `mobile`, `broadband`,
    `insurance`, `cashback`

- [#438](https://github.com/utilitywarehouse/hearth/pull/438) [`53327a6`](https://github.com/utilitywarehouse/hearth/commit/53327a6011799fb681569c42fc1fcd03bcfb481b) Thanks [@robphoenix](https://github.com/robphoenix)! - Rename `colorScheme` prop values. This is a breaking change.

  The values for the `colorScheme` prop have been updated to reflect the
  introduction of semantic design tokens. The values have been renamed as below:
  - `white` -> `neutralStrong`
  - `warmWhite` -> `neutralSubtle`
  - `blue` -> `info`
  - `green` -> `positive`
  - `green` -> `affirmative`
  - `red` -> `danger`
  - `red` -> `destructive`
  - `orange` -> `warning`
  - `yellow` -> `highlight`
  - `grey` -> `functional`

  The changes will be dependent on the intent and usage of specific components.
  The following components are included in this change:
  - `Alert`
  - `Badge`
  - `Button`
  - `IconButton`
  - `Card`
  - `List`

  You will need to update all usages of the above components.

- [#473](https://github.com/utilitywarehouse/hearth/pull/473) [`dcd34d0`](https://github.com/utilitywarehouse/hearth/commit/dcd34d0b4c1e8223b2b07667cb81407ba2f197eb) Thanks [@robphoenix](https://github.com/robphoenix)! - Refactor token CSS & Browser files. This is a breaking change, only affecting
  usage of CSS and browser JS tokens.
  - Individual component files have been combined into a single components tokens
    file.
  - Typography and Device tokens (mobile, tablet & desktop) have been included in
    the components tokens file.
  - Layout spacing tokens have been included in the space tokens file.
  - Line-height & letter-spacing tokens have been included in the font tokens
    file.

  There is now a more concise set of individual tokens files:
  - `border.{css,ts}`
  - `color.{css,ts}`
  - `components.{css,ts}`
  - `font.{css,ts}`
  - `semantic.{css,ts}`
  - `space.{css,ts}`

  This change will only affect you if you are importing tokens via specific file
  imports. This change does not affect you if you are importing the complete set
  of design tokens from an index impyou if you are importing the complete set of
  design tokens from an index import.

### Patch Changes

- [#474](https://github.com/utilitywarehouse/hearth/pull/474) [`e04cb1a`](https://github.com/utilitywarehouse/hearth/commit/e04cb1a8cac1e341f63d116602626accbfbe3778) Thanks [@robphoenix](https://github.com/robphoenix)! - Add 'highlight' & 'pig' colorSchemes to `Card` component.

## 0.6.3

### Patch Changes

- [#453](https://github.com/utilitywarehouse/hearth/pull/453) [`4450350`](https://github.com/utilitywarehouse/hearth/commit/445035075c4797de2d7dba942312fea9b6a70850) Thanks [@robphoenix](https://github.com/robphoenix)! - Hearth React Icons has been moved from a peer dependency to a direct dependency.

## 0.6.2

### Patch Changes

- [#434](https://github.com/utilitywarehouse/hearth/pull/434) [`9e845f3`](https://github.com/utilitywarehouse/hearth/commit/9e845f3d428ce052547b9aa33e553a2a45abe4a6) Thanks [@robphoenix](https://github.com/robphoenix)! - Update `Alert` component to use semantic tokens.

## 0.6.1

### Patch Changes

- Updated dependencies [[`4610349`](https://github.com/utilitywarehouse/hearth/commit/4610349c446ad97851327cac4adc75953ff0234b)]:
  - @utilitywarehouse/hearth-css-reset@0.1.0

## 0.6.0

### Minor Changes

- [#409](https://github.com/utilitywarehouse/hearth/pull/409) [`705fabd`](https://github.com/utilitywarehouse/hearth/commit/705fabd5f2eb4e3d810e31b7b0dbd95acf6abc92) Thanks [@dorota-uw](https://github.com/dorota-uw)! - New component: SectionHeader

### Patch Changes

- [#405](https://github.com/utilitywarehouse/hearth/pull/405) [`53348d8`](https://github.com/utilitywarehouse/hearth/commit/53348d85f7c1761e25608075f1302cdee75f7636) Thanks [@dorota-uw](https://github.com/dorota-uw)! - Aded useMediaQuery to exports

- [#413](https://github.com/utilitywarehouse/hearth/pull/413) [`bb2ec8d`](https://github.com/utilitywarehouse/hearth/commit/bb2ec8d2c959440b765fb15c5563313a4d9194bf) Thanks [@dorota-uw](https://github.com/dorota-uw)! - Additional parameters for SectionHeader

## 0.5.0

### Minor Changes

- [#392](https://github.com/utilitywarehouse/hearth/pull/392) [`a5799b5`](https://github.com/utilitywarehouse/hearth/commit/a5799b57eabd594bfc36c4dd88beb3d01f840855) Thanks [@jordmccord](https://github.com/jordmccord)! - Adds `Alert` component

### Patch Changes

- [#399](https://github.com/utilitywarehouse/hearth/pull/399) [`29e0fad`](https://github.com/utilitywarehouse/hearth/commit/29e0fada11caa73942215e943e27007f252a3510) Thanks [@dorota-uw](https://github.com/dorota-uw)! - Minor CSS fixes

- [#400](https://github.com/utilitywarehouse/hearth/pull/400) [`e24b717`](https://github.com/utilitywarehouse/hearth/commit/e24b717a1ff7b1f82a39d0bf51b53ebfe8c508d0) Thanks [@jordmccord](https://github.com/jordmccord)! - Copies fixed tokens to from tokens package

## 0.4.1

### Patch Changes

- [#389](https://github.com/utilitywarehouse/hearth/pull/389) [`7bfe96e`](https://github.com/utilitywarehouse/hearth/commit/7bfe96e2725e0cf28b1dd000113b7b9a8a719ee4) Thanks [@robphoenix](https://github.com/robphoenix)! - Minor `ListItem` updates

## 0.4.0

### Minor Changes

- [#384](https://github.com/utilitywarehouse/hearth/pull/384) [`f245ac6`](https://github.com/utilitywarehouse/hearth/commit/f245ac6bf973bea29c75e05ef497b350342ac446) Thanks [@robphoenix](https://github.com/robphoenix)! - Rename `Dialog` to `Modal`

### Patch Changes

- [#385](https://github.com/utilitywarehouse/hearth/pull/385) [`a299b84`](https://github.com/utilitywarehouse/hearth/commit/a299b8497c1359397d66440101df4079f212aedc) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix opacity on `Modal`

- [#386](https://github.com/utilitywarehouse/hearth/pull/386) [`536c180`](https://github.com/utilitywarehouse/hearth/commit/536c180c4ec9dd258b35c5ab6450493153f84ac3) Thanks [@robphoenix](https://github.com/robphoenix)! - Refactor `ListItem` API to be more ergonomic

- Updated dependencies [[`a299b84`](https://github.com/utilitywarehouse/hearth/commit/a299b8497c1359397d66440101df4079f212aedc)]:
  - @utilitywarehouse/hearth-css-reset@0.0.4

## 0.3.0

### Minor Changes

- [#380](https://github.com/utilitywarehouse/hearth/pull/380) [`bcd134d`](https://github.com/utilitywarehouse/hearth/commit/bcd134dd0244610fbe620d61521ec80e4da77432) Thanks [@robphoenix](https://github.com/robphoenix)! - Remove hearth-tokens dependency in favour of copying CSS tokens directly into hearth-react

### Patch Changes

- [#336](https://github.com/utilitywarehouse/hearth/pull/336) [`bee5a98`](https://github.com/utilitywarehouse/hearth/commit/bee5a98654407abed24c68d46b0ea8a13d109ff3) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `Dialog` component

## 0.2.4

### Patch Changes

- [#376](https://github.com/utilitywarehouse/hearth/pull/376) [`15a44b7`](https://github.com/utilitywarehouse/hearth/commit/15a44b72d44f8c938736d3a36f492d0c5c5e12cd) Thanks [@robphoenix](https://github.com/robphoenix)! - This change eases the getting started process, and the tokens release process, by including the CSS Reset and tokens CSS in the React library, making them dependencies rather than peer dependencies.

## 0.2.3

### Patch Changes

- [#364](https://github.com/utilitywarehouse/hearth/pull/364) [`b13601c`](https://github.com/utilitywarehouse/hearth/commit/b13601c2fb5514bed981b8d4c5e953e7d0278d90) Thanks [@robphoenix](https://github.com/robphoenix)! - Implement colour tokens changes in Hearth React

- Updated dependencies [[`9209c2c`](https://github.com/utilitywarehouse/hearth/commit/9209c2ca44723bb34530afa04e27345912de8309)]:
  - @utilitywarehouse/hearth-tokens@0.0.4

## 0.2.2

### Patch Changes

- [#356](https://github.com/utilitywarehouse/hearth/pull/356) [`9fc957a`](https://github.com/utilitywarehouse/hearth/commit/9fc957ae46165c48cff27b08bfeb9f2384a1d5a1) Thanks [@robphoenix](https://github.com/robphoenix)! - Remove `ListItem` padding when not inside a Card container

## 0.2.1

### Patch Changes

- Updated dependencies [[`f15f6b9`](https://github.com/utilitywarehouse/hearth/commit/f15f6b98f9b679fb3953457d53aad056efbde66a)]:
  - @utilitywarehouse/hearth-tokens@0.0.3

## 0.2.0

### Minor Changes

- [#344](https://github.com/utilitywarehouse/hearth/pull/344) [`2b00d31`](https://github.com/utilitywarehouse/hearth/commit/2b00d3121bbc8ecd42e1d14fc4bedeb6e8cacd22) Thanks [@robphoenix](https://github.com/robphoenix)! - Remove public `Fieldset` component

### Patch Changes

- [#340](https://github.com/utilitywarehouse/hearth/pull/340) [`37752fd`](https://github.com/utilitywarehouse/hearth/commit/37752fd19150e8f87de3456ab8e6caea6f7bf031) Thanks [@robphoenix](https://github.com/robphoenix)! - Add `paddingNone` prop to Button component

- [#340](https://github.com/utilitywarehouse/hearth/pull/340) [`37752fd`](https://github.com/utilitywarehouse/hearth/commit/37752fd19150e8f87de3456ab8e6caea6f7bf031) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix full width `emphasis` Button

- [#344](https://github.com/utilitywarehouse/hearth/pull/344) [`2b00d31`](https://github.com/utilitywarehouse/hearth/commit/2b00d3121bbc8ecd42e1d14fc4bedeb6e8cacd22) Thanks [@robphoenix](https://github.com/robphoenix)! - Fix `TextInput` aria-describedby

- [#344](https://github.com/utilitywarehouse/hearth/pull/344) [`2b00d31`](https://github.com/utilitywarehouse/hearth/commit/2b00d3121bbc8ecd42e1d14fc4bedeb6e8cacd22) Thanks [@robphoenix](https://github.com/robphoenix)! - Remove `width` prop from CheckboxGroup & RadioGroup

- [#340](https://github.com/utilitywarehouse/hearth/pull/340) [`37752fd`](https://github.com/utilitywarehouse/hearth/commit/37752fd19150e8f87de3456ab8e6caea6f7bf031) Thanks [@robphoenix](https://github.com/robphoenix)! - Update Solid yellow inverted button appearance

## 0.1.0

### Minor Changes

- [#332](https://github.com/utilitywarehouse/hearth/pull/332) [`84fc288`](https://github.com/utilitywarehouse/hearth/commit/84fc2881c8145b3996d8b777bb10f89d3894aca6) Thanks [@robphoenix](https://github.com/robphoenix)! - Remove `FormFieldGroup`, moving functionality into `Fieldset`

### Patch Changes

- [#335](https://github.com/utilitywarehouse/hearth/pull/335) [`3760552`](https://github.com/utilitywarehouse/hearth/commit/376055238111998b98ceacee8a5188bb0b854604) Thanks [@robphoenix](https://github.com/robphoenix)! - Update radix-ui deps

## 0.0.5

### Patch Changes

- [#329](https://github.com/utilitywarehouse/hearth/pull/329) [`7095cb5`](https://github.com/utilitywarehouse/hearth/commit/7095cb58d56a2013d44695900601381832e33a81) Thanks [@robphoenix](https://github.com/robphoenix)! - Update `Button` width

- [#328](https://github.com/utilitywarehouse/hearth/pull/328) [`93d4c42`](https://github.com/utilitywarehouse/hearth/commit/93d4c4255c5c65c301ffe5c6c51e4421536f5ad9) Thanks [@robphoenix](https://github.com/robphoenix)! - Update Radix UI dependencies

## 0.0.4

### Patch Changes

- [#323](https://github.com/utilitywarehouse/hearth/pull/323) [`2fe3180`](https://github.com/utilitywarehouse/hearth/commit/2fe31804a1b82816a6883b4b02235c5914696ac2) Thanks [@robphoenix](https://github.com/robphoenix)! - Update `ButtonBase` props to guard against using `asChild` with the emphasis variant

- [#326](https://github.com/utilitywarehouse/hearth/pull/326) [`2b84c74`](https://github.com/utilitywarehouse/hearth/commit/2b84c74ff3c654f335a2586aff87ec162a384d0e) Thanks [@robphoenix](https://github.com/robphoenix)! - Remove responsiveness from `textTransform` prop

- [#322](https://github.com/utilitywarehouse/hearth/pull/322) [`c2f4396`](https://github.com/utilitywarehouse/hearth/commit/c2f439679a181672f259469005336b10e3a1a105) Thanks [@robphoenix](https://github.com/robphoenix)! - Add missing height and width CSS classes

- [#325](https://github.com/utilitywarehouse/hearth/pull/325) [`78724b7`](https://github.com/utilitywarehouse/hearth/commit/78724b7bb9a2fc24364b65341ffcb1f4cec396f2) Thanks [@robphoenix](https://github.com/robphoenix)! - Clarify flex and grid align & justify props

## 0.0.3

### Patch Changes

- Updated dependencies [[`227db31`](https://github.com/utilitywarehouse/hearth/commit/227db31e5f07d1377db2fee01196e9342713911d)]:
  - @utilitywarehouse/hearth-tokens@0.0.2

## 0.0.2

### Patch Changes

- [#308](https://github.com/utilitywarehouse/hearth/pull/308) [`87b3423`](https://github.com/utilitywarehouse/hearth/commit/87b342367903387b9e170aec16c7b40a05067a4f) Thanks [@robphoenix](https://github.com/robphoenix)! - Update react dependency

- Updated dependencies [[`87b3423`](https://github.com/utilitywarehouse/hearth/commit/87b342367903387b9e170aec16c7b40a05067a4f)]:
  - @utilitywarehouse/hearth-react-icons@0.1.1

## 0.0.1

### Patch Changes

- [#304](https://github.com/utilitywarehouse/hearth/pull/304) [`5810141`](https://github.com/utilitywarehouse/hearth/commit/5810141353f0f96c4d651c0679edabd9b7e027d2) Thanks [@robphoenix](https://github.com/robphoenix)! - Release bump

- [#304](https://github.com/utilitywarehouse/hearth/pull/304) [`5810141`](https://github.com/utilitywarehouse/hearth/commit/5810141353f0f96c4d651c0679edabd9b7e027d2) Thanks [@robphoenix](https://github.com/robphoenix)! - Exploring release options

- [#302](https://github.com/utilitywarehouse/hearth/pull/302) [`7ad972a`](https://github.com/utilitywarehouse/hearth/commit/7ad972a504a6b6354fdd24f040031eb6251533c1) Thanks [@robphoenix](https://github.com/robphoenix)! - Initial alpha release
