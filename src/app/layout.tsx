'use client';

import React from 'react';

import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButton from '@/components/FloatingButton';
import ChatBotPage from '@/app/chatbot/page';


type RootLayoutProps = {
  children: React.ReactNode;
};

function RootLayout({ children }: RootLayoutProps): React.JSX.Element {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#1a1a2e] text-white">
        <Header />
        {children}
        <Footer />
        <FloatingButton />
        <ChatBotPage />
      </body>
    </html>
  );
}

export default RootLayout;