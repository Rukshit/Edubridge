import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Globe, Mail, Shield, BookOpen } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <GraduationCap className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight font-heading">
                EduBridge
              </span>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              An enterprise multilingual communication and academic guidance platform connecting students, educators, and families across language barriers.
            </p>
            <div className="text-[11px] text-slate-400 flex items-center gap-2 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Stage 1 Frontend Foundation Active
            </div>
          </div>

          {/* Product links */}
          <div>
            <h4 className="font-semibold text-white uppercase text-[11px] tracking-wider mb-3 font-mono">
              Product & Modules
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Communication Rooms
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Multilingual Translation
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Academic Progress
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Guide Center
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Meeting Coordination
                </a>
              </li>
            </ul>
          </div>

          {/* Role portals */}
          <div>
            <h4 className="font-semibold text-white uppercase text-[11px] tracking-wider mb-3 font-mono">
              Role Workspaces
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/app/student" className="hover:text-white transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/app/teacher" className="hover:text-white transition-colors">
                  Faculty & Advisor Portal
                </Link>
              </li>
              <li>
                <Link to="/app/parent" className="hover:text-white transition-colors">
                  Parent & Guardian Portal
                </Link>
              </li>
              <li>
                <Link to="/app/admin" className="hover:text-white transition-colors">
                  University Admin / HOD
                </Link>
              </li>
              <li>
                <Link to="/app/communication/std-101" className="hover:text-white transition-colors">
                  Tri-Party Room Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Project & Legal Disclaimer */}
          <div>
            <h4 className="font-semibold text-white uppercase text-[11px] tracking-wider mb-3 font-mono">
              Platform Information
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <span className="text-slate-300">Contact:</span> info@edubridge.university.demo
              </li>
              <li>
                <span className="text-slate-300">Institutional Pilot:</span> University Demonstration
              </li>
              <li className="pt-2 text-slate-400 text-[11px] leading-relaxed">
                Stage 1 is a frontend prototype. All user records, scores, and messages shown are simulated demonstration data.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} EduBridge Platform. Developed for University Academic Support.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Notice (Demo)</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service (Demo)</span>
            <span className="hover:text-slate-300 cursor-pointer">Security Overview</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
