import { fireEvent, render } from '@testing-library/react-native';

import { ReminderDateScreen } from '../ReminderDateScreen';

describe('ReminderDateScreen', () => {
  it('clamps invalid days when the selected month only has 29 days', () => {
    const onConfirm = jest.fn();
    const { getByTestId, queryByTestId, getByText } = render(
      <ReminderDateScreen
        initialSelection={{ isLeapMonth: false, lunarDay: 30, lunarMonth: 1 }}
        onBack={jest.fn()}
        onConfirm={onConfirm}
        solarYear={2026}
      />
    );

    fireEvent.press(getByTestId('lunar-month-option-2'));

    expect(queryByTestId('lunar-day-option-30')).toBeNull();
    expect(getByText('Năm nay: 16/04/2026')).toBeTruthy();

    fireEvent.press(getByTestId('save-reminder-button'));

    expect(onConfirm).toHaveBeenCalledWith({
      isLeapMonth: false,
      lunarDay: 29,
      lunarMonth: 2,
    });
  });

  it('shows the leap-month toggle only for current-year supported months and updates preview live', () => {
    const { getByTestId, getByText, queryByTestId } = render(
      <ReminderDateScreen
        initialSelection={{ isLeapMonth: false, lunarDay: 1, lunarMonth: 5 }}
        onBack={jest.fn()}
        onConfirm={jest.fn()}
        solarYear={2025}
      />
    );

    expect(queryByTestId('leap-month-toggle')).toBeNull();

    fireEvent.press(getByTestId('lunar-month-option-6'));

    expect(getByTestId('leap-month-toggle')).toBeTruthy();
    expect(getByText('Năm nay: 25/06/2025')).toBeTruthy();

    fireEvent.press(getByTestId('leap-month-toggle'));

    expect(getByText('Năm nay: 25/07/2025')).toBeTruthy();
  });
});
