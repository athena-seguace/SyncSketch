export type AppErrorType = "SERVER_ERROR" | "SOCKET_ERROR" | "DATABASE_ERROR";

export type Session = {
    userId: string;
    userEmail: string;
}

export type ValidatorResolve<T> =
    | {
        success: true;
        data: T;
    }
    | {
        success: false;
        issues: string[];
    };

export type PublicService<In = void, Out = unknown> =
    (input: In) => Promise<ServiceResolve<Out>>;

export type PrivateService<In = void, Out = unknown> =
    (session: Session, input: In) => Promise<ServiceResolve<Out>>;

export type InternalService<In = void, Out = unknown> =
    (target: "INTERNAL", input: In) => Promise<ServiceResolve<Out>>;

export enum ServiceErrorCode {
    USER_NOT_FOUND,
    BOARD_NOT_FOUND,
    BOARD_ACCESS_NOT_FOUND,

    INVALID_CREDENTIALS,
    BOARD_ACCESS_DENIED,

    USER_ALREADY_EXISTS,
    EMAIL_ALREADY_EXISTS,

    DB_ERROR,
    DB_CONSISTENCY_ERROR,
    SERVER_ERROR,
}

export type ServiceResolve<T> =
    | {
        success: true,
        data: T
    }
    | {
        success: false;
        errorCode: ServiceErrorCode;
        errorMessage?: string;
    }
