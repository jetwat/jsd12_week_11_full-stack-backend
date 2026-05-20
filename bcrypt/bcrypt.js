import bcrypt from "bcrypt";

export const hashPassword = async (string) => {
    const hashedPassword = await bcrypt.hash(string, 12);
    return hashedPassword;
}

// console.log(await hashPassword("assdfasdfsadf"));


console.log(await bcrypt.compare("assdfasdfsadf","$2b$12$0bRjuXYJlWpahEhJF5BQeOsH8geU5gpyWS3KaPOSz9IovgNHqnqO6"));
