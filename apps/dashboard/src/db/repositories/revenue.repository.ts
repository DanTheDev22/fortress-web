import {prisma} from "../prisma";

//findAll
export const getAllRevenue = () => prisma.revenue.findMany();

//findById
export const getRevenueById = (id: string) => prisma.revenue.findUnique({where: {id}});

//createGuest
export const createRevenue = (data: any) => prisma.revenue.create({data});

//updateGuest
export const updateRevenue = (id: string, data: any) => prisma.revenue.update({where: {id}, data});

//deleteGuest
export const deleteRevenue = (id: string) => prisma.revenue.delete({where: {id}});