import { Link } from 'react-router-dom';
import { Briefcase, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl text-slate-50">
                FreelanceHub
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm mb-6">
              Butun dunyo bo'ylab eng yaxshi frilanserlar va mijozlar bilan bog'laning. Karyerangizni qurib, mukammal iste'dodlarni toping va biznesingizni rivojlantiring.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-slate-50 mb-4">Platforma</h4>
            <ul className="space-y-3">
              <li><Link to="/jobs" className="hover:text-primary transition-colors">Ishlar</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Biz Haqimizda</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Aloqa</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-slate-50 mb-4">Huquqiy</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary transition-colors">Maxfiylik Siyosati</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Xizmat Shartlari</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Siyosati</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} FreelanceHub. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};
