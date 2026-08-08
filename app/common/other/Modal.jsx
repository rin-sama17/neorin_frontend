export function modal({ children }) {
  return (
    <div className='flex min-h-screen items-center justify-center bg-[#FAFAFA] px-4 py-10'>
      <div className='w-full max-w-105 rounded-2xl border border-[#ECECEC] bg-white px-6 py-10 sm:px-8'>
        {children}
      </div>
    </div>
  );
}
