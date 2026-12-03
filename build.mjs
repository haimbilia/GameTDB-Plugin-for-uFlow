import { readFileSync, writeFileSync } from "node:fs";
const lua = readFileSync("build/gametdb.lua", "utf8").replaceAll("\r\n", "\n");
const notice = readFileSync("THIRD-PARTY.txt", "utf8").replaceAll("\r\n", "\n");
writeFileSync("GameTDB.ufplugin", "-- uFlow media plugin 1\n--[[\n" + notice + "\n]]\n" + lua);
