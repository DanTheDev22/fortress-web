import {prisma} from "../prisma";

//findAll
export const getAllSuites = () => prisma.suite.findMany();

//findById
export const getSuiteById = (id: string) => prisma.suite.findUnique({where: {id}});

//createGuest
export const createSuite = (data: any) => prisma.suite.create({data});

//updateGuest
export const updateSuite = (id: string, data: any) => prisma.suite.update({where: {id}, data});

//deleteGuest
export const deleteSuite = (id: string) => prisma.suite.delete({where: {id}});