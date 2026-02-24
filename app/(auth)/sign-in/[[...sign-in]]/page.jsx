import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className="relative h-screen w-full">
      {/* Background Image with Blur */}
      <img 
        src='/loginsignup.jpg' 
        alt='Login or Signup' 
        className="w-full h-full object-cover absolute top-0 left-0 z-0 opacity-70" 
      />
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-md z-10" />

      {/* Centered Login Form */}
      <div className="relative z-20 flex items-center justify-center h-full">
        <SignIn />
      </div>
    </div>
  )
}
