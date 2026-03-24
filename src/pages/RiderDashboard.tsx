export default function RiderDashboard() {
  return (

<div className="bg-surface font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container">

<nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-sm shadow-zinc-900/5 flex justify-between items-center px-6 h-16 w-full no-line-rule tonal-shift">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container">
<img alt="Rider Profile" className="w-full h-full object-cover" data-alt="Close-up portrait of a friendly professional delivery rider with a modern helmet in a city environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFsbXJ4BKpugGX0ri7sVEMuOemzaVAZjGqbTCjERNHvMhHhupgUNVZclRxbaLhqF8QGovBQGXSUfYqq3EgZDe4t46ME_ctS3BwL8SvSSTj5rFUi8nAzFjAfPSbclkLG1b2hlrgcivoAn6jZ64CRTGvRjaTWpxV8fItIhBZBeI4x-zKboqfYi4aWiWhVHlKTAKixP7SU2z0J6QUA9ZSRjiW90sYp0005I6QWGMRnWgR2agW6YM7KbBr_txAOSfiiDi2O7ZWGBu9IR1v" />
</div>
<span className="font-headline font-extrabold tracking-tighter text-xl text-zinc-900 dark:text-zinc-50">The Culinary Editorial</span>
</div>
<div className="flex items-center gap-4">
<button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-zinc-100 dark:bg-zinc-800 transition-colors active:scale-95 duration-200 text-zinc-500 dark:text-zinc-400">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-zinc-100 dark:bg-zinc-800 transition-colors active:scale-95 duration-200 text-orange-600 dark:text-orange-400">
<span className="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
</button>
</div>
</nav>
<main className="pt-20 pb-32 px-6 max-w-2xl mx-auto space-y-8">

<header className="space-y-1">
<p className="font-label text-xs font-semibold uppercase tracking-widest text-primary">Live Dashboard</p>
<h1 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface">Good evening, Marcus</h1>
</header>

<section className="relative">
<div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_-4px_20px_0_rgba(0,0,0,0.05)] no-line-rule">
<div className="p-6 space-y-6">
<div className="flex justify-between items-start">
<div>
<span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container/10 text-primary text-[10px] font-bold uppercase tracking-wider mb-2">New Delivery Request</span>
<h2 className="font-headline text-2xl font-bold text-on-surface">Order #8829</h2>
</div>
<div className="text-right">
<p className="font-headline text-xl font-extrabold text-on-surface">$14.50</p>
<p className="text-xs text-outline font-medium">Estimated Pay</p>
</div>
</div>

<div className="space-y-4 relative">
<div className="absolute left-[11px] top-6 bottom-6 w-0.5 bg-surface-container-high border-dashed border-l-2 border-outline-variant"></div>
<div className="flex items-start gap-4 relative z-10">
<div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-white">
<span className="material-symbols-outlined text-[14px]" data-icon="restaurant" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
</div>
<div>
<p className="text-xs font-bold text-outline uppercase tracking-tighter">Pickup</p>
<p className="font-headline font-bold text-on-surface">Le Petit Bistro</p>
<p className="text-sm text-on-surface-variant">224 Rue de Rivoli, Paris</p>
</div>
</div>
<div className="flex items-start gap-4 relative z-10">
<div className="w-6 h-6 rounded-full bg-on-surface flex items-center justify-center text-white ring-4 ring-white">
<span className="material-symbols-outlined text-[14px]" data-icon="location_on" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
</div>
<div>
<p className="text-xs font-bold text-outline uppercase tracking-tighter">Drop-off</p>
<p className="font-headline font-bold text-on-surface">Julianne Moore</p>
<p className="text-sm text-on-surface-variant">15 Avenue Montaigne, Apt 4B</p>
</div>
</div>
</div>

<div className="rounded-xl h-40 bg-surface-container-low overflow-hidden relative">
<div className="absolute inset-0 bg-cover bg-center grayscale opacity-80" data-alt="A clean, minimalist street map of Paris with a highlighted delivery route line in vibrant orange" data-location="Paris" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA2Xqb7F1uIvZT6Xwg1kErqIw2Dkb_I4kQLdz42jJbqzpsCTVzeM759ph6cooBRmm8bHlGqMzbY9VzW71AN9nMKIcE6QbIy5oKWDbCjSmpCmrbR64414zsRboIeZibfpFBItKpHthxaBseVgVlWEXv13uq19cHeFRcSAmy4CcPiNXid2_wM8D4UQXP9LZ8qysCGjy94g07WLDAqJZnHuAue51UKibVas6kaCLMkN5U8Pr2pvW6H-zs4EARYBnuHmH54qmGTCrxh8Pze')" }}>
</div>
<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-12">
<div className="w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20 animate-pulse"></div>
<div className="w-3 h-3 rounded-full bg-on-surface ring-4 ring-on-surface/20"></div>
</div>
</div>

<button className="w-full editorial-gradient py-4 rounded-xl text-white font-headline font-bold text-lg shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
                        Accept Delivery
                    </button>
</div>
</div>
</section>

<section className="space-y-4">
<div className="flex items-center justify-between">
<h3 className="font-headline text-xl font-bold text-on-surface">My Queue</h3>
<span className="text-xs font-bold text-primary bg-primary-container/10 px-2 py-1 rounded-full">2 Active</span>
</div>
<div className="grid grid-cols-1 gap-4">

<div className="bg-surface-container-low rounded-xl p-5 space-y-4 hover:bg-surface-container-lowest transition-colors group">
<div className="flex justify-between items-start">
<div className="flex items-center gap-3">
<div className="w-12 h-12 rounded-lg bg-surface-container-high overflow-hidden">
<img alt="Food order" className="w-full h-full object-cover" data-alt="Exquisite gourmet food arrangement featuring roasted vegetables and herbs, shot in high-end editorial food photography style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7tHuBD8yALi0FPsZNmn0ymF95jOd3ozRXDdMuahvBZSTXPO3d50w_oIgd92l0t9UwBqIlPqSqCgKmcqPVArIWdOLmRYk6VQ3Eb0gXv5YOjKDu-xhDbtqvWL7RzWIJaFLwYnYtggqw3SwbqLbrp-KoqwVGIxHLgYusIxj7hutpUV9LynUdG5oJe43tJjn1P3C1T568xzIGh0XXSeVIrYq1bKt88B0ra3jxjOnAR2p1bFtorOycHdW8X6fgH2bhx0wg0MS-2jTNQVw6" />
</div>
<div>
<p className="font-headline font-bold text-on-surface">The Green Kitchen</p>
<p className="text-xs text-on-surface-variant">Order #8824 • 3 items</p>
</div>
</div>
<span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-[10px] font-bold uppercase tracking-wider">Arrived at Merchant</span>
</div>
<div className="flex gap-2">
<button className="flex-1 bg-surface-container-highest text-on-surface py-2 rounded-lg text-sm font-semibold hover:bg-surface-container transition-colors">
                            Confirm Pickup
                        </button>
<button className="w-12 bg-surface-container-highest flex items-center justify-center rounded-lg text-on-surface">
<span className="material-symbols-outlined text-xl" data-icon="call">call</span>
</button>
</div>
</div>

<div className="bg-surface-container-low rounded-xl p-5 space-y-4 hover:bg-surface-container-lowest transition-colors group">
<div className="flex justify-between items-start">
<div className="flex items-center gap-3">
<div className="w-12 h-12 rounded-lg bg-surface-container-high overflow-hidden">
<img alt="Food order" className="w-full h-full object-cover" data-alt="A top-down shot of a gourmet neapolitan pizza with fresh basil and buffalo mozzarella on a dark textured background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCowbzZvxzn-fjdhFEsb_j60r3dt1YzTfWnMUn_SJRVh-5Di0vrJvnD-MS9Bkmd9BYX-mIRF0pbiO2XH1jDU7AXm5rOj8Zhi6WdVGSVVLv5CrwvsXhbghrrRldt06mDwEHmuzt1b2e_JlWPVGfjyJvX3yCxJbmZY2XKV_eXX-KnnFmCi8q8h7fXCnmgMgTJMAwkr7GHlFkg8vPn-ky6Btu_Xw4BQ9Mt9soV9l5C1xzymxuL8mIElD_3E2XcwWg67LxzPOj8-uvhkax1" />
</div>
<div>
<p className="font-headline font-bold text-on-surface">Pizzeria d'Oro</p>
<p className="text-xs text-on-surface-variant">Order #8821 • 1 item</p>
</div>
</div>
<span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-wider">Heading to Pickup</span>
</div>
<div className="flex gap-2">
<button className="flex-1 bg-surface-container-highest text-on-surface py-2 rounded-lg text-sm font-semibold hover:bg-surface-container transition-colors">
                            View Details
                        </button>
<button className="w-12 bg-surface-container-highest flex items-center justify-center rounded-lg text-on-surface">
<span className="material-symbols-outlined text-xl" data-icon="navigation">navigation</span>
</button>
</div>
</div>
</div>
</section>

<section className="grid grid-cols-2 gap-4">
<div className="bg-surface-container-low p-5 rounded-xl">
<p className="text-xs font-bold text-outline uppercase tracking-tighter mb-1">Total Earned</p>
<p className="font-headline text-2xl font-extrabold text-on-surface">$142.80</p>
<div className="mt-2 text-[10px] text-secondary font-bold flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]" data-icon="trending_up">trending_up</span>
                    +12% from yesterday
                </div>
</div>
<div className="bg-surface-container-low p-5 rounded-xl">
<p className="text-xs font-bold text-outline uppercase tracking-tighter mb-1">Shift Time</p>
<p className="font-headline text-2xl font-extrabold text-on-surface">4h 22m</p>
<div className="mt-2 text-[10px] text-on-surface-variant font-medium">8 deliveries completed</div>
</div>
</section>
</main>

<div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-40">
<div className="glass-effect bg-white/80 dark:bg-zinc-900/80 p-4 rounded-2xl shadow-xl flex items-center justify-between no-line-rule">
<div className="flex items-center gap-3">
<div className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></div>
<div>
<p className="text-[10px] font-bold text-outline uppercase tracking-tighter">Current Task</p>
<p className="text-sm font-bold">Pick up Order #8824</p>
</div>
</div>
<button className="bg-on-surface text-white px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-widest active:scale-95 transition-transform">
                Open Map
            </button>
</div>
</div>

<nav className="fixed bottom-0 w-full rounded-t-3xl z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-[0_-4px_20px_0_rgba(0,0,0,0.05)] no-line-rule tonal-shift flex justify-around items-center pt-3 pb-8 px-4 w-full">
<button className="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-orange-500 transition-all active:scale-90 duration-150">
<span className="material-symbols-outlined" data-icon="restaurant">restaurant</span>
<span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Explore</span>
</button>
<button className="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-orange-500 transition-all active:scale-90 duration-150">
<span className="material-symbols-outlined" data-icon="receipt_long">receipt_long</span>
<span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Orders</span>
</button>
<button className="flex flex-col items-center justify-center text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 rounded-xl px-4 py-1 active:scale-90 duration-150">
<span className="material-symbols-outlined" data-icon="delivery_dining" style={{ fontVariationSettings: "'FILL' 1" }}>delivery_dining</span>
<span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Queue</span>
</button>
<button className="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-orange-500 transition-all active:scale-90 duration-150">
<span className="material-symbols-outlined" data-icon="person">person</span>
<span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Profile</span>
</button>
</nav>
</div>

  );
}
