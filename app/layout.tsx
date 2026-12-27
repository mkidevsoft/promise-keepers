import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={title:"Promise Keepers",description:"A shared Bible reading and study community."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
