import VerticalSlider from './VerticalSlider'

const defaultCol1 = [
    { id: 1, bg: '#1a1a2e', label: 'Noir Collection' },
    { id: 2, bg: '#16213e', label: 'Dusk Series' },
    { id: 3, bg: '#0f3460', label: 'Edge Design' },
    { id: 4, bg: '#533483', label: 'Void Premium' },
    { id: 5, bg: '#2d6a4f', label: 'Flux Natural' },
    { id: 6, bg: '#1b4332', label: 'Raw Classic' },
]

const defaultCol2 = [
    { id: 7, bg: '#3d0000', label: 'Ember Warm' },
    { id: 8, bg: '#6b2737', label: 'Bloom Soft' },
    { id: 9, bg: '#9c4668', label: 'Haze Light' },
    { id: 10, bg: '#7b2d8b', label: 'Fade Grace' },
    { id: 11, bg: '#4a1942', label: 'Burn Luxury' },
    { id: 12, bg: '#c47aad', label: 'Glow Delicate' },
]

const defaultCol3 = [
    { id: 13, bg: '#0d2137', label: 'Deep Calm' },
    { id: 14, bg: '#1b3a4b', label: 'Still Peace' },
    { id: 15, bg: '#144552', label: 'Wave Flow' },
    { id: 16, bg: '#2e6b8a', label: 'Drift Dream' },
    { id: 17, bg: '#1f7a8c', label: 'Cold Comfort' },
    { id: 18, bg: '#0e4d6a', label: 'Tide Rest' },
]

export default function VerticalSliderSection({
    col1 = defaultCol1,
    col2 = defaultCol2,
    col3 = defaultCol3,
}) {
    return (
        <section className="relative min-h-[60vh] md:min-h-screen grid lg:grid-cols-2 items-center justify-center overflow-hidden py-12 md:py-16 px-4 bg-slate-900 text-white">
            <div className="flex flex-col z-10 mb-8 lg:mb-0">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6">
                    Breeze
                </h2>
                <p className="text-base md:text-lg text-slate-400 mb-8 max-w-md leading-7">
                    خرید راحت از کالای خواب لوکس با تنوع بیش از هزار پارچه مختلف
                </p>
                <a href="/order" className="btn btn-secondary w-fit text-white bg-white/10 hover:bg-white/20">
                    سفارش اختصاصی
                </a>
            </div>
            <div className="relative flex gap-1.5 h-[50vh] md:h-[70vh] lg:h-[80vh] w-full max-w-xl skew-x-[-8deg]">
                <VerticalSlider cards={col1} duration={20} direction="up" />
                <VerticalSlider cards={col2} duration={15} direction="down" />
                <VerticalSlider cards={col3} duration={25} direction="up" />
            </div>
        </section>
    )
}
