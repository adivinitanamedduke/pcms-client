import { HttpInterceptorFn } from '@angular/common/http';

//Interceptor for api version
export const versionInterceptor: HttpInterceptorFn = (req, next) => {
  const versionedReq = req.clone({
    params: req.params.set('api-version', '1')
  });
  return next(versionedReq);
};