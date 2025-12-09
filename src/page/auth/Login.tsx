
 import React, { useState } from 'react';
 import { FaEye, FaEyeSlash } from "react-icons/fa";
 import { Link } from 'react-router-dom';

 export default function SignUp() {
   const [formData, setFormData] = useState({
     email: '',
     password: ''
   });
   const [showPassword, setShowPassword] = useState(false);
   const [isSubmitted, setIsSubmitted] = useState(false);

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     setFormData({
       ...formData,
       [e.target.id]: e.target.value
     });
   };

   const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
     e.preventDefault();
     console.log('Form submitted:', formData); 
     setIsSubmitted(true);
     alert('Redirection vers le tableau de bord...'); 
     window.location.href = "/dashbord";
     // Simuler une navigation 
     setTimeout(() => {
       setIsSubmitted(false);
       setFormData({email: '', password: '' });
     }, 3000);
   };

   if (isSubmitted) {
     return (
       <div className='p-3 max-w-lg mx-auto min-h-screen flex items-center justify-center'>
         <div className='text-center'>
           <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4'>
             <svg className='w-8 h-8 text-cyan-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
               <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
             </svg>
           </div>
           <h2 className='text-2xl font-bold text-cyan-600 mb-2'>Connexion Reussi!</h2>
           <p className='text-gray-600'>Redirecting to dashboard...</p>
         </div>
       </div>
     );
   }

   return (
     <div className='p-3 max-w-lg mx-auto min-h-screen flex items-center justify-center'>
       <div className='w-full'>
         <h1 className='text-3xl text-center font-semibold my-7'>Sign In</h1>

         <div className='flex flex-col gap-4'>
           <input 
             type="email" 
             placeholder='email' 
             className='border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400' 
             id='email'
             value={formData.email}
             onChange={handleChange} 
           />
          
           <div className='relative'>
             <input 
               type={showPassword ? "text" : "password"}
               placeholder='password' 
               className='border p-3 rounded-lg w-full pr-12 focus:outline-none focus:ring-2 focus:ring-cyan-400' 
               id='password'
               value={formData.password}
               onChange={handleChange} 
             />
             <button
               type="button"
               onClick={() => setShowPassword(!showPassword)}
               className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
             >
               {showPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
             </button>
           </div>

           <button 
             onClick={handleSubmit}
             className='bg-cyan-400 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed'
             disabled={!formData.email || !formData.password}
           >
             Sign Up
           </button>
         </div>

         <div className='flex gap-2 mt-5 justify-center'>
           <p>Vous n'avez pas de compte? </p>
           <Link to="/sign_up" className='text-cyan-400 hover:underline'>
             Se connecter
           </Link>
         </div>
       </div>
     </div>
   );
 }
