// Navbar.tsx
"use client";
import { useState } from "react";
import { Search, Heart, ShoppingCart, User, Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

interface CartItem {
  id: number;
  name: string;
  size: string;
  price: number;
}

const navItems: NavItem[] = [
  { label: "رجال", href: "/men" },
  { label: "نساء", href: "/women" },
  { label: "أطفال", href: "/kids" },
  { label: "تخفيضات", href: "/sale" },
  { label: "جديد", href: "/new" },
];

const mockCartItems: CartItem[] = [
  { id: 1, name: "حذاء رياضي", size: "مقاس 42", price: 299 },
  { id: 2, name: "تيشرت كاجوال", size: "لون أبيض - L", price: 149 },
];

export default function Navbar() {
  const [activeNav, setActiveNav] = useState<string>("رجال");
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [wishlistItems, setWishlistItems] = useState<Set<number>>(new Set());
  const [searchQuery, setSearchQuery] = useState<string>("");

  const cartTotal = mockCartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-16 gap-4">

          {/* Logo */}
          <div className="flex items-center gap-2 font-medium text-lg min-w-[100px]">
            <div className="w-7 h-7 bg-[#1a1a2e] rounded-md flex items-center justify-center">
              <span className="text-white text-xs">A</span>
            </div>
            Apex
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-1 flex-1 items-center">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                  activeNav === item.label
                    ? "bg-[#1a1a2e] text-white"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 w-56">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm outline-none w-full text-right placeholder-gray-400"
              dir="rtl"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 mr-auto">

            {/* Wishlist */}
            <button
              onClick={() => {
                const next = new Set(wishlistItems);
                next.has(1) ? next.delete(1) : next.add(1);
                setWishlistItems(next);
              }}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  wishlistItems.has(1) ? "fill-red-500 stroke-red-500" : "stroke-gray-500"
                }`}
              />
            </button>

            {/* Cart */}
            <div className="relative">
              <button
                onClick={() => setCartOpen(!cartOpen)}
                className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-50 transition-colors relative"
              >
                <ShoppingCart className="w-5 h-5 stroke-gray-500" />
                {mockCartItems.length > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-medium min-w-[16px] h-4 rounded-full flex items-center justify-center">
                    {mockCartItems.length}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {cartOpen && (
                <div className="absolute left-0 top-12 w-80 bg-white border border-gray-100 rounded-xl shadow-sm p-4 z-50" dir="rtl">
                  <p className="text-sm font-medium mb-3">
                    سلة التسوق ({mockCartItems.length} منتجات)
                  </p>
                  <div className="flex flex-col gap-2">
                    {mockCartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-gray-200 rounded-md" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-gray-400">{item.size}</p>
                        </div>
                        <span className="text-sm font-medium">{item.price} ج</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <span className="text-sm font-medium">الإجمالي: {cartTotal} ج</span>
                    <button className="px-4 py-2 bg-[#1a1a2e] text-white text-sm rounded-lg hover:opacity-90">
                      إتمام الشراء
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User */}
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
              <User className="w-5 h-5 stroke-gray-500" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-3" dir="rtl">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { setActiveNav(item.label); setMobileMenuOpen(false); }}
                className="w-full text-right px-3 py-2.5 rounded-lg text-sm hover:bg-gray-50 text-gray-700"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}