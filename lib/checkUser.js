import { currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma";

export const checkUser = async () => {
  // Step 1: Get the currently logged-in user from Clerk
  const user = await currentUser();

  // Step 2: Agar user hi nahi mila (unauthenticated), toh null return karo
  if (!user) {
    return null;
  }

  try {
    // Step 3: Prisma ke through database mein check karo ki user pehle se exist karta hai ya nahi
    const loggedInUser = await db.user.findUnique({
      where: {
        clerkUserId: user.id, // user.id is from Clerk
      },
    });

    // Step 4: Agar user already exist karta hai DB mein, toh usi user ko return karo
    if (loggedInUser) {
      return loggedInUser;
    }

    // Step 5: Agar user exist nahi karta, toh naye user ka data prepare karo
    const name = `${user.firstName} ${user.lastName}`; // Full name banaya

    // Step 6: Naya user create karo Prisma ke through
    const newUser = await db.user.create({
      data: {
        clerkUserId: user.id,                                 // Clerk ID store karna zaroori hai
        name,                                                  // Full name
        imageUrl: user.imageUrl,                               // Clerk se aayi profile photo
        email: user.emailAddresses[0].emailAddress,            // Pehla email address Clerk ke array se
      },
    });

    // Step 7: Naya created user return karo
    return newUser;

  } catch (error) {
    // Step 8: Agar koi bhi error aayi, toh use console mein print karo (debugging ke liye)
    console.log(error.message);
  }
};
