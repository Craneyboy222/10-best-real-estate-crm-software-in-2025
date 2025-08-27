import prisma from '../lib/database';

export const createCRM = async (name: string, features: string, pricing: string, rating: number) => {
  return await prisma.cRM.create({
    data: {
      name,
      features,
      pricing,
      rating
    }
  });
};

export const getCRMById = async (id: number) => {
  return await prisma.cRM.findUnique({
    where: { id }
  });
};