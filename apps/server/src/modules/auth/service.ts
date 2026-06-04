import prisma from "@/shared/prisma.js";
import { hashPassword, verifyPassword } from "@/shared/utils/hash.js";
import { signJWT } from "@/shared/utils/jwt.js";
import type {
    PublicService,
    PrivateService,
} from "@/shared/types/index.js";
import { ServiceErrorCode } from "@/shared/types/index.js";

const me: PrivateService<void, {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
}> = async (session, _) => {
    const user = await prisma.user.findUnique({
        where: { email: session.userEmail }
    });

    if (!user) {
        return {
            success: false,
            errorCode: ServiceErrorCode.USER_NOT_FOUND
        };
    }

    return {
        success: true,
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        }
    };
};

const signIn: PublicService<{
    email: string;
    password: string;
}, {
    token: string;
}> = async ({ email, password }) => {
    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) {
        return {
            success: false,
            errorCode: ServiceErrorCode.USER_NOT_FOUND
        };
    }

    const verified = await verifyPassword(password, user.hashedPassword);
    if (!verified) {
        return {
            success: false,
            errorCode: ServiceErrorCode.INVALID_CREDENTIALS
        };
    }

    const token = signJWT({ userId: user.id, userEmail: email });

    return {
        success: true,
        data: { token }
    };
};

const signOut: PublicService<void, {
    token: string
}> = async () => {
    return {
        success: true,
        data: { token: "INVALID-JWT-TOKEN" }
    };
};

const signUp: PublicService<{
    name: string;
    email: string;
    password: string;
}, null
> = async ({ name, email, password }) => {
    const prevUser = await prisma.user.findUnique({
        where: { email }
    });

    if (prevUser) {
        return {
            success: false,
            errorCode: ServiceErrorCode.EMAIL_ALREADY_EXISTS
        }
    }

    const hashedPassword = await hashPassword(password);

    await prisma.user.create({
        data: {
            name,
            email,
            hashedPassword,
        }
    });

    return {
        success: true,
        data: null
    };
};

const authServices = {
    me,
    signIn,
    signOut,
    signUp
};

export default authServices;

