import PixelSnow from './components/PixelSnow'
import TextType from './components/TextType'
import ShinyText from './components/ShinyText'
import Avatar from './components/Avatar'
import SocialLinks from './components/SocialLinks'
import SkillsMarquee from './components/SkillsMarquee'
import { profile } from './data/profile'
import { socials } from './data/socials'
import { skills } from './data/skills'

export default function App() {
  return (
    <>
      <div className="fixed inset-0 -z-10" aria-hidden="true">
        <PixelSnow count={160} maxSize={2} />
      </div>
      <div
        className="pointer-events-none fixed inset-0 -z-[5]"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 50% 38%, rgba(139,92,246,0.10), transparent 75%)',
        }}
      />

      <div className="relative flex min-h-dvh flex-col">
        <main className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <div className="flex w-full max-w-xl flex-col items-center gap-6 px-6">
            <Avatar src={profile.photoSrc} alt={profile.photoAlt} size={160} />

            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              <span className="text-white/55">Hi, I&apos;m&nbsp;</span>
              <TextType
                text={profile.typedNames}
                className="text-white"
                cursorCharacter="▌"
              />
            </h1>

            <p className="max-w-md text-balance text-base text-white/80 sm:text-lg">
              <ShinyText text={profile.tagline} />
            </p>

            <SocialLinks items={socials} className="mt-2" />
          </div>

          <div className="mt-14 w-full">
            <SkillsMarquee items={skills} speed={45} />
          </div>
        </main>

        <footer className="pb-6 text-center text-xs text-white/35">
          © {new Date().getFullYear()} Winther · winther.cloud
        </footer>
      </div>
    </>
  )
}
