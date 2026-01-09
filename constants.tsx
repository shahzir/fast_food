
import React from 'react';
import { MenuItem } from './types';

export const PHONE_NUMBER = "923202604703";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Zinger Supreme Burger',
    price: 450,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    description: 'Crispy hand-breaded chicken thigh, fresh iceberg, and our signature spicy mayo in a toasted bun.'
  },
  {
    id: '2',
    name: 'Peri Peri Grilled Pizza',
    price: 950,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    description: 'Succulent peri-peri chicken chunks, capsicum, olives, and premium mozzarella on a hand-tossed crust.'
  },
  {
    id: '3',
    name: 'Loaded Masala Fries',
    price: 250,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=800',
    description: 'Crispy golden fries tossed in our secret Makli masala blend, drizzled with spicy cheese sauce.'
  },
  {
    id: '4',
    name: 'Club Sandwich (Extra Cheese)',
    price: 380,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800',
    description: 'Classic three-layer sandwich with grilled chicken, egg, cucumber, and a double slice of melting cheese.'
  },
  {
    id: '5',
    name: 'Chilled Soft Drinks',
    price: 100,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800',
    description: 'Choose from ice-cold Coke, Sprite, or Fanta. Perfectly chilled for a refreshing experience.'
  }
];

export const Logo = ({ className }: { className?: string }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-yellow-500 rounded-full animate-pulse opacity-30 blur-sm"></div>
    <div className="relative bg-slate-950 border-2 border-yellow-500 rounded-full w-full h-full flex flex-col items-center justify-center p-1 text-center shadow-xl shadow-yellow-500/10">
      <svg className="w-1/2 h-1/2 text-yellow-500 mb-0.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z" />
      </svg>
      <div className="flex flex-col items-center leading-none">
        <span className="text-[10px] font-black text-white uppercase tracking-tighter">Soojal's</span>
        <span className="text-[6px] font-bold text-yellow-500 uppercase tracking-widest">Fast Food</span>
        <span className="text-[5px] font-bold text-red-500 uppercase mt-0.5">Makli</span>
      </div>
    </div>
  </div>
);
