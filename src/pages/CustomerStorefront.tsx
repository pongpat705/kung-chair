export default function CustomerStorefront() {
  return (

<div className="bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container pb-32">

<header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-sm shadow-zinc-900/5 flex justify-between items-center px-6 h-16 w-full">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container">
<img alt="User Profile" className="w-full h-full object-cover" data-alt="Professional headshot of a smiling man with soft studio lighting and a clean neutral background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLxDpAotlQnLoWyu6IFDTBgbsNsCpVH6_DBr4K6T-jcKHtIv7d1E24PkudBXOBe-SNUIE8SADOnsyVEqKFOtQtcJwcj88v6zDwPT19Lgg6mcDnUR0sh8vWnor1gAIo32hMhucTPdjnKJ6r1eG9D6iJugUpHfV49thJA5fkA6A1f67972kVar3DAPc0HLofx8PWJILsMgf6naIb2H_wkZn6gBJ87UT6rqp1ptVfEGB6dBdHDxAZagR-1o5drDdiXDS0TsXxq469SAHH" />
</div>
</div>
<h1 className="font-['Plus_Jakarta_Sans'] font-bold tracking-tight text-xl font-extrabold tracking-tighter text-zinc-900 dark:text-zinc-50">The Culinary Editorial</h1>
<button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors active:scale-95 duration-200">
<span className="material-symbols-outlined text-orange-600 dark:text-orange-400">shopping_bag</span>
</button>
</header>
<main className="pt-20 px-6 max-w-5xl mx-auto space-y-12">

<section className="relative space-y-8">
<div className="space-y-2">
<span className="font-label text-primary font-bold tracking-widest uppercase text-xs">Curated Selection</span>
<h2 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] text-on-surface">
                    Find your next <br /> <span className="text-primary italic">masterpiece.</span>
</h2>
</div>
<div className="relative group max-w-2xl">
<div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-outline">search</span>
</div>
<input className="w-full bg-surface-container-high border-none h-16 pl-14 pr-6 rounded-2xl focus:ring-0 focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-outline text-lg" placeholder="Search restaurants, dishes, or moods..." type="text" />
</div>

<div className="flex flex-wrap gap-3 overflow-x-auto pb-2 scrollbar-hide">
<button className="px-6 py-3 rounded-full bg-primary text-on-primary font-label font-semibold text-sm shadow-lg shadow-primary/20">All Flavors</button>
<button className="px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label font-semibold text-sm transition-colors">Italian</button>
<button className="px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label font-semibold text-sm transition-colors">Burgers</button>
<button className="px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label font-semibold text-sm transition-colors">Desserts</button>
<button className="px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label font-semibold text-sm transition-colors">Japanese</button>
</div>
</section>

<section className="grid grid-cols-1 md:grid-cols-12 gap-6">
<div className="md:col-span-8 group relative overflow-hidden rounded-3xl bg-surface-container-lowest min-h-[400px]">
<img alt="Truffle Tagliatelle" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Close-up of fresh handmade tagliatelle pasta with shaved black truffles, creamy sauce, and parsley in a dark ceramic bowl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe6vXdR2t6zTl1FOYR3Sh4TMKqZBPZy4gxquV_6iw1S98Vy9gZviRu5JxGDWYzPb1KNMDPRk5UPgSIF0OtkWQJcULVig_tWTmNzexSAk9q1jIyF8w-PhxVa9fclg9VefSSynimpcOAUyLK6lOb3Sbq2f6uJ0pEQJxk7HiN_MdhQX7nD7rn4bqweEfJF6-JD7yTKueqhdIcMWYotiPSRfM5qMOgoSs9yaCQWg_mZItmXfhYVEbrfsgZgTtnYhrok-WTnJp4b_lzB-SU" />
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
<div className="absolute bottom-0 left-0 p-8 space-y-3">
<div className="inline-flex items-center gap-2 bg-primary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-on-primary-container">
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        Chef's Choice
                    </div>
<h3 className="font-headline text-4xl font-bold text-white tracking-tight">Truffle Tagliatelle</h3>
<p className="text-white/80 max-w-md font-body text-sm leading-relaxed">Hand-rolled pasta tossed in a 36-month aged parmesan cream, finished with shaved Umbrian winter truffles.</p>
</div>
</div>
<div className="md:col-span-4 flex flex-col gap-6">
<div className="flex-1 bg-surface-container-low p-6 rounded-3xl flex flex-col justify-between group cursor-pointer hover:bg-surface-container-high transition-colors">
<div>
<h4 className="font-headline text-xl font-bold">Fastest Near You</h4>
<p className="text-on-surface-variant text-sm mt-1">Under 20 mins delivery</p>
</div>
<div className="flex -space-x-3 mt-4">
<div className="w-12 h-12 rounded-full border-4 border-surface bg-zinc-200 overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Wood fired pepperoni pizza with bubbling cheese" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn9Xt0ym7aRMi-JZDbfvOH2xxEAxUfizD2WqLIqZs018NJmQCREk2KE-OxmdmBH_DEZasBhVzsCQcatwMW8424JwoEk4iM50c4bhEjZ7c5D4e7jXtM7SodDft7t8pNasTykGupW0-cxuLnByZhM-MtZv8JLlnWJLZXfnc87naRuTTjwrkSYqR6mnuaQ4mCQwp3BOitR9WVjS1-lm5jYx4w0uHKqUUDVhhKpccz4n2FI9A_MGAHV_IDAkrsB8RlRgTnCvly8YVlIepj" />
</div>
<div className="w-12 h-12 rounded-full border-4 border-surface bg-zinc-200 overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Gourmet double cheeseburger with fresh lettuce" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrx74pdu_JOeQvioaAxvvSq4ceXCn7uxQ740BGZjk_vAV10K7MVFDg8vlXuB-FlxnH7WS0QSwX97u981SYYY6IH1TKbzUP5BNKy8CCd6Gecz8EBzxMp2rEu8TdC20SSKXmEeHR8L29NIdzNe33tYU_zf5BtA1hESCH4Ny-Q4DkSXauk0QbgiKABwwHmVcmFfo7DIA0NZxLDyCwN8fbJSFQJvh6Vb_WDycwwNvYBal6vYyE3UAe6uVkHeTGWIkV02ti6_IVPDludP3j" />
</div>
<div className="w-12 h-12 rounded-full border-4 border-surface bg-zinc-300 flex items-center justify-center font-bold text-xs">+12</div>
</div>
</div>
<div className="flex-1 bg-secondary-container p-6 rounded-3xl flex flex-col justify-center items-center text-center space-y-2 group cursor-pointer active:scale-95 transition-transform">
<span className="material-symbols-outlined text-4xl text-on-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>delivery_dining</span>
<h4 className="font-headline text-lg font-bold text-on-secondary-container">Track Queue</h4>
<p className="text-on-secondary-container/70 text-xs">Live updates on 1 active order</p>
</div>
</div>
</section>

<section className="space-y-8">
<div className="flex justify-between items-end">
<div className="space-y-1">
<h3 className="font-headline text-3xl font-extrabold tracking-tight">Today's Editorial</h3>
<p className="text-on-surface-variant font-body">Hand-picked delights from our top-rated kitchens.</p>
</div>
<button className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                    View full catalog <span className="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">

<div className="flex gap-4 items-start group">
<div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface-container-low flex-shrink-0">
<img alt="Quinoa Salad" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Healthy quinoa salad bowl with avocado slices, cherry tomatoes, and microgreens on a light background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxb7BTqes1hiO4lgpH4jInwUU55NqhQvyMC-BCI71zuKIPue70LA2uGjlKVjOztBDz7mJt5zjcEC3ujqsMgmTMT71XU1h9hWiprcwKL-Fmpu1-DpOLnHUMcPF8ugF6kG8BgCZih8eNagrvH4QsQNA8r2qoCaIIghEDLoP8LeohcytpZsO1yLJEFXGSli_I1Q6Kfac94syovbHp1KZxblVQDkBw4gLMK6vkXOXDoXfxtZX8_o8JHet8f6YoSvl7L5jLJXpCjHWMzYbr" />
</div>
<div className="flex-1 space-y-1">
<div className="flex justify-between items-start">
<h5 className="font-headline font-bold text-lg leading-none">Artisan Quinoa Bowl</h5>
<span className="font-headline font-bold text-primary">$18.00</span>
</div>
<p className="text-on-surface-variant text-xs leading-relaxed line-clamp-2">Organic tricolor quinoa, Hass avocado, heirloom tomatoes, and a citrus-tahini drizzle.</p>
<div className="pt-2">
<button className="bg-surface-container-low hover:bg-primary-container hover:text-on-primary-container px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all active:scale-90">
                                Add to cart
                            </button>
</div>
</div>
</div>

<div className="flex gap-4 items-start group">
<div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface-container-low flex-shrink-0">
<img alt="Neapolitan Pizza" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Authentic Neapolitan pizza with buffalo mozzarella, basil leaves, and charred leopard-spotted crust" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCYmzpIc9PnHix-FFEfHQhEQoZ3fj4KFAEnaxmhywRTE0wifNThNiM5173004-h9OMut3Wo8qEwIkdd-4UYzQ-WXIPwNo7JV8ZwCY7a3CBpyhUiwSNX1xpjt-WsNTPyNR2lm8B0_IE_Lg28EoInQ079CoOIJs6QjyychxlL26XTCYzUZll1w3MVFsNy_Iv73L-nKk96Vg3Oe5r6l7e4L4TLtHj8YIm3V7YJXyUB2u_zqwAUwMa-hSQGVkEbXeng17kBoveVateqWCk" />
</div>
<div className="flex-1 space-y-1">
<div className="flex justify-between items-start">
<h5 className="font-headline font-bold text-lg leading-none">Bufala Margherita</h5>
<span className="font-headline font-bold text-primary">$22.00</span>
</div>
<p className="text-on-surface-variant text-xs leading-relaxed line-clamp-2">San Marzano tomatoes, buffalo mozzarella, fresh basil, and extra virgin olive oil.</p>
<div className="pt-2">
<button className="bg-surface-container-low hover:bg-primary-container hover:text-on-primary-container px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all active:scale-90">
                                Add to cart
                            </button>
</div>
</div>
</div>

<div className="flex gap-4 items-start group">
<div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface-container-low flex-shrink-0">
<img alt="Signature Burger" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Large gourmet beef burger with melting cheddar, caramelized onions, and brioche bun on a wooden board" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0jwQf_feOGYy4rTSVLTr3Jx9v0fqEHzRWaWznp5fwAyGC1jXs6SxnAt8D9uM5bA_EKG0lIyytlQ_m-zFhyomoxr0IiGLUpii03q1glKV_1w7riA8tD7CMV5RhAJ6qDhbOdH3S5H3c9zAm8sNIOynvBdSmTyGPZmPLhtbJa9SWjAbmwEUNSNQOYo3iNXVpsS5fJtVkmIiUT7kOC7MCe42lkQO1jtCCLQXeDawkjsxUre-FldRkmqRuA26tqo4dgdoeoGPMpk_pmXFy" />
</div>
<div className="flex-1 space-y-1">
<div className="flex justify-between items-start">
<h5 className="font-headline font-bold text-lg leading-none">The Editorial Burger</h5>
<span className="font-headline font-bold text-primary">$19.50</span>
</div>
<p className="text-on-surface-variant text-xs leading-relaxed line-clamp-2">Dry-aged beef patty, cave-aged cheddar, truffle aioli, and brioche bun.</p>
<div className="pt-2">
<button className="bg-surface-container-low hover:bg-primary-container hover:text-on-primary-container px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all active:scale-90">
                                Add to cart
                            </button>
</div>
</div>
</div>

<div className="flex gap-4 items-start group">
<div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface-container-low flex-shrink-0">
<img alt="Berry Cheesecake" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Slice of creamy New York cheesecake topped with fresh raspberries and a glossy berry coulis" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBm1Obvw6FBTyUgd642bGyoK-Vx-xsNIWIP-DtgXTaK_OEE1pUb278cmx87lpclfyHyI-JAGlx4f_3J5KZeu_ZfbssljzTitLVDB8ZeBvFBWp9xSlOwU7RjRK5WXrXpKiXcHcVSH_Hjyz4QMycosDhDpkPD8O8Sqxf5FL-jZX88qDNeRV-nuZTanF8k2k7ajcVSHSNm6dvYt36peYGYqnEL0TqNZN3LTy5o98v8Fqiq_E8i0JMlQgdNyqIElYrQaQTT38pdgUhM34q" />
</div>
<div className="flex-1 space-y-1">
<div className="flex justify-between items-start">
<h5 className="font-headline font-bold text-lg leading-none">Velvet Berry Tart</h5>
<span className="font-headline font-bold text-primary">$14.00</span>
</div>
<p className="text-on-surface-variant text-xs leading-relaxed line-clamp-2">Silky mascarpone cream, wild forest berries, and a buttery graham cracker crust.</p>
<div className="pt-2">
<button className="bg-surface-container-low hover:bg-primary-container hover:text-on-primary-container px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all active:scale-90">
                                Add to cart
                            </button>
</div>
</div>
</div>
</div>
</section>
</main>

<nav className="fixed bottom-0 w-full rounded-t-3xl z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-[0_-4px_20px_0_rgba(0,0,0,0.05)] flex justify-around items-center pt-3 pb-8 px-4 w-full">
<a className="flex flex-col items-center justify-center text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 rounded-xl px-4 py-1 transition-all active:scale-90 duration-150" href="#">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
<span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Explore</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-orange-500 transition-all active:scale-90 duration-150" href="#">
<span className="material-symbols-outlined">receipt_long</span>
<span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Orders</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-orange-500 transition-all active:scale-90 duration-150" href="#">
<span className="material-symbols-outlined">delivery_dining</span>
<span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Queue</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-orange-500 transition-all active:scale-90 duration-150" href="#">
<span className="material-symbols-outlined">person</span>
<span className="font-['Inter'] text-[11px] font-semibold uppercase tracking-wider mt-1">Profile</span>
</a>
</nav>

<div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-3rem)] max-w-md">
<button className="w-full signature-gradient text-white h-14 rounded-2xl flex items-center justify-between px-6 shadow-xl shadow-primary/30 active:scale-[0.98] transition-transform">
<div className="flex items-center gap-3">
<div className="bg-white/20 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">2</div>
<span className="font-headline font-bold">View Basket</span>
</div>
<span className="font-headline font-bold">$40.00</span>
</button>
</div>
</div>

  );
}
