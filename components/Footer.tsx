import Link from "next/link";
import {
  Youtube, Linkedin, Facebook, Moon, Sun,
} from "lucide-react";
//import {PhoneIcon} from '@heroicons/react/24/outline';
import { MessageCircle } from 'lucide-react'; // WhatsApp icon equivalent
import { Instagram } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Your existing footer content goes here */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
                <div className="space-y-6">
                  <h2 className="text-3xl lg:text-4xl font-serif bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent font-bold tracking-tight">
                     <Link href="/" className="block hover:text-amber-500 transition-colors font-medium">The Relationships Lab </Link>
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                    Science and Ancient Wisdom backed relationship recovery. Resolve conflicts, build habits, heal emotions.
                  </p>
                  <p className="text-base font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
  <MessageCircle className="w-5 h-5 text-emerald-500 hover:text-emerald-600 transition-colors" />
  WhatsApp: <a href="https://wa.me/919540964715" className="hover:text-amber-500 font-bold transition-colors">+91 95409 64715</a>
</p>

                </div>
                
                <div className="grid grid-cols-2 gap-8 text-sm lg:text-base">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-lg font-serif">Discover</h3>
                    <div className="space-y-2">
                      <Link href="/about" className="block hover:text-amber-500 transition-colors font-medium">About</Link>
                      <Link href="/Investors" className="block hover:text-amber-500 transition-colors font-medium">Investors</Link>
                      <Link href="/blog" className="block hover:text-amber-500 transition-colors font-medium">Blogs</Link>
                      <Link href="/case-studies" className="block hover:text-amber-500 transition-colors font-medium">Case Studies</Link>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-lg font-serif">Connect</h3>
                    <div className="space-y-2">
                      <Link href="/privacy" className="block hover:text-amber-500 transition-colors font-medium">Privacy</Link>
                      <Link href="/terms" className="block hover:text-amber-500 transition-colors font-medium">Terms</Link>
                      <Link href="/Contact" className="block hover:text-amber-500 transition-colors font-medium">Contact</Link>
                      {/*<Link href="/books" className="block hover:text-amber-500 transition-colors font-medium">Reading Room</Link>*/}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-slate-200/50 dark:border-slate-700/50 mt-16 pt-12 text-center">
                <div className="flex justify-center space-x-8 mb-8">
                  <Link href="https://www.youtube.com/@TheRelationshipsLabs" className="group p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-amber-100 hover:dark:bg-amber-900/30 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-110" target="_blank" rel="noopener noreferrer">
                    <Youtube className="w-7 h-7 text-slate-600 dark:text-slate-300 group-hover:text-amber-500" />
                  </Link>
                  {/*
                  <Link href="https://www.linkedin.com/company/therelationshipslab/" className="group p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-amber-100 hover:dark:bg-amber-900/30 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-110" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-7 h-7 text-slate-600 dark:text-slate-300 group-hover:text-amber-500" />
                  </Link>
                  */}
                  <Link 
  href="https://www.instagram.com/therelationshipslab/" 
  className="group p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-amber-100 hover:dark:bg-amber-900/30 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-110" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <Instagram className="w-7 h-7 text-slate-600 dark:text-slate-300 group-hover:text-amber-500" />
</Link>
                  <Link href="https://www.facebook.com/TheRelationshipsLab" className="group p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-amber-100 hover:dark:bg-amber-900/30 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-110" target="_blank" rel="noopener noreferrer">
                    <Facebook className="w-7 h-7 text-slate-600 dark:text-slate-300 group-hover:text-amber-500" />
                  </Link>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  © {new Date().getFullYear()} The Relationships Lab. All rights reserved.
                </p>
                 <div className="flex justify-center items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-3">
                  <Image
                            src="/India.png"
                            alt="Made in India"
                            width={42}
                            height={42}
                            className="rounded-2xl shadow-xl group-hover:shadow-2xl"
                            priority
                          />
                 <span className="ml-1 text-sm text-amber-700">
                    
                  In gratitude to the divine and all who came before us, whose wisdom supports our path.
                 </span>
                 </div>
              </div>
        
      </div>
    </footer>
  );
}
