"use client"

import React from 'react'
import { headerData } from '@/constants/data'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const HeaderMenu = () => {
    const pathname = usePathname();

  return (
    <div className="hidden md:inline-flex w-1/3 space-x-8 items-center text-sm font-semibold text-lightColor capitalize">
        {/* <div className="flex items-center space-x-8"> */}
        {headerData.map((item) => (
            <Link key={item.href} 
                href={item.href} 
                className={`text-shop-dark-green hover:text-shop-light-green hoverEffect relative group ${pathname === item?.href && "text-shop-light-green"}`}
            >
                {item.title}
                <span
                    className={`absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-shop-light-green group-hover:w-1/2 hoverEffect group-hover:left-0 ${pathname === item.href && "w-1/2"}`}
                />
                <span
                    className={`absolute -bottom-0.5 right-1/2 w-0 h-0.5 bg-shop-light-green group-hover:w-1/2 hoverEffect group-hover:right-0 ${pathname === item.href && "w-1/2"}`}
                />
            </Link>
        ))}
        {/* </div> */}
    </div>
  )
}

export default HeaderMenu