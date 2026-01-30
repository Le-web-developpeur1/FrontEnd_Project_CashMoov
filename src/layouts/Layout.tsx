import { PropsWithChildren } from 'react';
import ChatbotWidget from "@/components/ChatbotWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";


export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="relative min-h-screen flex flex-col">
        <Navbar/>

        <main className="flex-1">
            {children}
        </main>
        
        <Footer/>

        <ChatbotWidget/>

    </div>
  );
}
