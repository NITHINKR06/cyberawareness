import { toast, ToastOptions } from 'react-toastify';

const BASE_OPTIONS: ToastOptions = {
  position: 'bottom-center',
  autoClose: 4000,
  hideProgressBar: true,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  className: '!bg-ink !text-surface !rounded-full !px-5 !py-2.5 !text-[14px] !shadow-overlay',
};

export const toastService = {
  success: (message: string, options?: ToastOptions) => {
    return toast.success(message, { ...BASE_OPTIONS, ...options });
  },
  error: (message: string, options?: ToastOptions) => {
    return toast.error(message, { ...BASE_OPTIONS, ...options });
  },
  warning: (message: string, options?: ToastOptions) => {
    return toast.warning(message, { ...BASE_OPTIONS, ...options });
  },
  info: (message: string, options?: ToastOptions) => {
    return toast.info(message, { ...BASE_OPTIONS, ...options });
  },
  serverDown: () => {
    return toast.error('Please try again later.', BASE_OPTIONS);
  },
  networkError: () => {
    return toast.error('Couldn’t reach the checker. Check your connection.', BASE_OPTIONS);
  },
  apiError: (message = 'Please try again later.') => {
    return toast.error(message, BASE_OPTIONS);
  },
};
