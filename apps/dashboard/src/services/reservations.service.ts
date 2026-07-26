import { Prisma } from "@/app/generated/prisma/client";
import {getAllReservations, getReservationById, createReservation, updateReservation, deleteReservation} from "../db/repositories/reservations.repository"

export const reservationService = {
    findAll: async () => {
        return getAllReservations()
    },

    findById: async (id : string) => {
        try {
            await getReservationById(id)
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
                throw new Error("Reservation not found with id: " + id)
            }
            throw e;
        }

    },

    create: async (data : Prisma.GuestCreateInput) => {
        return createReservation(data)
    },

    update: async (id : string, data : Prisma.GuestUpdateInput) => {
        try {
            await updateReservation(id, data)
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
                throw new Error("Guest not found with id: " + id)
            }
            throw e;
        }
    },

    delete: async (id : string) => {
        try {
            await deleteReservation(id)
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
                throw new Error("Reservation not found with id: " + id)
            }
            throw e;
        }
    }
}