import {z}from 'zod';
const content = z.string().trim().min(1).max(200);
export const createPostSchema = z.strictObject({
    content, 
    allowesComments:z.boolean().optional(),
});
export const updatePostSchema = z.strictObject({
    content : content.optional(), 
    allowesComments:z.boolean().optional(),
}).refine((data)=> data.content !== undefined || data.allowesComments!==undefined, {
    message : "At least one field is required (content , allowed comments) is required",
});