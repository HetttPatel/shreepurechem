import type { Access } from 'payload'

/** Only the logged-in admin. */
export const isAdmin: Access = ({ req }) => Boolean(req.user)

/** Everyone (website visitors). */
export const anyone: Access = () => true
