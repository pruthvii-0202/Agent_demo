import { logError } from '../utils/logger';

describe('Logger', () => {
  it('should log errors properly', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    logError('Test error', { error: 'some error details' });
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});