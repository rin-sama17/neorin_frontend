export default function SearchBar() {
  return (
    <div className='hidden md:flex items-center flex-1 max-w-md mx-8'>
      <div className='relative w-full'>
        <input
          type='text'
          placeholder='جستجوی محصولات...'
          className='w-full h-10 pl-4 pr-10 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all'
        />
        <svg
          className='absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'>
          <circle cx='11' cy='11' r='8' />
          <line x1='21' y1='21' x2='16.65' y2='16.65' />
        </svg>
      </div>
    </div>
  );
}
