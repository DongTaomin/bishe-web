"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { Home, Library, Users, Settings } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

type HeaderProps = {
  children?: React.ReactNode;
};

export default function Header({ children }: HeaderProps) {
  const pathname = usePathname();

  // 判断是否在写作页面（books/[bookId]路径）
  const isWritingPage = pathname?.startsWith("/books/");

  return (
    <header
      data-theme-scope="topbar"
      className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm"
    >
      <div className="container mx-auto flex h-14 sm:h-16 items-center justify-between px-2 sm:px-4">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/">
            <h1 className="text-2xl font-bold">AI 小说创作平台</h1>
          </Link>
          <nav className="md:flex items-center gap-2">
            <Link href="/" passHref>
              <Button variant="ghost" className="flex items-center gap-1">
                <Home className="h-4 w-4" />
                主页
              </Button>
            </Link>
            <Link href="/bookstore" passHref>
              <Button variant="ghost" className="flex items-center gap-1">
                <Library className="h-4 w-4" />
                书城
              </Button>
            </Link>
            <Link href="/community" passHref>
              <Button variant="ghost" className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                社区
              </Button>
            </Link>
            <Link href="/settings" passHref>
              <Button variant="ghost" className="flex items-center gap-1">
                <Settings className="h-4 w-4" />
                设置
              </Button>
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          {/* 写作页面已经有AI配置，不再重复显示 */}
          {!isWritingPage && <></>}
          {children}
        </div>
      </div>
    </header>
  );
}
