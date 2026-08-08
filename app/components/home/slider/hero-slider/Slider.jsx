import ShowImage from '@/common/image/ShowImage'
import Link from 'next/link'

const Slider = ({ slider }) => (
    <Link href={slider.link || '#'} target="_blank" className="block">
        {slider.type == 0 ? (
            <ShowImage
                src={slider.image}
                width={1200}
                height={500}
                alt={slider.title || 'slider'}
                className="rounded-3xl h-[250px] sm:h-[350px] md:h-[450px] w-full object-cover"
                priority
            />
        ) : (
            <div className="flex flex-col md:flex-row items-center justify-between w-full h-[250px] sm:h-[350px] md:h-[450px] overflow-hidden rounded-3xl bg-slate-100">
                <div className="text-right p-6 md:p-10 max-w-md">
                    {slider.title && (
                        <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
                            {slider.title}
                        </h2>
                    )}
                    {slider.description && (
                        <p className="text-sm md:text-base text-text-secondary leading-7">
                            {slider.description}
                        </p>
                    )}
                </div>
                <div className="w-full md:w-2/5 h-48 md:h-full">
                    <ShowImage
                        src={slider.image}
                        width={400}
                        height={450}
                        alt={slider.title || 'slider'}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        )}
    </Link>
)

export default Slider
