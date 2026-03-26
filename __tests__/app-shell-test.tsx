import { render, screen } from '@testing-library/react-native';

import HomeScreen from '../app/index';

jest.mock('expo-router', () => ({
  useFocusEffect: (effect: () => void | (() => void)) => {
    const React = require('react');
    React.useEffect(() => effect(), [effect]);
  },
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
  }),
}));

describe('app shell', () => {
  it('renders the NotePro placeholder screen', () => {
    render(<HomeScreen />);

    expect(screen.getByText('NotePro')).toBeTruthy();
  });
});
