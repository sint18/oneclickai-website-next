import Image from "next/image"
import Link from "next/link"

import { GaClickLink } from "@/components/marketing/ga-click-link"
import {
  ActionLink,
  SupportIcon,
  SupportLink,
} from "@/components/marketing/marketing-ui"
import {
  activeLicenseClosingCopy,
  getLicenseCtaHref,
  licenseCtaLabel,
  navigation,
  siteConfig,
} from "@/lib/site-content"

export function SiteFooter() {
  return (
    <footer className="site-footer" id="support">
      <div className="site-shell">
        <div className="site-footer__cta">
          <div>
            <h2>{activeLicenseClosingCopy.title}</h2>
            <p>{activeLicenseClosingCopy.description}</p>
          </div>
          <div className="site-footer__support-links">
            <ActionLink
              analyticsLocation="footer_license"
              className="site-footer__purchase"
              external
              href={getLicenseCtaHref()}
              variant="light"
            >
              {licenseCtaLabel}
            </ActionLink>
            <div className="site-footer__support-channels">
              <SupportLink channel="messenger">
                <SupportIcon channel="messenger" />
                Messenger Support
              </SupportLink>
              <SupportLink channel="telegram">
                <SupportIcon channel="telegram" />
                Telegram Support
              </SupportLink>
            </div>
          </div>
        </div>

        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link className="brand-lockup brand-lockup--footer" href="/">
              <Image
                alt=""
                className="brand-lockup__mark"
                height={44}
                src="/logo.svg"
                width={39}
              />
              <span className="brand-lockup__copy">
                <span className="brand-lockup__name">{siteConfig.name}</span>
                <span className="brand-lockup__company">
                  by {siteConfig.company}
                </span>
              </span>
            </Link>
            <p>{siteConfig.description}</p>
          </div>

          <div className="site-footer__links">
            <div>
              <p className="site-footer__label">Explore</p>
              {navigation.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div>
              <p className="site-footer__label">Policies</p>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
            </div>
            <div>
              <p className="site-footer__label">Follow AI Code Lab</p>
              {siteConfig.social.map((social) => (
                <GaClickLink
                  analyticsLocation="footer_social"
                  href={social.href}
                  key={social.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {social.label}
                </GaClickLink>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 {siteConfig.company}. All rights reserved.</span>
          <span>Burmese-first creator tool.</span>
        </div>
      </div>
    </footer>
  )
}
