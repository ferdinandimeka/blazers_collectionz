import Link from 'next/link'
import { cn } from '@/lib/utils';
import React from 'react'

const Logo = ({ className, spanDesign }: { className?: string, spanDesign?: string }) => {
  return (
    <Link href="/">
      <h2 className={cn("text-xl text-shop-dark-green font-black tracking-wider uppercase hover:text-shop-light-green hoverEffect group font-sans", 
        className)}>
        Blazers 
        <span
          className={cn("text-shop-light-green group-hover:text-shop-dark-green hoverEffect", spanDesign)}
        >
          Collectionz
        </span>
      </h2>
    </Link>
  )
}

export default Logo