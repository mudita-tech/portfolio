import React from 'react';
import { Sparkles, Calendar, Layers, Shield, ShoppingCart, Smartphone, Layout, CheckCircle, Database, Sheet, Truck, ScanEye, Cpu, UserCheck } from 'lucide-react';

export default function ProjectPlaceholder({ projectId, title }) {
  // Render high-fidelity graphic placeholder tailored to the specific project domain
  switch (projectId) {
    case 'woo-bundlecraft':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-amber-950/40 via-slate-900 to-orange-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <ShoppingCart className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[10px] font-mono text-slate-300">WooCommerce Core Extension</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">
              PSR-4 Architecture
            </span>
          </div>

          <div className="my-auto space-y-2.5">
            <div className="flex justify-between items-center text-xs text-slate-300 font-mono">
              <span className="font-semibold text-amber-200">Mix & Match Bundle Builder</span>
              <span className="text-emerald-400 font-semibold">Capacity: 3 / 3 Selected</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded-lg bg-white/10 border border-amber-500/40 text-[10px] text-slate-200 flex flex-col justify-between">
                <span className="font-semibold text-amber-300">Item 1 (Active)</span>
                <span className="text-[9px] text-slate-400">Inventory: In Stock</span>
              </div>
              <div className="p-2 rounded-lg bg-white/10 border border-amber-500/40 text-[10px] text-slate-200 flex flex-col justify-between">
                <span className="font-semibold text-amber-300">Item 2 (Active)</span>
                <span className="text-[9px] text-slate-400">Inventory: In Stock</span>
              </div>
              <div className="p-2 rounded-lg bg-white/10 border border-amber-500/40 text-[10px] text-slate-200 flex flex-col justify-between">
                <span className="font-semibold text-amber-300">Item 3 (Active)</span>
                <span className="text-[9px] text-slate-400">Inventory: In Stock</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Relations Index Table Active</span>
            <span className="text-amber-400">Divi 4 & 5 Compatible</span>
          </div>
        </div>
      );

    case 'woobookify':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-purple-950/40 via-slate-900 to-indigo-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[10px] font-mono text-slate-300">Universal Booking Engine</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-semibold">
              4 CPT Models
            </span>
          </div>

          <div className="my-auto space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold text-purple-200">Timeslot & Day-Range Availability</span>
              <span className="text-[10px] font-mono text-emerald-400">CSRF Nonce Verified</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              <div className="p-2 rounded bg-white/5 text-center text-[10px] text-slate-400 font-mono">09:00 AM</div>
              <div className="p-2 rounded bg-purple-600/40 border border-purple-500/50 text-center text-[10px] text-white font-mono font-bold shadow-sm">10:30 AM</div>
              <div className="p-2 rounded bg-white/5 text-center text-[10px] text-slate-400 font-mono">01:00 PM</div>
              <div className="p-2 rounded bg-white/5 text-center text-[10px] text-slate-400 font-mono">03:30 PM</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Feature Manager Architecture</span>
            <span className="text-purple-400">Zero Crash DB Safety</span>
          </div>
        </div>
      );

    case 'wc-google-sheets-sync':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-emerald-950/40 via-slate-900 to-teal-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Sheet className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] font-mono text-slate-300">Google Sheets API Client</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
              HPOS Certified
            </span>
          </div>

          <div className="my-auto space-y-1.5 font-mono text-[10px] text-slate-300">
            <div className="p-1.5 rounded bg-white/5 flex items-center justify-between">
              <span className="text-emerald-400">✓ Order #4901</span>
              <span>Nov 2026 Tab</span>
              <span className="text-slate-400">$189.00 (Synced)</span>
            </div>
            <div className="p-1.5 rounded bg-white/5 flex items-center justify-between">
              <span className="text-emerald-400">✓ Order #4902</span>
              <span>Nov 2026 Tab</span>
              <span className="text-slate-400">$245.50 (Synced)</span>
            </div>
            <div className="p-1.5 rounded bg-white/5 flex items-center justify-between">
              <span className="text-blue-400">↻ Retry Queue: 0 Pending</span>
              <span className="text-slate-400">AES-256 Auth</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Asynchronous Background WP-Cron</span>
            <span className="text-emerald-400">Duplicate Protected</span>
          </div>
        </div>
      );

    case 'finalsuspect-shipping':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-blue-950/40 via-slate-900 to-cyan-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[10px] font-mono text-slate-300">DTDC Courier API v4</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold">
              AWB Automation
            </span>
          </div>

          <div className="my-auto space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold text-cyan-200">Live Consignment Tracking</span>
              <span className="text-[10px] font-mono text-emerald-400">API Connected</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1 font-mono text-[10px]">
              <div className="flex justify-between text-slate-300">
                <span>AWB: D40928174</span>
                <span className="text-cyan-300">In Transit</span>
              </div>
              <div className="text-[9px] text-slate-400">Barcode Labels Generated • Status Synced to WC</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Reverse Lookup Engine</span>
            <span className="text-cyan-400">Zero Error Fulfillment</span>
          </div>
        </div>
      );

    case 'multiplicity-booking-plugin':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-rose-950/40 via-slate-900 to-amber-950/30 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-rose-400" />
              <span className="text-[10px] font-mono text-slate-300">Google Calendar & Meet OAuth2</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-semibold">
              Wix to Divi Migration
            </span>
          </div>

          <div className="my-auto space-y-2">
            <div className="text-xs font-serif italic text-amber-200">Custom Luxury Booking Portal</div>
            <div className="p-2 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300 flex items-center justify-between">
              <span>Dedicated DB: wp_mwe_bookings</span>
              <span className="text-emerald-400">Token Refresh OK</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Automated Meet Link Dispatch</span>
            <span className="text-rose-400">Custom Error Logger</span>
          </div>
        </div>
      );

    case 'my-ai-system':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-cyan-950/40 via-slate-900 to-blue-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <ScanEye className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[10px] font-mono text-slate-300">Playwright & Chrome Headless</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold">
              Automated QA Engine
            </span>
          </div>

          <div className="my-auto space-y-1.5 font-mono text-[10px]">
            <div className="p-1.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex justify-between">
              <span>[1] Hero typography exactness</span>
              <span>✅ APPLIED</span>
            </div>
            <div className="p-1.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex justify-between">
              <span>[2] Services directory button link</span>
              <span>✅ APPLIED</span>
            </div>
            <div className="p-1.5 rounded bg-white/5 text-slate-300 flex justify-between">
              <span>[3] Mobile viewport layout parity</span>
              <span className="text-cyan-400">1440x900 & 375x812</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Google Doc Request Parser</span>
            <span className="text-cyan-400">Zero Regressions</span>
          </div>
        </div>
      );

    case 'ai-seos':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-purple-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[10px] font-mono text-slate-300">AI-SEOS v2.0 CLI Router</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold">
              Zero-Dependency Core
            </span>
          </div>

          <div className="my-auto space-y-1.5 font-mono text-[10px] text-slate-300">
            <div className="p-1.5 rounded bg-white/5 flex justify-between">
              <span className="text-indigo-400">$ seos gate --verify</span>
              <span className="text-emerald-400">Passed (All Checks)</span>
            </div>
            <div className="p-1.5 rounded bg-white/5 flex justify-between">
              <span>Task Recovery Checkpoint</span>
              <span className="text-slate-400">Automatic Rollback</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>State Machine Transition</span>
            <span className="text-indigo-400">AST Syntax Validator</span>
          </div>
        </div>
      );

    case 'face-attendance':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] font-mono text-slate-300">DeepFace & MediaPipe</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">
              Academic Architecture
            </span>
          </div>

          <div className="my-auto space-y-2 text-center p-2">
            <div className="inline-block p-2 rounded-full bg-emerald-500/10 text-emerald-400 mb-1">
              <UserCheck className="w-6 h-6 mx-auto" />
            </div>
            <p className="text-xs font-mono text-slate-300">Real-Time Facial Landmark & Biometric Verification</p>
            <p className="text-[10px] font-mono text-slate-500">ONNX Model Quantization • Contactless Attendance</p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Cosine Distance Matching</span>
            <span className="text-amber-400">Status: Requires Confirmation</span>
          </div>
        </div>
      );

    case 'final-suspect-portal':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-blue-950/40 via-slate-900 to-indigo-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] font-mono text-slate-300">Node.js + Prisma + MySQL</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-semibold">
              RBAC Hierarchy
            </span>
          </div>

          <div className="grid grid-cols-12 gap-2 my-auto">
            <div className="col-span-4 bg-white/5 rounded-lg p-2 space-y-1 text-[9px] font-mono text-slate-400">
              <div className="text-blue-300 font-bold">Roles</div>
              <div>• Admin</div>
              <div>• Manager</div>
              <div>• Agent</div>
            </div>
            <div className="col-span-8 bg-white/5 rounded-lg p-2 space-y-1 font-mono text-[9px]">
              <div className="text-slate-300 font-bold">Tiered Discount Engine</div>
              <div className="text-emerald-400">Order #8012: -$32.00 (Tier 2)</div>
              <div className="text-slate-400">TanStack Table v8 React 18 UI</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Zod Validation & JWT Auth</span>
            <span className="text-blue-400">Full-Stack Architecture</span>
          </div>
        </div>
      );

    case 'quiz-application':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-emerald-950/40 via-slate-900 to-teal-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] font-mono text-slate-300">React Native 0.86 + Expo 57</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
              Firebase 12 Auth & DB
            </span>
          </div>

          <div className="max-w-[210px] mx-auto w-full bg-white/5 rounded-xl p-2.5 space-y-1.5 border border-white/10 my-auto shadow-inner font-mono">
            <div className="flex justify-between items-center text-[9px] text-slate-300">
              <span>Question 04 / 10</span>
              <span className="text-emerald-400 font-bold">Score: 350</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="w-2/3 h-full bg-emerald-400 rounded-full" />
            </div>
            <div className="space-y-1 text-[8px] text-slate-300">
              <div className="p-1 rounded bg-white/10">A. AsyncStorage Sync</div>
              <div className="p-1 rounded bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 font-semibold">
                ✓ B. Real-time Firestore Sync
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>Subject Question Banks</span>
            <span className="text-emerald-400">Offline Fallback Ready</span>
          </div>
        </div>
      );

    case 'friendverse':
      return (
        <div className="w-full h-56 bg-gradient-to-br from-violet-950/40 via-slate-900 to-pink-950/40 p-4 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-pink-400" />
              <span className="text-[10px] font-mono text-slate-300">Next.js 14 + Three.js</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 font-semibold">
              React Three Fiber
            </span>
          </div>

          <div className="my-auto space-y-2 text-center p-2">
            <div className="inline-block p-2 rounded-full bg-pink-500/10 text-pink-400 mb-1">
              <Sparkles className="w-6 h-6 mx-auto animate-pulse" />
            </div>
            <p className="text-xs font-mono text-slate-300">Interactive 3D Memory Galleries & Spatial Audio</p>
            <p className="text-[10px] font-mono text-slate-500">GSAP • Lenis Smooth Scroll • Supabase Cloud</p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
            <span>GitHub: mudita-tech/FriendVerse</span>
            <span className="text-pink-400">WebGL Shader Shading</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-56 bg-slate-900 p-4 flex flex-col justify-center items-center text-center">
          <Layout className="w-8 h-8 text-slate-600 mb-2" />
          <p className="text-xs text-slate-400 font-mono">{title}</p>
        </div>
      );
  }
}
