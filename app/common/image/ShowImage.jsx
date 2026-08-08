import Image from 'next/image';

const ShowImage = ({ alt, src, ...props }) => {
  const canOptimize =
    process.env.NEXT_PUBLIC_BACKEND_URL === 'http://localhost:8000'
      ? false
      : true;
  const fullSrc = src.startsWith('http')
    ? src
    : `${process.env.NEXT_PUBLIC_BACKEND_URL}/${src}`;
  if (!canOptimize) {
    return <Image alt={alt} src={fullSrc} priority unoptimized {...props} />;
  }
  return <Image alt={alt} src={fullSrc} priority {...props} />;
};

export default ShowImage;
