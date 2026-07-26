import {prisma} from "../prisma";

export const getAllReservations = () => prisma.reservation.findMany();

export const getReservationById = (id: string) => prisma.reservation.findUnique({where: {id}});

export const createReservation = (data: any) => prisma.reservation.create({data});

export const updateReservation = (id: string, data: any) => prisma.reservation.update({where: {id}, data});

export const deleteReservation = (id: string) => prisma.reservation.delete({where: {id}});