import {prisma} from "../prisma";

//findAll
export const getAllActivity = () => prisma.activity.findMany();

//findById
export const getActivityById = (id: string) => prisma.activity.findUnique({where: {id}});

//createGuest
export const createActivity = (data: any) => prisma.activity.create({data});

//updateGuest
export const updateActivity = (id: string, data: any) => prisma.activity.update({where: {id}, data});

//deleteGuest
export const deleteActivity = (id: string) => prisma.activity.delete({where: {id}});