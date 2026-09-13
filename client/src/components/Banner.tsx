
import { TruckIcon, XIcon, ZapIcon } from 'lucide-react';
import { useState } from 'react';

const Banner = () => {

    const [bannerVisible, setBannerVisible] = useState(() => {
        return sessionStorage.getItem('banner_dismissed') !== 'true';
    });

    const dismissBanner = () => {
        setBannerVisible(false);
        sessionStorage.setItem('banner_dismissed', 'true');
    };

    return (
        <div>
            {bannerVisible && (
                <div className='bg-linear-to-r from-app-green via-[#0068fa] to-app-green text-white text-xs sm:text-sm relative overflow-hidden'>

                    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2  flex-center gap-6 '>

                        <div className='flex-center gap-2'>
                            <TruckIcon className='size-6 shrink-0' />
                            <span className='font-semibold'>Complimentary Delivery on Orders Over $50</span>
                        </div>

                        <span className='hidden sm:inline text-white/40 font-bold'>|</span>

                        <div className='hidden sm:flex items-center gap-2'>
                            <ZapIcon className='size-6 fill-white text-white shrink-0' />
                            <span className='font-semibold'>Freshly Harvested. Thoughtfully Delivered.</span>
                        </div>

                    </div>

                    <button onClick={dismissBanner} className='absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors'>
                        <XIcon className='size-4' />
                    </button>

                </div>
            )}
        </div>
    )
}

export default Banner