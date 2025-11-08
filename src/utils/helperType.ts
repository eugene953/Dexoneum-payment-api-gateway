import { Prisma } from "@prisma/client";

export const toDecimal = (val: string | number) => new Prisma.Decimal(val);
