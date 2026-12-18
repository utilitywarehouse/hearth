# Nav Modal

The `NavModal` component is the screen-based modal layout for navigation flows. Use it when a screen is already being presented by React Navigation with `presentation: 'modal'` or `presentation: 'fullScreenModal'` and you want Hearth's modal structure, actions, and Android close animation support.

If you need a bottom-sheet modal that you present with a ref, use `Modal` instead.

- [Playground](#playground)
- [Usage](#usage)
- [Props](#props)
- [Features](#features)
- [Accessibility](#accessibility)
- [Examples](#examples)

## Playground

```tsx
// Example usage
<View style={Platform.OS === 'web' ? { width: 400, height: 720 } : { flex: 1 }}>
  <NavModal {...args}>
    <Box gap="200">
      <BodyText>This is a navigation modal with content.</BodyText>
      <BodyText>Use it for React Navigation modal screens instead of bottom sheets.</BodyText>
    </Box>
  </NavModal>
</View>
```

## Usage

```tsx
// Example usage
import { useNavigation } from '@react-navigation/native';
import type { NavigationAction } from '@react-navigation/native';
import { useCallback, useEffect, useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import {
  BodyText,
  Heading,
  InlineLink,
  NavModal,
  type NavModalRef,
} from '@utilitywarehouse/hearth-react-native';

export default function ModalScreen({ onClose }: { onClose?: () => void }) {
  const modalRef = useRef<NavModalRef>(null);
  const navigation = useNavigation();
  const isClosingRef = useRef(false);

  const handleClose = useCallback(
    (action?: NavigationAction) => {
      if (Platform.OS === 'ios') {
        if (onClose) {
          onClose();
        } else {
          navigation.goBack();
        }

        return;
      }

      if (isClosingRef.current) {
        return;
      }

      isClosingRef.current = true;
      modalRef.current?.triggerCloseAnimation?.();

      setTimeout(() => {
        if (onClose) {
          onClose();
        } else if (action) {
          navigation.dispatch(action);
        } else {
          navigation.goBack();
        }
      }, 100);
    },
    [navigation, onClose]
  );

  useEffect(() => {
    if (Platform.OS === 'android') {
      const unsubscribe = navigation.addListener('beforeRemove', e => {
        if (!isClosingRef.current) {
          e.preventDefault();
          handleClose(e.data.action);
        }
      });

      return unsubscribe;
    }
  }, [handleClose, navigation]);

  return (
    <NavModal
      ref={modalRef}
      onPressCloseButton={handleClose}
      primaryButtonText="Action"
      onPressPrimaryButton={handleClose}
      secondaryButtonText="Cancel"
      onPressSecondaryButton={handleClose}
    >
      <View style={styles.container}>
        <Heading size="xl">This is a modal</Heading>
        <BodyText>
          <InlineLink onPress={handleClose} style={styles.link}>
            Go to home screen
          </InlineLink>
        </BodyText>
      </View>
    </NavModal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
```

## Props

`NavModal` supports Hearth's modal content props plus the navigation-specific `background`, `scrollable`, and `presentation` options. Set `presentation` to the same value you pass to React Navigation so `NavModal` can match the route's sheet-style or full-screen layout. It does not take bottom-sheet props such as `snapPoints`, and it does not manage its own dismissal. Your screen or navigator owns closing behavior.

| Property                 | Type                                                                                                             | Description                                                                                                                                                                                      | Default        |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| `heading`                | `string`                                                                                                         | Heading text shown at the top of the modal when no `image` is provided.                                                                                                                          | -              |
| `description`            | `ReactNode`                                                                                                      | Supporting text shown below the heading when no `image` is provided. Pass a string for the default styling, or JSX for custom content.                                                           | -              |
| `showCloseButton`        | `boolean`                                                                                                        | Whether to render the close button in the top-right corner.                                                                                                                                      | `true`         |
| `primaryButtonText`      | `string`                                                                                                         | Label for the primary action button.                                                                                                                                                             | -              |
| `secondaryButtonText`    | `string`                                                                                                         | Label for the secondary action button.                                                                                                                                                           | -              |
| `onPressPrimaryButton`   | `() => void`                                                                                                     | Called when the primary action button is pressed.                                                                                                                                                | -              |
| `onPressSecondaryButton` | `() => void`                                                                                                     | Called when the secondary action button is pressed.                                                                                                                                              | -              |
| `onPressCloseButton`     | `() => void`                                                                                                     | Called when the close button is pressed.                                                                                                                                                         | -              |
| `onPressBackButton`      | `() => void`                                                                                                     | Called when the back button is pressed. The back button is only rendered when this is provided.                                                                                                  | -              |
| `backButtonProps`        | `Omit<UnstyledIconButtonProps, 'children'>`                                                                      | Extra props forwarded to the back button.                                                                                                                                                        | -              |
| `primaryButtonProps`     | `Omit<ButtonWithoutChildrenProps, 'children'>`                                                                   | Extra props forwarded to the primary button.                                                                                                                                                     | -              |
| `secondaryButtonProps`   | `Omit<ButtonWithoutChildrenProps, 'children'>`                                                                   | Extra props forwarded to the secondary button.                                                                                                                                                   | -              |
| `footer`                 | `ReactNode`                                                                                                      | Custom footer content that replaces the built-in action buttons.                                                                                                                                 | -              |
| `footerStyle`            | `StyleProp<ViewStyle>`                                                                                           | Styles applied to the footer container, useful for sticky footer shadows or extra spacing.                                                                                                       | -              |
| `closeButtonProps`       | `Omit<UnstyledIconButtonProps, 'children'>`                                                                      | Extra props forwarded to the close button.                                                                                                                                                       | -              |
| `loading`                | `boolean`                                                                                                        | Replaces the content with a loading state and spinner.                                                                                                                                           | `false`        |
| `loadingHeading`         | `string`                                                                                                         | Heading text shown while `loading` is true.                                                                                                                                                      | `'Loading...'` |
| `loadingDescription`     | `string`                                                                                                         | Supporting text shown below the heading while `loading` is true.                                                                                                                                 | -              |
| `image`                  | `ReactNode`                                                                                                      | Optional image or illustration shown above the text content.                                                                                                                                     | -              |
| `children`               | `ReactNode`                                                                                                      | Content rendered inside the modal body.                                                                                                                                                          | -              |
| `stickyFooter`           | `boolean`                                                                                                        | Keeps action buttons pinned to the bottom instead of flowing with the content.                                                                                                                   | `true`         |
| `background`             | `'default' /\| 'brand' /\| 'primary'`                                                                            | Switches between the default surface background, the brand background, and the primary background treatment.                                                                                     | `'default'`    |
| `scrollable`             | `boolean`                                                                                                        | Wraps the content area in a `ScrollView`. Set this to `false` for custom layouts that should not scroll.                                                                                         | `true`         |
| `presentation`           | `'modal' \| 'fullScreenModal' \| 'transparentModal' `<br />` \| 'containedModal' \| 'containedTransparentModal'` | Matches the React Navigation screen presentation. `fullScreenModal` uses the full-screen layout; the other values use the sheet-style layout.                                                    | `'modal'`      |
| `useSafeAreaInsets`      | `boolean`                                                                                                        | Whether to apply safe area insets as padding within the component. This is enabled by default to fix full-screen presentation padding but can be disabled if you want to manage insets yourself. | `true`         |
| `scrollViewProps`        | `ScrollViewProps`                                                                                                | Extra props forwarded to the `ScrollView` wrapping the modal content when `scrollable` is true.                                                                                                  | -              |

When `footer` is provided, the primary and secondary button props are not available. Compose the footer actions directly inside the custom footer instead.

## Accessibility

`NavModal` keeps the same heading, description, button labeling, and loading-state support as `Modal`, but it does not force accessibility focus on mount. Because this component is used on a navigation-presented screen, React Navigation and the platform own the initial screen focus behavior.

## Examples

| ios | android |
| --- | ------- |
|     |         |

### Back Button

No back button is shown by default. Pass `onPressBackButton` to render one on the left of the header; the handler runs when it is pressed. Use `backButtonProps` to customise it, for example the `accessibilityLabel`.

```tsx
// Example usage
<View style={Platform.OS === 'web' ? { width: 400, height: 720 } : { flex: 1 }}>
  <NavModal {...args}>
    <Box gap="200">
      <BodyText>The back button appears when `onPressBackButton` is passed.</BodyText>
    </Box>
  </NavModal>
</View>
```

```tsx
// Example usage
<NavModal
  heading="Step 2"
  description="Go back to the previous step."
  onPressBackButton={() => navigation.goBack()}
  onPressCloseButton={() => navigation.getParent()?.goBack()}
/>
```

### Brand Background

```tsx
// Example usage
<View style={Platform.OS === 'web' ? { width: 400, height: 720 } : { flex: 1 }}>
  <NavModal {...args}>
    <Box gap="200">
      <BodyText inverted>Brand background content stays readable with inverted text.</BodyText>
      <BodyText inverted>Buttons and the close icon also invert automatically.</BodyText>
    </Box>
  </NavModal>
</View>
```

### Primary Background

```tsx
// Example usage
<View style={Platform.OS === 'web' ? { width: 400, height: 720 } : { flex: 1 }}>
  <NavModal {...args}>
    <Box gap="200">
      <BodyText>This is a navigation modal with the primary background.</BodyText>
    </Box>
  </NavModal>
</View>
```

### Full-Screen Presentation

```tsx
// Example usage
<View style={Platform.OS === 'web' ? { width: 400, height: 720 } : { flex: 1 }}>
  <NavModal {...args}>
    <Box gap="200">
      <BodyText>This uses the full-screen navigation modal presentation.</BodyText>
      <BodyText>The content switches away from the sheet-style card treatment.</BodyText>
    </Box>
  </NavModal>
</View>
```

### Sticky Custom Footer

```tsx
// Example usage
<View style={Platform.OS === 'web' ? { width: 400, height: 720 } : { flex: 1 }}>
  <NavModal
    heading="Confirm changes"
    description="This example replaces the default buttons with a custom sticky footer."
    footer={
      <Flex direction="row" spacing="md">
        <Button variant="outline" colorScheme="functional" style={{ flex: 1 }}>
          Back
        </Button>
        <Button style={{ flex: 1 }}>Continue</Button>
      </Flex>
    }
    footerStyle={{
      boxShadow: '0px -6px 12px rgba(16, 24, 40, 0.12)',
    }}
  >
    <Box gap="200">
      <BodyText>This sticky footer stays pinned while the body content scrolls.</BodyText>
      <BodyText>Use the footer prop when you need custom layouts or custom buttons.</BodyText>
    </Box>
  </NavModal>
</View>
```

```tsx
// Example usage
<NavModal
  heading="Confirm changes"
  description="Use a custom sticky footer when your actions need a custom layout."
  footer={
    <Flex direction="row" spacing="md">
      <Button variant="outline" colorScheme="functional" style={{ flex: 1 }}>
        Back
      </Button>
      <Button style={{ flex: 1 }}>Continue</Button>
    </Flex>
  }
  footerStyle={{
    boxShadow: '0px -6px 12px rgba(16, 24, 40, 0.12)',
  }}
>
  <BodyText>This sticky footer stays pinned while the content scrolls.</BodyText>
</NavModal>
```

### JSX Description

`description` accepts a string for the default text styling, or JSX when you need custom content such as a link.

```tsx
// Example usage
<NavModal
  heading="Update available"
  description={
    <BodyText>
      Read the <InlineLink onPress={() => {}}>release notes</InlineLink> before updating.
    </BodyText>
  }
/>
```
