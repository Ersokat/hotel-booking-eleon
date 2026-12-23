import { HttpInterceptorFn } from '@angular/common/http';

const STEP_KEY_STORAGE = 'booking_step_key';
const ACCESS_TOKEN_STORAGE = 'booking_access_token';

export const bookingAuthInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('https://bookingapi.stepacademy.ge')) {
    return next(req);
  }

  let headers = req.headers;
  const stepKey = localStorage.getItem(STEP_KEY_STORAGE)?.trim();
  const token = localStorage.getItem(ACCESS_TOKEN_STORAGE)?.trim();

  if (stepKey) {
    headers = headers.set('X-STEP-KEY', stepKey);
  }
  if (token) {
    headers = headers.set('Authorization', `Bearer ${token}`);
  }

  return next(req.clone({ headers }));
};
