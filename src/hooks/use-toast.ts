'use client';

import { toast as sonnerToast } from 'sonner';

// Toast types matching our design system
export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';

export interface ToastOptions {
  description?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  id?: string | number;
}

class ToastManager {
  private activeToasts: Set<string | number> = new Set();

  success(message: string, options?: ToastOptions) {
    const id = options?.id || this.generateId();
    this.activeToasts.add(id);

    const toastMessage = options?.description
      ? `${message}\n${options.description}`
      : message;

    return sonnerToast.success(toastMessage, {
      duration: options?.duration || 4000,
      action: options?.action ? {
        label: options.action.label,
        onClick: () => {
          options.action?.onClick();
          this.activeToasts.delete(id);
        },
      } : undefined,
      id,
      onDismiss: () => this.activeToasts.delete(id),
    });
  }

  error(message: string, options?: ToastOptions) {
    const id = options?.id || this.generateId();
    this.activeToasts.add(id);

    const toastMessage = options?.description
      ? `${message}\n${options.description}`
      : message;

    return sonnerToast.error(toastMessage, {
      duration: options?.duration || 5000,
      action: options?.action ? {
        label: options.action.label,
        onClick: () => {
          options.action?.onClick();
          this.activeToasts.delete(id);
        },
      } : undefined,
      id,
      onDismiss: () => this.activeToasts.delete(id),
    });
  }

  warning(message: string, options?: ToastOptions) {
    const id = options?.id || this.generateId();
    this.activeToasts.add(id);

    const toastMessage = options?.description
      ? `${message}\n${options.description}`
      : message;

    return sonnerToast.warning(toastMessage, {
      duration: options?.duration || 4000,
      action: options?.action ? {
        label: options.action.label,
        onClick: () => {
          options.action?.onClick();
          this.activeToasts.delete(id);
        },
      } : undefined,
      id,
      onDismiss: () => this.activeToasts.delete(id),
    });
  }

  info(message: string, options?: ToastOptions) {
    const id = options?.id || this.generateId();
    this.activeToasts.add(id);

    const toastMessage = options?.description
      ? `${message}\n${options.description}`
      : message;

    return sonnerToast.info(toastMessage, {
      duration: options?.duration || 3000,
      action: options?.action ? {
        label: options.action.label,
        onClick: () => {
          options.action?.onClick();
          this.activeToasts.delete(id);
        },
      } : undefined,
      id,
      onDismiss: () => this.activeToasts.delete(id),
    });
  }

  loading(message: string, options?: Omit<ToastOptions, 'action'>) {
    const id = options?.id || this.generateId();
    this.activeToasts.add(id);

    const toastMessage = options?.description
      ? `${message}\n${options.description}`
      : message;

    return sonnerToast.loading(toastMessage, {
      duration: options?.duration,
      id,
      onDismiss: () => this.activeToasts.delete(id),
    });
  }

  dismiss(toastId?: string | number) {
    if (toastId) {
      sonnerToast.dismiss(toastId);
      this.activeToasts.delete(toastId);
    } else {
      sonnerToast.dismiss();
      this.activeToasts.clear();
    }
  }

  // Predefined toasts for common scenarios
  loginSuccess(userName?: string) {
    this.success(`Welcome back${userName ? `, ${userName}` : ''}!`, {
      description: 'You have been successfully logged in.',
    });
  }

  loginError() {
    this.error('Login failed', {
      description: 'Please check your credentials and try again.',
    });
  }

  registrationSuccess() {
    this.success('Account created successfully!', {
      description: 'Welcome to Chama Wallet. Let\'s create your first chama.',
    });
  }

  registrationError(error?: string) {
    this.error('Registration failed', {
      description: error || 'Please check your information and try again.',
    });
  }

  apiError(error?: string) {
    this.error('Something went wrong', {
      description: error || 'Please try again later or contact support.',
    });
  }

  paymentSuccess(amount: string) {
    this.success(`Payment successful!`, {
      description: `KES ${amount} has been processed successfully.`,
    });
  }

  chamaCreated(chamaName: string) {
    this.success(`"${chamaName}" created!`, {
      description: 'Start inviting members to join your savings group.',
    });
  }

  memberAdded(name: string) {
    this.success(`${name} added to chama`, {
      description: 'Invitation sent successfully.',
    });
  }

  contributionRecorded(amount: string) {
    this.success(`Contribution recorded!`, {
      description: `KES ${amount} added to your chama funds.`,
    });
  }

  offlineMode() {
    this.warning('You\'re offline', {
      description: 'Some features may be limited. Working in offline mode.',
    });
  }

  backOnline() {
    this.success('Back online!', {
      description: 'Connection restored. All features are now available.',
    });
  }

  updateAvailable() {
    this.info('Update available', {
      description: 'A new version is ready to install.',
      action: {
        label: 'Refresh',
        onClick: () => window.location.reload(),
      },
    });
  }

  private generateId(): string {
    return `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  getActiveToastCount(): number {
    return this.activeToasts.size;
  }
}

// Export singleton instance
export const toastManager = new ToastManager();

// Hook for components to use
export function useToast() {
  return {
    success: toastManager.success.bind(toastManager),
    error: toastManager.error.bind(toastManager),
    warning: toastManager.warning.bind(toastManager),
    info: toastManager.info.bind(toastManager),
    loading: toastManager.loading.bind(toastManager),
    dismiss: toastManager.dismiss.bind(toastManager),

    // Predefined toasts
    loginSuccess: toastManager.loginSuccess.bind(toastManager),
    loginError: toastManager.loginError.bind(toastManager),
    registrationSuccess: toastManager.registrationSuccess.bind(toastManager),
    registrationError: toastManager.registrationError.bind(toastManager),
    apiError: toastManager.apiError.bind(toastManager),
    paymentSuccess: toastManager.paymentSuccess.bind(toastManager),
    chamaCreated: toastManager.chamaCreated.bind(toastManager),
    memberAdded: toastManager.memberAdded.bind(toastManager),
    contributionRecorded: toastManager.contributionRecorded.bind(toastManager),
    offlineMode: toastManager.offlineMode.bind(toastManager),
    backOnline: toastManager.backOnline.bind(toastManager),
    updateAvailable: toastManager.updateAvailable.bind(toastManager),
  };
}

// Export Toaster component for root layout
export { Toaster } from 'sonner';
