import { debounce } from '../lib/utils/debounce';

describe('debounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('should debounce a function', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc();
    debouncedFunc();
    debouncedFunc();

    // At this point, the function should not have been called yet
    expect(func).not.toHaveBeenCalled();

    // Fast-forward time by 500ms
    jest.advanceTimersByTime(500);
    expect(func).not.toHaveBeenCalled();

    // Fast-forward time by another 500ms (total 1000ms)
    jest.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(1);
  });

  it('should call the function with the latest arguments', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc(1);
    debouncedFunc(2);
    debouncedFunc(3);

    jest.advanceTimersByTime(1000);

    expect(func).toHaveBeenCalledWith(3);
  });

  it('should not call the function if called again before delay', () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 1000);

    debouncedFunc();
    jest.advanceTimersByTime(500);
    debouncedFunc(); // Call again before delay
    jest.advanceTimersByTime(500);
    expect(func).not.toHaveBeenCalled(); // Should not have been called yet

    jest.advanceTimersByTime(500); // Total 1500ms from first call, 1000ms from last
    expect(func).toHaveBeenCalledTimes(1);
  });
});
