import { HttpInterceptorFn } from '@angular/common/http';
import { isBrowser } from '../../core/utils/is-browser.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  if (isBrowser()) {
    const token = localStorage.getItem('jwt');
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
  }
  return next(req);
};
