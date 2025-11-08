import { Request, Response, NextFunction } from 'express';
import { UserProps } from '../types/userTypes';
declare module 'express-serve-static-core' {
    interface Request {
        user?: UserProps;
    }
}
declare const Auth: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export default Auth;
//# sourceMappingURL=auth.d.ts.map