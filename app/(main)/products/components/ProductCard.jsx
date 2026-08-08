'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, Plus, Star } from 'lucide-react';
import WishlistButton from '@/components/WishlistButton';
import ShowImage from '@/common/image/ShowImage';

export default function ProductCard({
  product,
  liked,
  onQuickView,
  onQuickAdd,
}) {
  const {
    slug,
    title,
    image,
    price,
    final_price: finalPrice,
    has_discount: hasDiscount,
    stock,
    category,
    sizes = [],
    fabrics = [],
    rating,
  } = product;
  console.log(image);
  const discountPercent = hasDiscount
    ? Math.round(100 - (finalPrice / price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className='group relative'>
      <div className='relative aspect-[4/5] rounded-3xl overflow-hidden bg-gray-100 shadow-sm group-hover:shadow-lg transition-shadow'>
        <Link href={`/products/${slug}`}>
          {image ? (
            <ShowImage
              src={image.currentImage}
              alt={title}
              width={300}
              height={400}
              className='object-cover transition-transform duration-500 group-hover:scale-105'
            />
          ) : (
            <div className='absolute inset-0 bg-gray-100' />
          )}
        </Link>

        {/* badges */}
        <div className='absolute top-3 right-3 flex flex-col gap-1.5 z-10'>
          {hasDiscount && (
            <span className='bg-secondary text-white text-[11px] font-medium px-2.5 py-1 rounded-full'>
              ٪{discountPercent}-
            </span>
          )}
          {product.is_special && (
            <span className='bg-primary text-white text-[11px] font-medium px-2.5 py-1 rounded-full'>
              ویژه
            </span>
          )}
        </div>

        <div className='absolute top-3 left-3 z-10'>
          <WishlistButton
            productId={product.id}
            initialLiked={liked}
            className='bg-white/90 backdrop-blur rounded-full p-1.5'
          />
        </div>

        {stock === 0 && (
          <div className='absolute inset-0 bg-white/60 flex items-center justify-center'>
            <span className='text-xs font-medium text-primary bg-white px-3 py-1.5 rounded-full'>
              ناموجود
            </span>
          </div>
        )}

        {/* quick actions — appear on hover (desktop) */}
        <div className='absolute bottom-3 inset-x-3 flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 z-10'>
          <button
            type='button'
            onClick={() => onQuickView?.(product)}
            className='flex-1 bg-white/95 backdrop-blur text-primary text-xs font-medium rounded-full py-2 flex items-center justify-center gap-1.5 hover:bg-white'>
            <Eye size={14} /> مشاهده سریع
          </button>
          {stock > 0 && (
            <button
              type='button'
              onClick={() => onQuickAdd?.(product)}
              className='bg-primary text-white rounded-full p-2.5 hover:bg-primary/90'
              title='افزودن سریع'>
              <Plus size={14} />
            </button>
          )}
        </div>
      </div>

      <Link href={`/products/${slug}`} className='block mt-3'>
        {category?.name && (
          <p className='text-[11px] text-gray-400 mb-0.5'>{category.name}</p>
        )}
        <h3 className='text-sm font-medium text-primary line-clamp-1'>
          {title}
        </h3>

        {rating > 0 && (
          <div className='flex items-center gap-1 mt-1'>
            <Star size={12} className='fill-secondary text-secondary' />
            <span className='text-xs text-gray-500'>{rating.toFixed(1)}</span>
          </div>
        )}

        <div className='flex items-center gap-2 mt-1.5'>
          {hasDiscount && (
            <span className='text-xs text-gray-400 line-through'>
              {price.toLocaleString()}
            </span>
          )}
          <span className='text-sm font-semibold text-primary'>
            {finalPrice.toLocaleString()} تومان
          </span>
        </div>

        {sizes.length > 0 && (
          <div className='flex flex-wrap gap-1 mt-2'>
            {sizes.slice(0, 3).map((s) => (
              <span
                key={s.id}
                className='text-[10px] text-gray-500 border border-gray-200 rounded-md px-1.5 py-0.5'>
                {s.width}×{s.height}
              </span>
            ))}
            {sizes.length > 3 && (
              <span className='text-[10px] text-gray-400 px-1'>
                +{sizes.length - 3}
              </span>
            )}
          </div>
        )}

        {fabrics.length > 0 && (
          <div className='flex items-center -space-x-2 space-x-reverse mt-2'>
            {fabrics.slice(0, 3).map((f) => (
              <span
                key={f.id}
                className='w-6 h-6 rounded-full overflow-hidden border-2 border-white relative bg-gray-100'>
                {f.image && (
                  <ShowImage
                    src={f.image}
                    alt={f.title}
                    fill
                    className='object-cover'
                  />
                )}
              </span>
            ))}
            {fabrics.length > 3 && (
              <span className='w-6 h-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[9px] text-gray-500'>
                +{fabrics.length - 3}
              </span>
            )}
          </div>
        )}
      </Link>
    </motion.div>
  );
}
