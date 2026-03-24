//

export default function MerchantDashboard() {
  return (

<div className="bg-surface font-body text-on-surface min-h-screen pb-24">

<header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-sm shadow-stone-200/50 dark:shadow-none">
<div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-2xl mx-auto">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-orange-600 dark:text-orange-400" data-icon="restaurant_menu">restaurant_menu</span>
<h1 className="font-headline font-extrabold italic text-lg text-orange-700 dark:text-orange-500 tracking-tight">The Culinary Editorial</h1>
</div>
<div className="flex items-center gap-4">
<div className="flex items-center bg-surface-container px-4 py-2 rounded-full gap-3">
<span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Store Status</span>
<button className="w-12 h-6 bg-secondary rounded-full relative flex items-center px-1 transition-colors">
<div className="w-4 h-4 bg-white rounded-full translate-x-6"></div>
</button>
<span className="text-xs font-bold text-secondary uppercase">Open</span>
</div>
<button className="p-2 hover:bg-stone-100/50 rounded-full transition-colors active:scale-95 duration-150 text-stone-500">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
</div>
</div>
</header>
<main className="max-w-screen-2xl mx-auto px-6 pt-24 pb-12">

<div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
<div className="md:col-span-8">
<h2 className="font-headline text-4xl font-extrabold tracking-tight mb-2">Merchant Dashboard</h2>
<p className="text-on-surface-variant font-medium">Welcome back, Le Petit Bistro. You have 4 active orders.</p>
</div>

<div className="md:col-span-4 grid grid-cols-2 gap-4">
<div className="bg-surface-container-lowest p-4 rounded-xl flex flex-col justify-between shadow-sm">
<span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Today's Revenue</span>
<span className="text-2xl font-headline font-bold text-primary">$1,248.50</span>
</div>
<div className="bg-surface-container-lowest p-4 rounded-xl flex flex-col justify-between shadow-sm">
<span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Total Orders</span>
<span className="text-2xl font-headline font-bold text-on-surface">42</span>
</div>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

<div className="lg:col-span-2 space-y-8">
<div>
<div className="flex items-center justify-between mb-6">
<h3 className="font-headline text-2xl font-bold">Active Orders</h3>
<div className="flex gap-2">
<span className="bg-surface-container-high px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">Live Tracker</span>
</div>
</div>
<div className="grid grid-cols-1 gap-4">

<div className="bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col md:flex-row shadow-sm border-l-4 border-primary">
<div className="p-6 flex-1">
<div className="flex justify-between items-start mb-4">
<div>
<span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase mb-2 inline-block">Preparing</span>
<h4 className="text-xl font-bold">#ORD-8821</h4>
</div>
<div className="text-right">
<p className="text-xs text-on-surface-variant font-bold uppercase">Pickup Est.</p>
<p className="font-headline font-bold text-lg">12:45 PM</p>
</div>
</div>
<div className="space-y-2 mb-6">
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Customer</span>
<span className="font-bold">Julianne Moore</span>
</div>
<div className="flex justify-between text-sm items-start">
<span className="text-on-surface-variant">Items</span>
<span className="font-medium text-right">2x Truffle Tagliatelle, 1x Caesar Salad, 2x Pinot Grigio</span>
</div>
</div>
<div className="flex gap-3">
<button className="flex-1 py-3 rounded-lg bg-secondary text-white font-bold text-sm transition-transform active:scale-95">Mark as Ready</button>
<button className="px-4 py-3 rounded-lg bg-surface-container-high text-on-surface font-bold text-sm"><span className="material-symbols-outlined align-middle" data-icon="print">print</span></button>
</div>
</div>
<div className="hidden md:block w-48 bg-stone-100 relative overflow-hidden">
<img alt="" className="absolute inset-0 w-full h-full object-cover opacity-80" data-alt="Close-up of fresh pasta with black truffle shavings and herbs on a white ceramic plate in professional lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_ILt_v3Xdcnz87SkKkyOA1E52Xb2GmDK34BTMWQ_nHbrBtNvb2cvtz8huTOt9vkTJ_lzC4e--CC8JrJ55ZDF39uPjoGqU-Q68Vh7vSMosQR7WfnMs1heko96QC13q-qIaewzDoIHcwJVu16j2ttujG2wPvsIQWyVfnMKjhWcFsyzIST84IiRWJt0IwsmgbFqmTuigEygGMDbwmFzjntcK9RObZvJuX-rPDA2O3_Cl1Ulv6g2-yJ9j4tJPRFeMqnSa7Hej5oFVBoe5" />
</div>
</div>

<div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border-l-4 border-tertiary">
<div className="flex justify-between items-start mb-4">
<div>
<span className="bg-tertiary-container text-on-tertiary-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase mb-2 inline-block">Pending</span>
<h4 className="text-xl font-bold">#ORD-8825</h4>
</div>
<div className="text-right">
<p className="text-xs text-on-surface-variant font-bold uppercase">Requested</p>
<p className="font-headline font-bold text-lg">12:32 PM</p>
</div>
</div>
<div className="space-y-2 mb-6 text-sm">
<div className="flex justify-between">
<span className="text-on-surface-variant">Customer</span>
<span className="font-bold">Marcus Chen</span>
</div>
<div className="flex justify-between">
<span className="text-on-surface-variant">Items</span>
<span className="font-medium">1x Wagyu Burger, 1x Sweet Potato Fries</span>
</div>
</div>
<div className="flex gap-3">
<button className="flex-1 py-3 rounded-lg editorial-gradient text-white font-bold text-sm transition-transform active:scale-95 shadow-md">Accept Order</button>
<button className="flex-1 py-3 rounded-lg bg-surface-container-high text-on-surface font-bold text-sm transition-transform active:scale-95">Decline</button>
</div>
</div>
</div>
</div>
</div>

<div className="lg:col-span-1">
<div className="bg-surface-container-low rounded-2xl p-6">
<div className="flex items-center justify-between mb-8">
<h3 className="font-headline text-xl font-bold">Menu</h3>
<button className="w-10 h-10 rounded-full editorial-gradient text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform">
<span className="material-symbols-outlined" data-icon="add">add</span>
</button>
</div>
<div className="space-y-6">

<div className="group">
<div className="flex items-center gap-4 mb-3">
<div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-stone-200">
<img alt="" className="w-full h-full object-cover" data-alt="Gourmet salad bowl with fresh greens, avocado, and seeds on a light marble background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8iOKHvTjbBPBtG7u-9Ospk_JMexhl1v7MsXWlz4EPMivwb6xs6qYujQEOZFVlbZOSZR6Z8LhxJvnh9MoZ1ywdLrq_Iuxp4a36mZqKOrLJF_xAVLGYzn47s3TdDQJQIihahe2pXafqSJZFPp_PianssG4kdHtPsqQqHOhnr8qAVM1zbdsQW9w9ySMnbwew2MjVsgVuydTYa8-9Dsm67M_rSlc0Gps5JcvgsRUluVyGFg14qvecQEChai2tQ8Ifj8UAoWJP_6cEPGPX" />
</div>
<div className="flex-1 min-w-0">
<h4 className="font-bold truncate">Truffle Tagliatelle</h4>
<div className="flex items-center gap-2">
<span className="text-[10px] text-secondary font-bold uppercase">Live</span>
<span className="w-1 h-1 rounded-full bg-outline-variant"></span>
<span className="text-xs text-on-surface-variant">Main Course</span>
</div>
</div>
</div>
<div className="flex items-center justify-between gap-4">
<div className="flex-1 relative">
<span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold text-xs">$</span>
<input className="w-full pl-6 pr-4 py-2 bg-surface-container-highest rounded-lg text-sm font-bold border-none focus:ring-1 focus:ring-primary/30" type="text" defaultValue="24.00" />
</div>
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-xl" data-icon="edit">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:text-error transition-colors">
<span className="material-symbols-outlined text-xl" data-icon="delete">delete</span>
</button>
</div>
</div>

<div className="group">
<div className="flex items-center gap-4 mb-3">
<div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-stone-200">
<img alt="" className="w-full h-full object-cover" data-alt="Premium beef burger with melting cheese and artisan bun on a dark wood background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxcraZWzzLPg7mRaP1DcG2hiF2NaaYbOuykW6hr1xbmWuIGtDtEfNSjIWyUdQTUyWing4N24yOipt9d1OsShcj3FLPLpDjF9lvtNVvXme4yr25jPOKRaCyrgWQMv-4EBWHthJbFc3aBhvBlWsNriPvG5mYUDDYxr2HjGyKum_V_Y2xYqVZYiyXZOSVBILKpiZn2alkeMIr3pK86z3M3ac1KqLT5sklRx6m-i62jZawyzYnyyMqHRxtoGj06KOjrcncxW6TgVWgvIDT" />
</div>
<div className="flex-1 min-w-0">
<h4 className="font-bold truncate">Wagyu Beef Burger</h4>
<div className="flex items-center gap-2">
<span className="text-[10px] text-secondary font-bold uppercase">Live</span>
<span className="w-1 h-1 rounded-full bg-outline-variant"></span>
<span className="text-xs text-on-surface-variant">Main Course</span>
</div>
</div>
</div>
<div className="flex items-center justify-between gap-4">
<div className="flex-1 relative">
<span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold text-xs">$</span>
<input className="w-full pl-6 pr-4 py-2 bg-surface-container-highest rounded-lg text-sm font-bold border-none focus:ring-1 focus:ring-primary/30" type="text" defaultValue="19.50" />
</div>
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-xl" data-icon="edit">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:text-error transition-colors">
<span className="material-symbols-outlined text-xl" data-icon="delete">delete</span>
</button>
</div>
</div>

<div className="group opacity-60">
<div className="flex items-center gap-4 mb-3">
<div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-stone-200 grayscale">
<img alt="" className="w-full h-full object-cover" data-alt="Decadent chocolate dessert with berries and gold leaf garnish in soft focus" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK3ufOdl1kH-KsMP0A27W567KFNnxDyssMRYW2u64r4xwP_SMw_VxaFyjx4R9oiUbPz3BaF1v3HS90o8x7zTHsrxFsiYUD8SZ2UufidFErRe9tFuFBS3NAFG6xUpMUWEFPvBJkJog79DaZmlQKs74EM6f-kp9teyE-2ThBNwvTNfkiU9IKucFgX29MDGp5cR27JOTGB7JxW63RJhLKZTWtmwg5nPkP3DhW3OnrBsZRRVZ5yPoYKqAfCcjQtI33416wQmg2vcQSVsIe" />
</div>
<div className="flex-1 min-w-0">
<h4 className="font-bold truncate">Chocolate Fondant</h4>
<div className="flex items-center gap-2">
<span className="text-[10px] text-stone-500 font-bold uppercase">Sold Out</span>
<span className="w-1 h-1 rounded-full bg-outline-variant"></span>
<span className="text-xs text-on-surface-variant">Dessert</span>
</div>
</div>
</div>
<div className="flex items-center justify-between gap-4">
<div className="flex-1 relative">
<span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold text-xs">$</span>
<input className="w-full pl-6 pr-4 py-2 bg-surface-container-highest rounded-lg text-sm font-bold border-none focus:ring-1 focus:ring-primary/30" disabled type="text" defaultValue="12.00" />
</div>
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-xl" data-icon="refresh">refresh</span>
</button>
<button className="p-2 text-on-surface-variant hover:text-error transition-colors">
<span className="material-symbols-outlined text-xl" data-icon="delete">delete</span>
</button>
</div>
</div>
</div>
<button className="w-full mt-8 py-3 border border-outline-variant rounded-xl text-on-surface-variant font-bold text-sm hover:bg-surface-container-highest transition-colors">
                        View All Menu Items
                    </button>
</div>
</div>
</div>
</main>

<nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-[0_-4px_20px_0_rgba(0,0,0,0.05)] z-50 rounded-t-3xl md:hidden">
<a className="flex flex-col items-center justify-center text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 rounded-2xl py-2 px-4 transition-transform active:translate-y-[-2px] duration-200" href="#">
<span className="material-symbols-outlined" data-icon="explore">explore</span>
<span className="font-inter text-[11px] font-semibold uppercase tracking-widest mt-1">Explore</span>
</a>
<a className="flex flex-col items-center justify-center text-stone-400 dark:text-stone-500 py-2 px-4 hover:text-orange-500 dark:hover:text-orange-300" href="#">
<span className="material-symbols-outlined" data-icon="receipt_long">receipt_long</span>
<span className="font-inter text-[11px] font-semibold uppercase tracking-widest mt-1">Orders</span>
</a>
<a className="flex flex-col items-center justify-center text-stone-400 dark:text-stone-500 py-2 px-4 hover:text-orange-500 dark:hover:text-orange-300" href="#">
<span className="material-symbols-outlined" data-icon="account_balance_wallet">account_balance_wallet</span>
<span className="font-inter text-[11px] font-semibold uppercase tracking-widest mt-1">Wallet</span>
</a>
<a className="flex flex-col items-center justify-center text-stone-400 dark:text-stone-500 py-2 px-4 hover:text-orange-500 dark:hover:text-orange-300" href="#">
<span className="material-symbols-outlined" data-icon="person">person</span>
<span className="font-inter text-[11px] font-semibold uppercase tracking-widest mt-1">Profile</span>
</a>
</nav>

<div className="hidden md:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col gap-6 p-4 bg-surface-container-lowest rounded-full shadow-lg z-40">
<button className="p-3 bg-orange-50 text-orange-600 rounded-full transition-colors">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
</button>
<button className="p-3 text-stone-400 hover:text-orange-500 transition-colors">
<span className="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
</button>
<button className="p-3 text-stone-400 hover:text-orange-500 transition-colors">
<span className="material-symbols-outlined" data-icon="analytics">analytics</span>
</button>
<button className="p-3 text-stone-400 hover:text-orange-500 transition-colors">
<span className="material-symbols-outlined" data-icon="settings">settings</span>
</button>
</div>
</div>

  );
}
