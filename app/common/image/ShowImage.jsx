import Image from "next/image";

const BASE_URL = (process.env.NEXT_PUBLIC_IMAGE_URL ?? "").replace(/\/+$/, "");

const isLocalHost = (url) => {
  try {
    const { hostname } = new URL(url);
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
};

const IS_LOCAL = isLocalHost(BASE_URL);

export const getImageUrl = (src) => {
  if (!src) return null;
  const path = src.replace(/\\/g, "/");
  if (/^https?:\/\//.test(path)) return path;
  return `${BASE_URL}/${path.replace(/^\/+/, "")}`;
};

const ShowImage = ({
  src,
  alt = "",
  priority = false,
  isFile = false,
  ...props
}) => {
  const fullSrc = getImageUrl(src);
  return (
    <Image
      src={isFile ? src : fullSrc}
      alt={alt}
      priority={priority}
      unoptimized={IS_LOCAL}
      {...props}
    />
  );
};

export default ShowImage;
