import { registerServiceWorker } from './service-worker';

describe('registerServiceWorker', () => {
  function fakes(readyState: DocumentReadyState) {
    const register = vi.fn(() => Promise.resolve({} as ServiceWorkerRegistration));
    const listeners: (() => void)[] = [];
    const page = {
      document: { readyState },
      addEventListener: vi.fn((_type: string, listener: () => void) => listeners.push(listener)),
    };
    return { register, listeners, page };
  }

  it('waits for the page to load before registering', () => {
    const { register, listeners, page } = fakes('interactive');
    registerServiceWorker({ register }, page);
    expect(register).not.toHaveBeenCalled();
    expect(page.addEventListener).toHaveBeenCalledWith('load', expect.any(Function), {
      once: true,
    });
    listeners[0]?.();
    expect(register).toHaveBeenCalledWith('ngsw-worker.js');
  });

  it('registers at once when the page has already loaded', () => {
    const { register, page } = fakes('complete');
    registerServiceWorker({ register }, page);
    expect(register).toHaveBeenCalledOnce();
  });

  it('does nothing where the browser has no service workers, and ignores a failed registration', async () => {
    expect(() => {
      registerServiceWorker(null);
    }).not.toThrow();
    const register = vi.fn(() => Promise.reject(new Error('blocked')));
    registerServiceWorker({ register }, fakes('complete').page);
    await Promise.resolve();
    expect(register).toHaveBeenCalledOnce();
  });
});
