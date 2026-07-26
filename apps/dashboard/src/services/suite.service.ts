import {getAllSuites, createSuite, deleteSuite, getSuiteById, updateSuite} from "../db/repositories/suite.repository"
import { Prisma } from "../../app/generated/prisma/client";

export const suiteService = {
    findAll: async () => {
        return getAllSuites()
    },

    findById: async (id: string) => {
        const suite = await getSuiteById(id)
        if (!suite) {
            throw new Error("Suite not found with id: " + id + "")
        }
        return suite;
    },

    create: async (data : Prisma.SuiteCreateInput) => {
        return createSuite(data)
    },

    update: async (id: string, data: Prisma.SuiteUpdateInput) => {
        try {
            return await updateSuite(id, data)
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
                throw new Error("Suite not found with id: " + id)
            }
            throw e;
        }
    },

    delete: async (id: string) => {
        try {
            await deleteSuite(id)
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
                throw new Error("Suite not found with id: " + id)
            }
            throw e;
        }
    }
}