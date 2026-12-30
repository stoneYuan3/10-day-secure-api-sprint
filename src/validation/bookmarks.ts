import { z } from 'zod';

export const bookmarkIdSchema = z.string().regex(/^\d+$/, 'id must be a positive integer').transform(Number).refine((n) => n>0, 'id must be a positive integer')

export const createBookmarkSchema = z.object({
    userId: z.number().int().positive(),
    url: z.string().url(),
    title: z.string().trim().min(1).max(200).exactOptional(),
})

export const updateBookmarkSchema = z.object({
    url: z.string().url().exactOptional(),
    title: z.string().trim().min(1).max(200).exactOptional(),
}).refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required'
})
