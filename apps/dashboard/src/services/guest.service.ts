import { Prisma } from "../../app/generated/prisma/client";
import {getAllGuests, getGuestById, createGuest, updateGuest, deleteGuest} from "../db/repositories/guest.repository"

export const guestService = {
    findAll: async () => {
        return getAllGuests()
    },

    findById: async (id : string) => {
        try {
            await getGuestById(id)
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
                throw new Error("Guest not found with id: " + id)
            }
            throw e;
        }

    },

    create: async (data : Prisma.GuestCreateInput) => {
        return createGuest(data)
    },

    update: async (id : string, data : Prisma.GuestUpdateInput) => {
        try {
            await updateGuest(id, data)
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
                throw new Error("Guest not found with id: " + id)
            }
            throw e;
        }
    },

    delete: async (id : string) => {
        try {
            await deleteGuest(id)
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
                throw new Error("Guest not found with id: " + id)
            }
            throw e;
        }
    }
}