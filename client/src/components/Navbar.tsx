
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { ArrowUpRightIcon, ChevronDownIcon, LogOutIcon, MapPinIcon, MenuIcon, PackageIcon, SearchIcon, ShieldIcon, ShoppingCartIcon, UserIcon, XIcon } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'


const Navbar = () => {

    const {user,logout}=useAuth()
    const { cartCount, setIsCartOpen } = useCart()
    const [searchQuery, setSearchQuery] = useState("")
    const [userMenuOpen, setUserMenuOpen] = useState(false)

    const navigate = useNavigate()

    const handleSearch = (e: React.SubmitEvent) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
            setSearchQuery('')
        }
    }

    const handleLogout = () => {
        logout()
        setUserMenuOpen(false)
        navigate('/')
    }

    return (

        <nav className='bg-white sticky top-0 z-50 border-b border-app-border'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20 gap-4'>

                {/* Logo */}
                <Link to='/' className='flex items-center gap-2 text-[22px] font-medium shrink-0'>
                    <img src={assets.logo} alt='Logo' className='w-40 h-30 object-contain' />
                </Link>

                <div className='w-full flex items-center justify-end gap-4 lg:gap-10'>

                    {/* Nav Links - Desktop */}
                    <div className='hidden md:flex items-center gap-6 text-md font-bold text-zinc-600'>
                        <Link to='/'>Home</Link>
                        <Link to='/products'>Products</Link>
                        <Link to='/deals' className='text-amber-500 font-extrabold'>Deals</Link>
                    </div>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className='hidden sm:flex flex-1 max-w-sm text-md sm:text-sm'>
                        <div className='relative w-full'>
                            <SearchIcon className='absolute left-2.5 top-1/2 -translate-y-1/2 size-5 text-zinc-500 ' />
                            <input type='text'
                                placeholder='Explore Fresh Picks...'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className='w-full pl-8 p-2 bg-blue-50 rounded-full ring ring-app-orange/15 focus:ring-app-orange/30' />
                        </div>
                    </form>

                    {/* Right Actions */}
                    <div className='flex items-center gap-3'>

                        {/* Cart Icon */}
                        <button className='relative p-2 rounded-xl' onClick={() => setIsCartOpen(true)}>
                            <ShoppingCartIcon className='size-5 text-zinc-900' />
                            {cartCount > 0 && <span className='absolute -top-1 -right-1 size-4 bg-app-orange text-white text-[10px] rounded-full flex-center'>{cartCount}</span>}
                        </button>

                        {/* User */}
                        <div className='relative'>
                            {user ? (
                                <button onClick={() => setUserMenuOpen(!userMenuOpen)} className='flex items-center gap-2 p-2'>
                                    <div className='size-8 rounded-full bg-black text-white flex-center font-bold'>
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <ChevronDownIcon className='size-5 text-zinc-600' />
                                </button>
                            ) : (
                                <div className='flex-center gap-2'>

                                    <Link to='/login' className='hidden md:flex items-center gap-2 px-4 py-2 text-md font-semibold text-white bg-black rounded-full hover:bg-green-950-light transition-colors'>
                                        <UserIcon size={20} /> Sign In
                                    </Link>
                                    {userMenuOpen ? <XIcon className='relative' onClick={() => setUserMenuOpen(!userMenuOpen)} /> : <MenuIcon className='md:hidden' onClick={() => setUserMenuOpen(!userMenuOpen)} />}
                                </div>
                            )}

                            {userMenuOpen && (
                                <>
                                    <div className='fixed inset-0 z-40' onClick={() => setUserMenuOpen(false)} />
                                    <div className='absolute right-0 mt-2.5 w-56 bg-white rounded-xl shadow-lg border border-app-border z-50 py-2 animate-fade-in'>
                                        {user && (
                                            <div className='px-4 py-2 border-b border-app-border'>
                                                <p className='text-md font-semibold text-zinc-900'>{user.name}</p>
                                                <p className='text-md text-zinc-600'>{user.email}</p>
                                            </div>
                                        )}

                                        <div onClick={() => setUserMenuOpen(false)}>
                                            {!user && <Link to='/login' className='dropdown-link font-bold'><UserIcon size={18} />Sign In</Link>}

                                            {user && <Link to='/orders' className='dropdown-link font-bold'><PackageIcon size={18} />My Orders</Link>}

                                            {user && <Link to='/addresses' className='dropdown-link font-bold'><MapPinIcon size={18} /> Addresses</Link>}

                                            <Link to='/products' className='dropdown-link font-bold md:hidden'><ArrowUpRightIcon size={18} /> Products</Link>

                                            <Link to='/deals' className='dropdown-link font-bold md:hidden'><ArrowUpRightIcon size={18} /> Deals</Link>

                                            {user?.isAdmin && (
                                                <Link to='/admin/products' className='dropdown-link'><ShieldIcon className='text-app-orange-dark' size={18} /> <span className='text-app-orange-dark font-bold'>Admin Panel</span></Link>
                                            )}

                                            {user && (
                                                <div className='border-t border-app-border pt-1'>
                                                    <button onClick={handleLogout} className='flex items-center gap-3 px-4 py-2.5 text-md text-app-error hover:bg-red-50 w-full transition-colors'>
                                                        <LogOutIcon size={16} /> Log Out
                                                    </button>
                                                </div>
                                            )}

                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </nav>

    )
}

export default Navbar