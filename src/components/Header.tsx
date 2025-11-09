'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Header() {
  const [language, setLanguage] = useState('中文');

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="https://ext.same-assets.com/2186770036/1542381482.png"
                alt="ChineseLaw Translation"
                width={150}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/terms"
              className="inline-flex items-center px-4 h-16 border-b-2 text-xl font-medium transition-all duration-300 ease-in-out relative border-pink-500 text-gray-700"
            >
              在线词典
            </Link>
            <Link
              href="/parallel-corpus"
              className="inline-flex items-center px-4 h-16 border-b-2 text-xl font-medium transition-all duration-300 ease-in-out relative border-transparent text-gray-500 hover:text-gray-700 hover:border-pink-500"
            >
              平行语料库
            </Link>
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Language selector */}
            <div className="relative">
              <button
                className="flex items-center gap-2 pl-3 pr-2 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 rounded-full border border-gray-200 hover:border-gray-300 bg-white shadow-sm hover:shadow transition"
              >
                <span className="text-sm tabular-nums">{language}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Auth buttons */}
            <div className="flex space-x-2 sm:space-x-3">
              <Link
                href="/login"
                className="inline-flex items-center px-3 sm:px-4 py-2 border border-transparent text-xs sm:text-sm font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors duration-200"
              >
                登录
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center px-3 sm:px-4 py-2 border border-pink-300 text-xs sm:text-sm font-medium rounded-md text-pink-700 bg-white hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors duration-200"
              >
                注册
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
