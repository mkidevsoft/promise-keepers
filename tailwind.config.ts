import type { Config } from "tailwindcss";
const config: Config={content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],theme:{extend:{colors:{forest:{"50":"#eef5f0","100":"#dcebe0","600":"#28704e","700":"#1e5a3d","800":"#184832","900":"#123a29"}}}},plugins:[]};
export default config;
