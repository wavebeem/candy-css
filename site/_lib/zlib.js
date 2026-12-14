import { promisify } from "node:util";
import zlib from "node:zlib";

export const brotliCompress = promisify(zlib.brotliCompress);
