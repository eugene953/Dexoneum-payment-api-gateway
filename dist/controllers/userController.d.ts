export declare const createUserController: (name: string, email: string, password: string) => Promise<{
    user: {
        id: number;
        name: string;
        email: string;
        password: string;
        kyc_status: string;
    };
    token: any;
}>;
export declare const loginController: (email: string, password: string) => Promise<{
    user: {
        id: number;
        name: string;
        email: string;
        password: string;
        kyc_status: string;
    };
    token: string;
}>;
//# sourceMappingURL=userController.d.ts.map