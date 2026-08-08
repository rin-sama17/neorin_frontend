'use client'
import { useState, useRef } from 'react'
import { use } from 'react'
import { useProduct, useGalleryMutations } from '@/hooks/admin'
import FormContainer from '@/components/forms/FormContainer'
import ConfirmAllert from '@/common/other/ConfirmAllert'
import ShowImage from '@/common/image/ShowImage'
import Link from 'next/link'
import toast from 'react-hot-toast'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE = 5 * 1024 * 1024

const GalleryPage = ({ params }) => {
    const { id } = use(params)
    const { data: productResponse, isLoading } = useProduct(id)
    const { createGallery, deleteGallery, isCreating } = useGalleryMutations()
    const [files, setFiles] = useState([])
    const inputRef = useRef(null)

    const product = productResponse?.data ?? productResponse
    const gallery = product?.gallery || []

    const handleFiles = e => {
        const selected = Array.from(e.currentTarget.files)
        const valid = []
        for (const file of selected) {
            if (!ACCEPTED_TYPES.includes(file.type)) {
                toast.error(`${file.name}: فرمت نامعتبر`)
                continue
            }
            if (file.size > MAX_SIZE) {
                toast.error(`${file.name}: حجم بیش از ۵ مگابایت`)
                continue
            }
            valid.push(file)
        }
        setFiles(prev => [...prev, ...valid])
        if (inputRef.current) inputRef.current.value = ''
    }

    const handleUpload = async () => {
        if (files.length === 0) return
        const formData = new FormData()
        files.forEach(file => formData.append('images[]', file))
        formData.append('product_id', id)
        try {
            await createGallery({ data: formData, productId: id })
            setFiles([])
        } catch {}
    }

    const handleDelete = async imageId => {
        try {
            await deleteGallery({ id: imageId })
        } catch {}
    }

    if (isLoading) return <div className="animate-pulse p-8">...</div>
    if (!product) return <div className="p-8 text-text-secondary">محصول یافت نشد.</div>

    return (
        <FormContainer title="مدیریت گالری" subtitle={product.name}>
            <div className="flex items-center justify-between mb-6">
                <Link href={`/admin/product/edit/${id}`} className="btn btn-outline">
                    ویرایش محصول
                </Link>
            </div>

            <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 hover:border-primary/40 transition-colors mb-6">
                <label className="flex flex-col items-center gap-2 cursor-pointer">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    <span className="text-sm text-text-secondary">برای آپلود کلیک کنید</span>
                    <span className="text-xs text-slate-400">JPG, PNG, WEBP (حداکثر ۵ مگابایت)</span>
                    <input ref={inputRef} type="file" multiple accept="image/*" className="hidden" onChange={handleFiles} />
                </label>
            </div>

            {files.length > 0 && (
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-text-primary">{files.length} فایل جدید</span>
                        <button type="button" onClick={handleUpload} disabled={isCreating} className="btn btn-primary btn-sm">
                            {isCreating ? 'در حال آپلود...' : 'آپلود تصاویر'}
                        </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                        {files.map((file, i) => (
                            <div key={i} className="relative group rounded-xl overflow-hidden border border-slate-200">
                                <img src={URL.createObjectURL(file)} alt="" className="w-full h-24 object-cover" />
                                <button
                                    type="button"
                                    onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))}
                                    className="absolute top-1 right-1 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition"
                                >
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {gallery.length > 0 && (
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-text-primary">تصاویر موجود ({gallery.length})</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                        {gallery.map(item => (
                            <div key={item.id} className="relative group rounded-xl overflow-hidden border border-slate-200">
                                <ShowImage src={item.image?.currentImage} className="w-full h-24 object-cover" width={160} height={96} />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <ConfirmAllert
                                        title="حذف تصویر"
                                        helper="آیا از حذف این تصویر مطمئن هستید؟"
                                        onConfirm={() => handleDelete(item.id)}
                                        triggerClassName="bg-white/90 hover:bg-white text-red-500 rounded-full w-8 h-8 flex items-center justify-center"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {gallery.length === 0 && files.length === 0 && (
                <div className="text-center py-12 text-text-secondary">هیچ تصویری وجود ندارد.</div>
            )}
        </FormContainer>
    )
}

export default GalleryPage