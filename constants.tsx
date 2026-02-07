
import React from 'react';
import { Shield, Zap, Smartphone, Cpu, Wifi, Activity, Cloud, Lock } from 'lucide-react';
import { Feature, Product, Step } from './types';

export const NAV_LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'Products', id: 'products' },
  { name: 'Solutions', id: 'solutions' },
  { name: 'About', id: 'about' },
  { name: 'Contact', id: 'contact' },
];

export const CATEGORIES = ['All', 'Smart Lighting', 'Security', 'Sensors', 'Smart Plug', 'Others'];
export const CONNECTIVITY_OPTIONS = ['WiFi', 'Zigbee', 'Bluetooth'];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Advanced Automation',
    description: 'Set custom schedules for lighting, climate, and appliances with precision.',
    icon: 'Cpu',
  },
  {
    id: 'f2',
    title: 'Bank-Grade Security',
    description: 'Protect your sanctuary with end-to-end encrypted surveillance systems.',
    icon: 'Shield',
  },
  {
    id: 'f3',
    title: 'Energy Efficiency',
    description: 'Reduce your carbon footprint with AI-driven energy consumption monitoring.',
    icon: 'Zap',
  },
  {
    id: 'f4',
    title: 'Unified Control',
    description: 'Manage every aspect of your home through a single, elegant interface.',
    icon: 'Smartphone',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Smart Hub Elite',
    description: 'The neural center for your entire ecosystem.',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
    price: '$199',
    category: 'Others',
    connectivity: 'WiFi',
  },
  {
    id: 'p2',
    name: 'OmniSense Camera',
    description: '4K HDR vision with night-sight capability.',
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&q=80&w=800',
    price: '$249',
    category: 'Security',
    connectivity: 'WiFi',
  },
  {
    id: 'p3',
    name: 'Aura Lighting Kit',
    description: '16 million colors to match every mood.',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800',
    price: '$129',
    category: 'Smart Lighting',
    connectivity: 'Zigbee',
  },
  {
    id: 'p4',
    name: 'EcoStat Pro',
    description: 'Smart thermal management for any home.',
    image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&q=80&w=800',
    price: '$179',
    category: 'Sensors',
    connectivity: 'Bluetooth',
  },
  {
    id: 'p5',
    name: 'Lumina Wall Sconce',
    description: 'Elegant smart lighting for your living room.',
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800',
    price: '$89',
    category: 'Smart Lighting',
    connectivity: 'WiFi',
  },
  {
    id: 'p6',
    name: 'SecureGuard Door Lock',
    description: 'Biometric security for your front door.',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
    price: '$299',
    category: 'Security',
    connectivity: 'Zigbee',
  },
  {
    id: 'p7',
    name: 'Flow Sensor',
    description: 'Detect leaks and monitor water usage.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    price: '$49',
    category: 'Sensors',
    connectivity: 'Bluetooth',
  },
  {
    id: 'p8',
    name: 'VoltPlug Mini',
    description: 'Compact smart plug with energy monitoring.',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
    price: '$29',
    category: 'Smart Plug',
    connectivity: 'WiFi',
  },
];

export const STEPS: Step[] = [
  {
    number: 1,
    title: 'Connect Devices',
    description: 'Effortlessly pair all your smart appliances through our plug-and-play protocol.',
  },
  {
    number: 2,
    title: 'Control via App',
    description: 'Customize your settings and create scenes using our intuitive mobile application.',
  },
  {
    number: 3,
    title: 'Enjoy Smart Living',
    description: 'Sit back and let our AI optimize your home for comfort and security.',
  },
];

export const IconMap: Record<string, React.ElementType> = {
  Cpu,
  Shield,
  Zap,
  Smartphone,
  Wifi,
  Activity,
  Cloud,
  Lock,
};
