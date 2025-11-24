//app/actions/actions.ts

'use server'

import { revalidatePath } from 'next/cache'
import { User, UserFormData, userFormSchema } from './schemas'
import { cache } from 'react'
import { prisma } from '@/lib/prisma'

export async function searchUsers(query: string): Promise<User[]> {
    console.log('Searching users with query:', query)
    
    const results = await prisma.person.findMany({
        where: {
            name: {
                contains: query
            }
        },
        orderBy: {
            name: 'asc'
        }
    })
    
    console.log('Search results:', results)
    return results
}

export async function addUser(data: UserFormData): Promise<User> {
    const validatedData = userFormSchema.parse(data)
    
    const newUser = await prisma.person.create({
        data: validatedData
    })
    
    revalidatePath('/')
    return newUser
}

export async function deleteUser(id: string): Promise<void> {
    try {
        await prisma.person.delete({
            where: { id }
        })
        console.log(`User with id ${id} has been deleted.`)
        revalidatePath('/')
    } catch {
        throw new Error(`User with id ${id} not found`)
    }
}

export async function updateUser(id: string, data: Partial<UserFormData>): Promise<User> {
    const validatedData = userFormSchema.partial().parse(data)
    
    try {
        const updatedUser = await prisma.person.update({
            where: { id },
            data: validatedData
        })
        
        console.log(`User with id ${id} has been updated.`)
        revalidatePath('/')
        return updatedUser
    } catch {
        throw new Error(`User with id ${id} not found`)
    }
}

export const getUserById = cache(async (id: string) => {
    try {
        const user = await prisma.person.findUnique({
            where: { id }
        })
        return user
    } catch {
        return null
    }
})
