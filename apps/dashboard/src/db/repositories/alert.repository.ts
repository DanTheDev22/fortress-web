import {prisma} from "../prisma";

//findAll
export const getAllAlerts = () => prisma.alert.findMany();

//findById
export const getAlertById = (id: string) => prisma.alert.findUnique({where: {id}});

//createGuest
export const createAlert = (data: any) => prisma.alert.create({data});

//updateGuest
export const updateAlert = (id: string, data: any) => prisma.alert.update({where: {id}, data});

//deleteGuest
export const deleteAlert = (id: string) => prisma.alert.delete({where: {id}});