import {prisma} from "../prisma";

//findAll
export const getAllDiningOrders = () => prisma.diningOrder.findMany();

//findById
export const getDiningOrderById = (id: string) => prisma.diningOrder.findUnique({where: {id}});

//createGuest
export const createDiningOrder = (data: any) => prisma.diningOrder.create({data});

//updateGuest
export const updateDiningOrder = (id: string, data: any) => prisma.diningOrder.update({where: {id}, data});

//deleteGuest
export const deleteDiningOrder = (id: string) => prisma.diningOrder.delete({where: {id}});