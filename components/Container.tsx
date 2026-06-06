import { cn } from '@/lib/utils';
import React from 'react'

const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={cn("px-4 mx-auto max-w-screen-xl", className)}>
      {children}
    </div>
  )
}

export default Container