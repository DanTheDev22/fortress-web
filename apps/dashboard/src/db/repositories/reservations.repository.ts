import {prisma} from "../prisma";

//findAll
export const getAllReservations = () => prisma.reservation.findMany();

//findById
export const getReservationById = (id: string) => prisma.reservation.findUnique({where: {id}});

//createGuest
export const createReservation = (data: any) => prisma.reservation.create({data});

//updateGuest
export const updateReservation = (id: string, data: any) => prisma.reservation.update({where: {id}, data});

//deleteGuest
export const deleteReservation = (id: string) => prisma.reservation.delete({where: {id}});