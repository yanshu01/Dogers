"use client";

import React from "react";
import Link from "next/link";
import { Home, Mail, Phone, MessageCircle } from "lucide-react";

export default function Taskbar() {
 const apps = [
  { 
    id: "home", 
    label: "Home", 
    icon: <Home className="h-5 w-5" />, 
    href: "/" 
  },
  { 
    id: "mail", 
    label: "Mail", 
    icon: <Mail className="h-5 w-5" />, 
    href: "mailto:yatinsharma1007@gmail.com?subject=Job%20Application&body=Hello%20Yatin,%0D%0AI%20would%20like%20to%20connect%20with%20you%20regarding%20the%20manual%20tester%20role.%0D%0ARegards," 
  },
  { 
    id: "phone", 
    label: "Phone", 
    icon: <Phone className="h-5 w-5" />, 
    href: "tel:+917017565812" 
  },
  { 
    id: "chat", 
    label: "Chat", 
    icon: <MessageCircle className="h-5 w-5" />, 
    href: "https://wa.me/917017565812" 
  },
];


  return (
    <div className="fixed bottom-0 left-0 w-full bg-white shadow-2xl border-t py-2">
      <div className="flex justify-center gap-6">
        {apps.map((app) => (
          <Link
            key={app.id}
            href={app.href}
            target={app.href.startsWith("http") ? "_blank" : undefined}
            className="flex flex-col items-center text-sm p-2 rounded-lg transition text-gray-600 hover:bg-gray-100"
          >
            {app.icon}
            <span className="text-xs">{app.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
