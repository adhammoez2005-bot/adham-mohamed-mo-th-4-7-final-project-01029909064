import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaTruck, FaUndo, FaShieldAlt, FaHeadset } from 'react-icons/fa';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';

export default function Footer() {
  return (
    <footer className="mt-auto">
      {/* Features Banner */}
      <div className="bg-[#f2fff7] py-6 border-y border-green-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-primary flex-shrink-0">
                <FaTruck size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Free Shipping</h4>
                <p className="text-xs text-gray-500">On orders over 500 EGP</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-primary flex-shrink-0">
                <FaUndo size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Easy Returns</h4>
                <p className="text-xs text-gray-500">14-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-primary flex-shrink-0">
                <FaShieldAlt size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Secure Payment</h4>
                <p className="text-xs text-gray-500">100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-primary flex-shrink-0">
                <FaHeadset size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">24/7 Support</h4>
                <p className="text-xs text-gray-500">Contact us anytime</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#111827] pt-16 pb-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            
            {/* Brand and Description (Spans 2 columns) */}
            <div className="lg:col-span-2 pr-4">
              <Link href="/" className="inline-flex items-center gap-2 mb-6">
                <div className="bg-white px-4 py-2 rounded">
                   <Logo />
                </div>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
              </p>
              <div className="flex gap-4 mb-6">
                <Link href="#" className="w-8 h-8 rounded-full bg-[#1F2937] flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition"><FaFacebookF size={14} /></Link>
                <Link href="#" className="w-8 h-8 rounded-full bg-[#1F2937] flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition"><FaTwitter size={14} /></Link>
                <Link href="#" className="w-8 h-8 rounded-full bg-[#1F2937] flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition"><FaInstagram size={14} /></Link>
                <Link href="#" className="w-8 h-8 rounded-full bg-[#1F2937] flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary transition"><FaYoutube size={14} /></Link>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-400 text-sm">
                  <MdPhone className="text-primary" size={18} /> +1 (800) 123-4567
                </li>
                <li className="flex items-center gap-3 text-gray-400 text-sm">
                  <MdEmail className="text-primary" size={18} /> support@freshcart.com
                </li>
                <li className="flex items-center gap-3 text-gray-400 text-sm">
                  <MdLocationOn className="text-primary" size={18} /> 123 Commerce Street, New York, NY 10001
                </li>
              </ul>
            </div>

            {/* Shop Links */}
            <div>
              <h3 className="text-white font-semibold mb-6">Shop</h3>
              <ul className="space-y-4">
                <li><Link href="/products" className="text-gray-400 hover:text-primary transition text-sm">All Products</Link></li>
                <li><Link href="/categories" className="text-gray-400 hover:text-primary transition text-sm">Categories</Link></li>
                <li><Link href="/brands" className="text-gray-400 hover:text-primary transition text-sm">Brands</Link></li>
                <li><Link href="/categories/electronics" className="text-gray-400 hover:text-primary transition text-sm">Electronics</Link></li>
                <li><Link href="/categories/mens-fashion" className="text-gray-400 hover:text-primary transition text-sm">Men's Fashion</Link></li>
                <li><Link href="/categories/womens-fashion" className="text-gray-400 hover:text-primary transition text-sm">Women's Fashion</Link></li>
              </ul>
            </div>

            {/* Account Links */}
            <div>
              <h3 className="text-white font-semibold mb-6">Account</h3>
              <ul className="space-y-4">
                <li><Link href="/profile" className="text-gray-400 hover:text-primary transition text-sm">My Account</Link></li>
                <li><Link href="/profile/orders" className="text-gray-400 hover:text-primary transition text-sm">Order History</Link></li>
                <li><Link href="/wishlist" className="text-gray-400 hover:text-primary transition text-sm">Wishlist</Link></li>
                <li><Link href="/cart" className="text-gray-400 hover:text-primary transition text-sm">Shopping Cart</Link></li>
                <li><Link href="/login" className="text-gray-400 hover:text-primary transition text-sm">Sign In</Link></li>
                <li><Link href="/register" className="text-gray-400 hover:text-primary transition text-sm">Create Account</Link></li>
              </ul>
            </div>

            {/* Support & Legal Links combined into one column to match the grid? No, the image shows Support and Legal as separate columns. Let's adjust grid: */}
            <div>
              <h3 className="text-white font-semibold mb-6">Support</h3>
              <ul className="space-y-4">
                <li><Link href="/contact" className="text-gray-400 hover:text-primary transition text-sm">Contact Us</Link></li>
                <li><Link href="/help" className="text-gray-400 hover:text-primary transition text-sm">Help Center</Link></li>
                <li><Link href="/shipping" className="text-gray-400 hover:text-primary transition text-sm">Shipping Info</Link></li>
                <li><Link href="/returns" className="text-gray-400 hover:text-primary transition text-sm">Returns & Refunds</Link></li>
                <li><Link href="/track-order" className="text-gray-400 hover:text-primary transition text-sm">Track Order</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-white font-semibold mb-6">Legal</h3>
              <ul className="space-y-4">
                <li><Link href="/privacy" className="text-gray-400 hover:text-primary transition text-sm">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-gray-400 hover:text-primary transition text-sm">Terms of Service</Link></li>
                <li><Link href="/cookie" className="text-gray-400 hover:text-primary transition text-sm">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2026 FreshCart. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <span className="text-gray-400 text-sm font-semibold tracking-wider">Visa</span>
              <span className="text-gray-400 text-sm font-semibold tracking-wider">Mastercard</span>
              <span className="text-gray-400 text-sm font-semibold tracking-wider">PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
