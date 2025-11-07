import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <Image src="/globe.svg" width={20} height={20} alt="logo" />
              <span className="text-sm font-semibold tracking-wide">Binary Market</span>
            </div>
            <p className="mt-3 text-xs text-gray-300">
              The world's leading decentralized prediction market platform.
            </p>
            <div className="mt-3 text-xs text-gray-400">© 2024 Binary Market</div>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Markets</h4>
            <ul className="mt-3 space-y-2 text-xs text-gray-300">
              <li><a href="#" className="hover:text-white">Trending</a></li>
              <li><a href="#" className="hover:text-white">Politics</a></li>
              <li><a href="#" className="hover:text-white">Crypto</a></li>
              <li><a href="#" className="hover:text-white">Technology</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Learn</h4>
            <ul className="mt-3 space-y-2 text-xs text-gray-300">
              <li><a href="#" className="hover:text-white">Documentation</a></li>
              <li><a href="#" className="hover:text-white">How it Works</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Company</h4>
            <ul className="mt-3 space-y-2 text-xs text-gray-300">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Privacy</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 text-center text-xs text-gray-400">
          © 2024 Binary Market. All rights reserved.
        </div>
      </div>
    </footer>
  );
}