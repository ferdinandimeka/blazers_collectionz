import React from 'react'
import { Facebook } from 'lucide-react'

const SocialMedia = () => {
    const socialLink = [
        {
            title: "facebook",
            href: "https://www.facebook.com/ReactJSBD",
            icon: <Facebook className="w-5 h-5" />
        },
        {
            title: "youtube",
            href: "https://www.youtube.com/@reactjsBD",
            icon: <Youtube className="w-5 h-5" />
        }
    ]
  return (
    <div>SocialMedia</div>
  )
}

export default SocialMedia