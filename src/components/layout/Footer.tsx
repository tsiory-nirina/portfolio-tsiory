import { socials } from "@/data";
import { FOOTER_TAGLINE, SITE_NAME } from "@/lib";
import { SocialIcon } from "@/components/icons";
import { Container } from "@/components/ui";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <Container>
        <p className="text-sm italic text-text-secondary">
          &ldquo;{FOOTER_TAGLINE}&rdquo;
        </p>

        <div className="mt-6 flex justify-center gap-4">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.icon === "email" ? undefined : "_blank"}
              rel={social.icon === "email" ? undefined : "noopener noreferrer"}
              className="text-text-secondary transition-colors hover:text-accent"
              aria-label={social.name}
            >
              <SocialIcon name={social.icon} size={18} />
            </a>
          ))}
        </div>

        <p className="mt-6 text-xs text-text-secondary/70">
          © {year} {SITE_NAME}
        </p>
      </Container>
    </footer>
  );
}
