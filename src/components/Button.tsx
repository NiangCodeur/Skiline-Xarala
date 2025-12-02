interface ButtonProps {
    text: string,
    className?: string 
}

export default function Button({text, className} : ButtonProps) {
  return (
    <button className={`bg-amber-700 px-4 py-2 rounded-full text-white ${className}`}>{text}</button>
  )
}
