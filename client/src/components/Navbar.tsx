import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useAuth } from "@/_core/hooks/useAuth";
import { APP_LOGO, APP_TITLE } from "@/const";
import { Home, Compass, Radio, TrendingUp, Palette, User, Settings, LogOut, Menu, LogIn, ChevronDown, Sparkles, Clock, MessageSquare } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

const NAV_ITEMS = [
  { path: "/", label: "首頁", icon: Home },
  { path: "/explore", label: "探索", icon: Compass },
  { path: "/live", label: "直播", icon: Radio },
  { path: "/ranking", label: "排行榜", icon: TrendingUp },
  { path: "/artist-zone", label: "藝術家專區", icon: Palette },
];

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const navigateTo = (path: string) => {
    setLocation(path);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* Logo */}
        <div className="mr-4 flex">
          <button
            onClick={() => navigateTo("/")}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            {APP_LOGO ? (
              <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8" />
            ) : (
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600" />
            )}
            <span className="font-bold text-xl bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent hidden sm:inline-block">
              {APP_TITLE}
            </span>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:flex-1 md:items-center md:justify-between">
          <nav className="flex items-center space-x-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              
              // 探索項目使用下拉選單
              if (item.path === "/explore") {
                return (
                  <DropdownMenu key={item.path}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant={isActive ? "secondary" : "ghost"}
                        size="sm"
                        className={isActive ? "bg-primary/10 text-primary" : ""}
                      >
                        <Icon className="h-4 w-4 mr-2" />
                        {item.label}
                        <ChevronDown className="h-3 w-3 ml-1" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuItem onClick={() => navigateTo("/explore/latest")}>
                        <Clock className="mr-2 h-4 w-4" />
                        最新發佈
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigateTo("/explore/trending")}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        熱門推薦
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => navigateTo("/community")}>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        社群討論區
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }
              
              return (
                <Button
                  key={item.path}
                  variant={isActive ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => navigateTo(item.path)}
                  className={isActive ? "bg-primary/10 text-primary" : ""}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-2">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="relative h-9 w-9 rounded-full">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-foreground font-semibold">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name || "用戶"}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email || user.phone || ""}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigateTo("/profile")}>
                    <User className="mr-2 h-4 w-4" />
                    個人資料
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigateTo("/settings")}>
                    <Settings className="mr-2 h-4 w-4" />
                    設定
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    登出
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button size="sm" onClick={() => navigateTo("/login")}>
                <LogIn className="mr-2 h-4 w-4" />
                登入
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex flex-1 items-center justify-end md:hidden">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative h-9 w-9 rounded-full mr-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-foreground font-semibold">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name || "用戶"}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email || user.phone || ""}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigateTo("/profile")}>
                  <User className="mr-2 h-4 w-4" />
                  個人資料
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigateTo("/settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  設定
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  登出
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button size="sm" variant="ghost" onClick={() => navigateTo("/login")} className="mr-2">
              <LogIn className="h-4 w-4" />
            </Button>
          )}

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                <Menu className="h-5 w-5" />
                <span className="sr-only">開啟選單</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="sr-only">導航選單</SheetTitle>
              <nav className="flex flex-col space-y-4 mt-8">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = location === item.path;
                  return (
                    <Button
                      key={item.path}
                      variant={isActive ? "secondary" : "ghost"}
                      className={`justify-start ${isActive ? "bg-primary/10 text-primary" : ""}`}
                      onClick={() => navigateTo(item.path)}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {item.label}
                    </Button>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
