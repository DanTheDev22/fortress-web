import {prisma} from "../prisma";

//findAll
export const getAllWellnessBookings = () => prisma.wellnessBooking.findMany();

//findById
export const getWellnessBookingById = (id: string) => prisma.wellnessBooking.findUnique({where: {id}});

//createGuest
export const createWellnessBooking = (data: any) => prisma.wellnessBooking.create({data});

//updateGuest
export const updateWellnessBooking = (id: string, data: any) => prisma.wellnessBooking.update({where: {id}, data});

//deleteGuest
export const deleteWellnessBooking = (id: string) => prisma.wellnessBooking.delete({where: {id}});