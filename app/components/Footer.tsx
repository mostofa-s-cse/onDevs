export default function Footer() {
  return (
    <footer className="py-20 px-8 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold tracking-tighter mb-6">ONDEVS</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-sm mb-8">
            Empowering businesses with innovative technology solutions. Let&apos;s build something amazing together.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors cursor-pointer">f</div>
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-blue-400 hover:text-white transition-colors cursor-pointer">t</div>
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors cursor-pointer">in</div>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Company</h4>
          <ul className="space-y-4 text-zinc-600 dark:text-zinc-400 text-sm">
            <li className="hover:text-black dark:hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-black dark:hover:text-white cursor-pointer">Our Process</li>
            <li className="hover:text-black dark:hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-black dark:hover:text-white cursor-pointer">Blog</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Contact</h4>
          <ul className="space-y-4 text-zinc-600 dark:text-zinc-400 text-sm">
            <li>hello@ondevs.com</li>
            <li>+1 (555) 123-4567</li>
            <li>Silicon Valley, CA</li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-zinc-100 dark:border-zinc-900 text-xs text-zinc-400 flex justify-between">
        <p>© {new Date().getFullYear()} OnDevs. All rights reserved.</p>
        <div className="flex gap-6">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
