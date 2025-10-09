import {z} from "zod"

export const userSignIn = z.object({
    email:z.email(),
    password:z.string(),
})
export const userSignUp = z.object({
    email:z.email(),
    password:z.string(),
    role:z.string()
})


