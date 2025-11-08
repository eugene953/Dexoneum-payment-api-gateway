import dotenv from "dotenv";
import Joi from "joi";
dotenv.config();

const schema = Joi.object({
  DATABASE_URL: Joi.string().required(),
  PORT: Joi.number().default(4000),
  TRON_FULLNODE: Joi.string().uri().required(),
  TRON_SOLIDITYNODE: Joi.string().uri().required(),
  TRON_EVENTSERVER: Joi.string().uri().required(),
  TRON_SYSTEM_PRIVATE_KEY: Joi.string().required(),
  TRC20_USDT_CONTRACT: Joi.string().required(),
  MIN_TRX_TO_ACTIVATE: Joi.string().default("0.1"),
  SWEEP_MIN_USDT: Joi.string().default("1.0"),
}).unknown();

const { error, value: env } = schema.validate(process.env);
if (error) throw new Error(`Config env validation error: ${error.message}`);

export const config = {
  databaseUrl: env.DATABASE_URL as string,
  port: env.PORT as number,
  tronFullNode: env.TRON_FULLNODE as string,
  tronSolidityNode: env.TRON_SOLIDITYNODE as string,
  tronEventServer: env.TRON_EVENTSERVER as string,
  tronSystemPrivateKey: env.TRON_SYSTEM_PRIVATE_KEY as string,
  trc20UsdtContract: env.TRC20_USDT_CONTRACT as string,
  minTrxToActivate: env.MIN_TRX_TO_ACTIVATE as string,
  sweepMinUsdt: env.SWEEP_MIN_USDT as string,
};
