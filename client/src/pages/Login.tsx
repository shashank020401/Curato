import { useState } from "react";
import { assets, heroSectionData } from "../assets/assets";
import { Link } from "react-router-dom";
import { LockIcon, UserIcon, MailIcon, Loader2Icon } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";


const Login = () => {

    const [isLoginState, setIsLoginState] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const { login, register } = useAuth()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isLoginState) {
                await login(email, password)
            } else {
                await register(name, email, password)
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || error?.message)
        } finally {
            setLoading(false)
        }
    };

    return (

        <div className='min-h-screen flex'>

            {/* Left Side - Branding */}
            <div className='hidden lg:flex lg:w-1/2 bg-app-green relative items-center justify-center'>

                <img src={heroSectionData.hero_image} alt='Hero' className='absolute inset-0 object-cover h-full bg-center opacity-30' />
                <div className='relative text-center px-12'>
                    <h1 className='text-5xl font-semibold text-white mb-4'> What’s Going in Your Cart?</h1>
                    <p className='text-white/90 font-serif text-2xl max-w-sm mx-auto font-bold'><span className='text-[#f63513]'>Shop</span> Fresh. <span className='text-[#f63513]'>Shop</span> Fast. <span className='text-[#f63513]'>Get</span> It Delivered.</p>
                </div>

            </div>

            {/* Right Side - Login Form */}
            <div className='flex-1 flex-center px-4 py-12 bg-app-cream'>
                <div className='w-full max-w-md'>

                    {/* Form Header Message */}
                    <div className='text-center mb-8'>
                        <Link to='/' className='inline-flex items-center gap-1 mb-2'>
                            <img src={assets.logo} alt="Logo" className="w-50 h-50 object-contain" />
                        </Link>
                        <h1 className='text-3xl font-semibold text-app-green mb-2'>
                            {isLoginState ? "Sign In To Your Account" : "Sign Up For An Account"}
                        </h1>
                        <p className='text-sm text-app-text-light'>
                            {isLoginState ? "Don't Have An Account?" : "Already Have An Account?"}
                            <button onClick={() => setIsLoginState(!isLoginState)} className='text-blue-500 ml-1 font-bold hover:text-indigo-600 transition-colors'>
                                {isLoginState ? "Create Account" : "Sign In"}
                            </button>
                        </p>
                    </div>

                    {/* Login / Register Form */}
                    <form onSubmit={handleSubmit} className='space-y-5'>
                        {!isLoginState && (

                            <label className='text-md flex flex-col gap-1 font-bold'>
                                Name
                                <div className='relative'>
                                    <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-app-text-light" />
                                    <input type='text' value={name} onChange={(e) => setName(e.target.value)} required placeholder='Your Name'
                                        className="w-full pl-11 pr-4 py-3 text-sm bg-white rounded-xl border not-focus:border-app-border transition-all" />
                                </div>
                            </label>
                        )}

                        <label className='text-md flex flex-col gap-1 font-bold'>
                            Email Address
                            <div className='relative'>
                                <MailIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-app-text-light" />
                                <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} required placeholder='you@example.com'
                                    className="w-full pl-11 pr-4 py-3 text-sm bg-white rounded-xl border not-focus:border-app-border transition-all" />
                            </div>
                        </label>

                        <label className='text-md flex flex-col gap-1 font-bold'>
                            Password
                            <div className='relative'>
                                <LockIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-app-text-light" />
                                <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required placeholder='••••••••'
                                    className="w-full pl-11 pr-4 py-3 text-sm bg-white rounded-xl border not-focus:border-app-border transition-all" />
                            </div>
                        </label>

                        <button type="submit" disabled={loading} className='flex-center w-full py-3 bg-indigo-950 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50'>
                            {loading ? <Loader2Icon className='animate-spin' /> : isLoginState ? "Sign In" : "Sign Up"}
                        </button>

                    </form>

                </div>
            </div>

        </div>

    );
}

export default Login;