
import { auth, currentUser } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

export async function syncUser() {
    // Get the authenticated user's ID
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    //Get user details from Clerk
    const clerkUser = await currentUser();

    if (!clerkUser) {
        throw new Error("User not found in Clerk");
    }

    //Get email and username
    const email =
        clerkUser.emailAddresses.find(
            (item) => item.id === clerkUser.primaryEmailAddressId
        )?.emailAddress ?? null;

    const username =
        clerkUser.username ||
        clerkUser.firstName ||
        "Movie Orbit User";

    const user = await prisma.user.upsert({
        where: {
            clerkId: userId,
        },
        update: {
            username,
            email,
            imageUrl: clerkUser.imageUrl,
        },
        create: {
            clerkId: userId,
            username,
            email,
            imageUrl: clerkUser.imageUrl,
        },
    });

    return user;
}
