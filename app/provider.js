"use client"
import { db } from '@/configs/db';
import { Users } from '@/configs/schema';
import { eq } from 'drizzle-orm'; // Import 'eq'
import { useUser } from '@clerk/nextjs';
import React, { useEffect } from 'react';

const Provider = ({ children }) => {
    const { user } = useUser();

    useEffect(() => {
        user && isNewUser();
    }, [user]);

    const isNewUser = async () => {
        // Check if the user exists in the database
        const result = await db.select().from(Users)
            .where(eq(Users.email, user?.primaryEmailAddress?.emailAddress));

        console.log(result);

        // If the user doesn't exist, insert a new record
        if (!result[0]) {
            await db.insert(Users).values({
                name: user.fullName,
                email: user?.primaryEmailAddress?.emailAddress,
                imageUrl: user?.imageUrl
            });
        }
    };

    return (
        <div>
            {children}
        </div>
    );
};

export default Provider;
