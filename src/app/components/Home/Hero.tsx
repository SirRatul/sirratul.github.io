import Link from 'next/link';
import Image from 'next/image';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className='relative py-20 sm:py-24 md:py-32 lg:py-36 overflow-hidden'>
      {/* Gradient Background — extra depth in dark mode */}
      <div className='absolute inset-0 -z-10'>
        <div className='absolute inset-0 bg-gradient-to-br from-blue-100/80 via-white to-purple-100/80 dark:from-slate-950 dark:via-slate-900 dark:to-[#0c1428]'></div>
        <div
          className='absolute inset-0 dark:bg-[radial-gradient(ellipse_90%_50%_at_50%_-20%,rgba(59,130,246,0.14),transparent_50%)]'
          aria-hidden
        />
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary-strong/20 dark:bg-primary-strong/25 rounded-full blur-3xl'></div>
        <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 dark:bg-indigo-500/15 rounded-full blur-3xl'></div>
        <div
          className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(720px,95vw)] h-[min(420px,45vh)] rounded-full bg-primary-strong/5 dark:bg-blue-500/10 blur-3xl pointer-events-none'
          aria-hidden
        />
        {/* Noise texture */}
        <div
          className='absolute inset-0 opacity-[0.02] dark:opacity-[0.03]'
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
          }}
        ></div>
      </div>

      <div className='container max-w-7xl mx-auto px-4'>
        <div className='max-w-4xl mx-auto text-center'>
          <div className='hero-scale-in flex justify-center items-center mb-8'>
            <div className='relative hero-glow'>
              <Image
                src='/profile.webp'
                alt='Samsul Islam'
                width={160}
                height={160}
                preload
                className='rounded-full w-40 h-40 object-cover ring-4 ring-primary-strong shadow-2xl shadow-primary-strong/30 relative z-10'
              />
              <div className='absolute inset-0 rounded-full ring-4 ring-primary-strong/20 animate-pulse z-10'></div>
            </div>
          </div>

          <h1
            className='hero-slide-up text-[2.75rem] sm:text-6xl md:text-7xl font-extrabold mb-6'
            style={{ fontWeight: 800, lineHeight: 1.05 }}
          >
            Hi, I&apos;m{' '}
            <span className='whitespace-nowrap text-primary bg-gradient-to-r from-primary-strong to-blue-600 dark:from-primary dark:to-blue-500 bg-clip-text text-transparent'>
              Samsul Islam
            </span>
          </h1>

          <div className='hero-slide-up mb-8'>
            <p className='text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-slate-200 font-semibold mb-6'>
              Senior Frontend Developer | 4+ Years of Excellence
            </p>
            <p className='text-sm sm:text-base md:text-lg text-gray-600 dark:text-slate-400 mb-4'>
              React & Next.js Specialist | Shopify Expert | Performance Optimizer
            </p>
            <p className='text-sm sm:text-base md:text-lg text-gray-700 dark:text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed'>
              I build scalable, performance-focused web applications used by thousands.
            </p>

            {/* Availability Badge */}
            <div className='inline-flex items-center gap-2 mt-6 px-4 py-2 bg-green-50 dark:bg-green-900/20 border-2 border-green-500/30 rounded-full'>
              <span className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></span>
              <span className='text-sm font-semibold text-green-700 dark:text-green-300'>
                Available for Remote Roles
              </span>
            </div>

            {/* Social Icons Inline */}
            <div className='flex justify-center space-x-6 mt-8'>
              <a
                href='https://github.com/SirRatul'
                target='_blank'
                rel='noopener noreferrer'
                className='text-3xl text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary icon-transition'
                aria-label='Visit my GitHub profile'
                title='GitHub'
              >
                <FaGithub />
              </a>
              <a
                href='https://www.linkedin.com/in/samsulislam/'
                target='_blank'
                rel='noopener noreferrer'
                className='text-3xl text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary icon-transition'
                aria-label='Visit my LinkedIn profile'
                title='LinkedIn'
              >
                <FaLinkedin />
              </a>
              <a
                href='https://www.facebook.com/samsul.ratul'
                target='_blank'
                rel='noopener noreferrer'
                className='text-3xl text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary icon-transition'
                aria-label='Visit my Facebook profile'
                title='Facebook'
              >
                <FaFacebook />
              </a>
            </div>
          </div>

          <div className='hero-slide-up flex flex-col md:flex-row justify-center gap-6 mt-10'>
            <div>
              <Link href='/#projects' className='cta-primary w-full md:w-auto md:min-w-[200px]'>
                View Projects
              </Link>
            </div>
            <div>
              <Link href='/#contact' className='cta-secondary w-full md:w-auto md:min-w-[200px]'>
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
