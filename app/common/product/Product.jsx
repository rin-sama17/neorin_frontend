import Link from 'next/link'
import ShowImage from '@/common/image/ShowImage'
import { formatToman } from '@/lib/utils'

const Product = ({ product }) => {
    const hasGallery = product.gallery && product.gallery.length > 0
    const imageUrl = product.image?.currentImage

    return (
        <Link
            href={`/products/${product.slug}/${product.id}`}
            className="group bg-white rounded-2xl shadow-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-hover block"
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                {imageUrl && (
                    <ShowImage
                        src={imageUrl}
                        width={300}
                        height={400}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                )}
                {hasGallery && (
                    <ShowImage
                        src={product.gallery[0]?.url?.currentImage || product.gallery[0]?.currentImage}
                        width={300}
                        height={400}
                        alt={product.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                )}
                {product.is_special == 1 && (
                    <span className="absolute top-3 right-3 px-3 py-1 bg-secondary text-white text-xs font-medium rounded-full">
                        ویژه
                    </span>
                )}
            </div>
            <div className="p-3 md:p-4">
                <h3 className="text-sm font-semibold text-text-primary line-clamp-1 mb-1">
                    {product.title}
                </h3>
                {product.product_status && (
                    <p className="text-xs text-text-secondary line-clamp-1 mb-2">
                        {product.product_status}
                    </p>
                )}
                {product.price && (
                    <span className="text-sm font-bold text-primary">
                        {formatToman(product.price)}
                    </span>
                )}
            </div>
        </Link>
    )
}

export default Product
