import {prisma} from "../prisma";

//findAll
export const getAllGuests = () => prisma.guest.findMany();

//findById
export const getGuestById = (id: string) => prisma.guest.findUnique({where: {id}});

//createGuest
export const createGuest = (data: any) => prisma.guest.create({data});

//updateGuest
export const updateGuest = (id: string, data: any) => prisma.guest.update({where: {id}, data});

//deleteGuest
export const deleteGuest = (id: string) => prisma.guest.delete({where: {id}});