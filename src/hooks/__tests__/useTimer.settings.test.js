/**
 * @jest-environment jsdom
 */
import pkg from '@jest/globals';
const { describe, test, expect } = pkg;
import { renderHook, act } from '@testing-library/react';
import { useTimer } from '../useTimer';

const time = (hours, minutes, seconds) => ({ hours, minutes, seconds });

const render = (props) => renderHook(
  ({ minutes, type }) => useTimer(0, minutes, 0, type),
  { initialProps: { minutes: 5, type: 'countdown', ...props } }
);

describe('useTimer and settings changes', () => {
  test('a stopped countdown follows the configured time', () => {
    const { result, rerender } = render();
    rerender({ minutes: 8, type: 'countdown' });
    expect(result.current.timerTime).toEqual(time(0, 8, 0));
    expect(result.current.getLastPopupValues()).toEqual(time(0, 8, 0));
  });

  test('a chronometer starts from zero, also after switching type', () => {
    expect(render({ type: 'chronometer' }).result.current.timerTime).toEqual(time(0, 0, 0));

    const { result, rerender } = render();
    rerender({ minutes: 5, type: 'chronometer' });
    expect(result.current.timerTime).toEqual(time(0, 0, 0));
  });

  test('a manually set time is kept when settings change', () => {
    const { result, rerender } = render();
    act(() => result.current.setTimeManually(time(0, 1, 30)));
    rerender({ minutes: 8, type: 'countdown' });
    expect(result.current.timerTime).toEqual(time(0, 1, 30));
    expect(result.current.getLastPopupValues()).toEqual(time(0, 1, 30));
  });

  test('a paused countdown keeps its remaining time when settings change', () => {
    const { result, rerender } = render();
    act(() => result.current.startTimer());
    act(() => result.current.setTimerTime(time(0, 3, 0)));
    act(() => result.current.pauseTimer());
    rerender({ minutes: 8, type: 'countdown' });
    expect(result.current.timerTime).toEqual(time(0, 3, 0));
  });
});
