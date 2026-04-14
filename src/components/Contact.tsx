import { Mail, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section className="bg-white py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light tracking-wider uppercase mb-6">
            Connect
          </h2>
          <div className="w-16 h-px bg-red-600 mx-auto mb-8"></div>
          <p className="text-xl font-light text-gray-600 leading-relaxed max-w-2xl mx-auto">
            For inquiries about available works, commissions, or exhibitions,
            reach out directly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <a
            href="mailto:contact@derekdupreeart.com"
            className="group border-2 border-black hover:border-red-600 hover:bg-red-600 p-12 transition-all duration-500"
          >
            <Mail size={48} className="mb-6 group-hover:text-white transition-colors" />
            <h3 className="text-2xl font-light tracking-wide uppercase mb-3 group-hover:text-white transition-colors">
              Email
            </h3>
            <p className="text-gray-600 font-light group-hover:text-white transition-colors">
              contact@derekdupreeart.com
            </p>
          </a>

          <a
            href="https://www.instagram.com/dreamofart/"
            target="_blank"
            rel="noopener noreferrer"
            className="group border-2 border-black hover:border-red-600 hover:bg-red-600 p-12 transition-all duration-500"
          >
            <Instagram size={48} className="mb-6 group-hover:text-white transition-colors" />
            <h3 className="text-2xl font-light tracking-wide uppercase mb-3 group-hover:text-white transition-colors">
              Instagram
            </h3>
            <p className="text-gray-600 font-light group-hover:text-white transition-colors">
              @dreamofart
            </p>
          </a>
        </div>
      </div>

      <footer className="border-t border-gray-200 pt-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm font-light tracking-widest uppercase text-gray-500">
            © {new Date().getFullYear()} Derek Dupree Art. All Rights Reserved.
          </p>
        </div>
      </footer>
    </section>
  );
}
