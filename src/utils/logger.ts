export const log = {
  info: (...args: any[]) => console.log("[info]", ...args),
  error: (...args: any[]) => console.error("[error]", ...args),
  debug: (...args: any[]) => {
    if (process.env['DEBUG'] ) console.debug("[debug]", ...args);
  },
};
