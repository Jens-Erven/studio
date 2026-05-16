import { Separator } from '@workspace/ui/components/separator'

import { SocialLinks, type SocialLink } from '../../../shared/social-links'

export type FooterProps = {
  socials: SocialLink[]
  companyName: string
  description: string
  pageLinks: {
    label: string
    url: string
  }[]
  logo: {
    src: string
    alt: string
  }
}

import { cn } from "@workspace/blocks/lib/utils"

const Logo = ({ logo, companyName, className }: { logo: { src: string, alt: string }, companyName?: string, className?: string }) => {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <img src={logo.src} alt={logo.alt} className='size-8.5' />
      { companyName && (
        <span className='text-xl font-semibold'>{companyName}</span>
      )}
    </div>
  )
}


export function Footer({ socials, companyName, description, pageLinks, logo }: FooterProps) {
  return (
    <footer>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 max-md:flex-col sm:px-6 sm:py-6 md:gap-6 md:py-8'>
        <a href='#'>
          <div className='flex items-center gap-3'>
            <Logo logo={logo} companyName={companyName} className='gap-3' />
          </div>
        </a>

        <div className='flex items-center gap-5 whitespace-nowrap'>
          {pageLinks.map((link) => (
            <a href={link.url} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>

        <SocialLinks socials={socials} className="gap-4" />
      </div>

      <Separator />

      <div className='mx-auto flex max-w-7xl justify-center px-4 py-8 sm:px-6'>
        <p className='text-center font-medium text-balance'>
          {`©${new Date().getFullYear()}`}{' '}
          <a href='#' className='hover:underline'>
            {companyName}
          </a>
          , {description}
        </p>
      </div>
    </footer>
  )
}

export default Footer
