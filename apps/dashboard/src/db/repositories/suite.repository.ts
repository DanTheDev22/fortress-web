import {prisma} from "../prisma";
import { Prisma } from "../../../app/generated/prisma/client";

export const getAllSuites = () => prisma.suite.findMany();

export const getSuiteById = (id: string) => prisma.suite.findUnique({where: {id}});

export const createSuite = (data: Prisma.SuiteCreateInput) => prisma.suite.create({data});

export const updateSuite = (id: string, data: Prisma.SuiteUpdateInput) => prisma.suite.update({where: {id}, data});

export const deleteSuite = (id: string) => prisma.suite.delete({where: {id}});