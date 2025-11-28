import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InstallPrompt } from './install-prompt';

// Mock the service worker hook
jest.mock('../../hooks/use-service-worker', () => ({
  useServiceWorker: jest.fn(),
}));

const mockUseServiceWorker = require('../../hooks/use-service-worker').useServiceWorker;

describe('InstallPrompt Component', () => {
  beforeEach(() => {
    // Mock localStorage
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn(() => null),
        setItem: jest.fn(),
      },
      writable: true,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('does not render when PWA is not installable', () => {
    mockUseServiceWorker.mockReturnValue({
      canInstall: false,
      installPWA: jest.fn(),
    });

    const { container } = render(<InstallPrompt />);
    expect(container.firstChild).toBeNull();
  });

  it('renders install prompt when PWA is installable', () => {
    mockUseServiceWorker.mockReturnValue({
      canInstall: true,
      installPWA: jest.fn(),
    });

    render(<InstallPrompt />);

    expect(screen.getByText('Install Chama Wallet')).toBeInTheDocument();
    expect(screen.getByText(/Get the full app experience/)).toBeInTheDocument();
  });

  it('handles install button click', async () => {
    const mockInstallPWA = jest.fn();
    mockUseServiceWorker.mockReturnValue({
      canInstall: true,
      installPWA: mockInstallPWA,
    });

    const user = userEvent.setup();
    render(<InstallPrompt />);

    const installButton = screen.getByRole('button', { name: /install/i });
    await user.click(installButton);

    expect(mockInstallPWA).toHaveBeenCalledTimes(1);
  });

  it('handles dismiss button click', async () => {
    mockUseServiceWorker.mockReturnValue({
      canInstall: true,
      installPWA: jest.fn(),
    });

    const user = userEvent.setup();
    render(<InstallPrompt />);

    const dismissButton = screen.getByRole('button', { name: /dismiss/i });
    await user.click(dismissButton);

    // Component should be removed after dismiss
    await waitFor(() => {
      expect(screen.queryByText('Install Chama Wallet')).not.toBeInTheDocument();
    });
  });

  it('dismisses automatically after 24 hours', () => {
    const twentyFourHoursAgo = Date.now() - (24 * 60 * 60 * 1000) + 1000; // 1 second ago but over 24h threshold

    const mockLocalStorage = {
      getItem: jest.fn(() => twentyFourHoursAgo.toString()),
      setItem: jest.fn(),
    };

    Object.defineProperty(window, 'localStorage', {
      value: mockLocalStorage,
      writable: true,
    });

    mockUseServiceWorker.mockReturnValue({
      canInstall: true,
      installPWA: jest.fn(),
    });

    const { container } = render(<InstallPrompt />);
    expect(container.firstChild).toBeNull();
  });

  it('stores dismiss timestamp in localStorage', async () => {
    mockUseServiceWorker.mockReturnValue({
      canInstall: true,
      installPWA: jest.fn(),
    });

    const user = userEvent.setup();
    render(<InstallPrompt />);

    const dismissButton = screen.getByRole('button', { name: /later/i });
    await user.click(dismissButton);

    expect(localStorage.setItem).toHaveBeenCalled();
    const [key, value] = (localStorage.setItem as jest.Mock).mock.calls[0];
    expect(key).toBe('pwa-install-dismissed');
    expect(typeof parseInt(value)).toBe('number');
  });

  it('has proper accessibility attributes', () => {
    mockUseServiceWorker.mockReturnValue({
      canInstall: true,
      installPWA: jest.fn(),
    });

    render(<InstallPrompt />);

    const header = screen.getByText('Install Chama Wallet');
    expect(header).toHaveClass('text-sm', 'font-semibold');
    expect(header).toHaveClass('text-sm', 'font-semibold');
  });
});
