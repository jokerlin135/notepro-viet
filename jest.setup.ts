jest.mock('react-native-nitro-modules', () => ({
  NitroModules: {
    createHybridObject: jest.fn(() => {
      throw new Error('NitroModules should not be used in Jest');
    }),
  },
}));

jest.mock('react-native-worklets', () => ({
  RuntimeKind: {
    ReactNative: 'react-native',
  },
  WorkletsModule: {},
  callMicrotasks: jest.fn(),
  createSerializable: <T>(value: T) => value,
  createSynchronizable: <T>(value: T) => value,
  executeOnUIRuntimeSync: <T>(worklet: () => T) => worklet(),
  getRuntimeKind: () => 'react-native',
  isSerializableRef: () => false,
  isShareableRef: () => false,
  isSynchronizable: () => false,
  isWorkletFunction: () => true,
  makeShareable: <T>(value: T) => value,
  makeShareableCloneOnUIRecursive: <T>(value: T) => value,
  makeShareableCloneRecursive: <T>(value: T) => value,
  registerCustomSerializable: jest.fn(),
  runOnJS: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  runOnRuntime: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  runOnUI: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  runOnUIAsync: <T extends (...args: never[]) => unknown>(fn: T) => Promise.resolve(fn),
  runOnUISync: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  scheduleOnRN: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  scheduleOnRuntime: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  scheduleOnUI: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  serializableMappingCache: new Map(),
  shareableMappingCache: new Map(),
}));

jest.mock('react-native-reanimated', () => {
  const Animated = require('react-native').Animated;

  const mock = {
    View: Animated.View,
    Text: Animated.Text,
    Image: Animated.Image,
    ScrollView: Animated.ScrollView,
    FlatList: Animated.FlatList,
    createAnimatedComponent: (Component: unknown) => Component,
    useAnimatedProps: () => ({}),
    useAnimatedStyle: () => ({}),
    useDerivedValue: <T>(processor: () => T) => ({ value: processor() }),
    useSharedValue: <T>(value: T) => ({ value }),
    useAnimatedReaction: jest.fn(),
    useAnimatedRef: () => ({ current: null }),
    useScrollViewOffset: () => ({ value: 0 }),
    withDelay: (_delayMs: number, value: unknown) => value,
    withRepeat: (value: unknown) => value,
    withSequence: (...values: unknown[]) => values[values.length - 1],
    withSpring: (value: unknown) => value,
    withTiming: (value: unknown) => value,
    cancelAnimation: jest.fn(),
    interpolate: jest.fn(),
    interpolateColor: jest.fn(),
    measure: jest.fn(),
    scrollTo: jest.fn(),
    runOnJS: <T extends (...args: never[]) => unknown>(fn: T) => fn,
    runOnUI: <T extends (...args: never[]) => unknown>(fn: T) => fn,
    Extrapolation: {},
    ReduceMotion: {
      System: 'system',
      Always: 'always',
      Never: 'never',
    },
    Easing: {
      linear: (value: number) => value,
      ease: (value: number) => value,
      in: <T>(value: T) => value,
      out: <T>(value: T) => value,
      inOut: <T>(value: T) => value,
      bezier: () => ({ factory: (value: number) => value }),
    },
  };

  return {
    __esModule: true,
    ...mock,
    default: {
      ...mock,
      call: jest.fn(),
    },
  };
});

jest.mock('react-native-view-shot', () => {
  const React = require('react');
  const { View } = require('react-native');

  const MockViewShot = React.forwardRef((props: Record<string, unknown>, ref: unknown) => {
    React.useImperativeHandle(ref, () => ({
      capture: async () => 'file:///mock-share-card.png',
    }));

    return React.createElement(View, props, props.children);
  });

  return {
    __esModule: true,
    captureRef: jest.fn(async () => 'file:///mock-share-card.png'),
    captureScreen: jest.fn(async () => 'file:///mock-screen.png'),
    default: MockViewShot,
    releaseCapture: jest.fn(),
  };
});

jest.mock('expo-notifications', () => ({
  __esModule: true,
  AndroidImportance: {
    DEFAULT: 5,
    HIGH: 6,
  },
  AndroidNotificationPriority: {
    DEFAULT: 'default',
    HIGH: 'high',
  },
  SchedulableTriggerInputTypes: {
    DATE: 'date',
  },
  addNotificationResponseReceivedListener: jest.fn(() => ({
    remove: jest.fn(),
  })),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => undefined),
  cancelScheduledNotificationAsync: jest.fn(async () => undefined),
  clearLastNotificationResponse: jest.fn(),
  getAllScheduledNotificationsAsync: jest.fn(async () => []),
  getLastNotificationResponse: jest.fn(() => null),
  getPermissionsAsync: jest.fn(async () => ({
    canAskAgain: true,
    granted: true,
    status: 'granted',
  })),
  requestPermissionsAsync: jest.fn(async () => ({
    canAskAgain: true,
    granted: true,
    status: 'granted',
  })),
  scheduleNotificationAsync: jest.fn(async (request: { identifier?: string }) => request.identifier ?? 'scheduled'),
  setNotificationChannelAsync: jest.fn(async () => null),
  setNotificationHandler: jest.fn(),
}));
