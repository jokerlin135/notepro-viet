import { render, screen } from '@testing-library/react-native';

import HomeScreen from '../app/index';

describe('app shell', () => {
  it('renders the NotePro placeholder screen', () => {
    render(<HomeScreen />);

    expect(screen.getByText('NotePro')).toBeTruthy();
  });
});
