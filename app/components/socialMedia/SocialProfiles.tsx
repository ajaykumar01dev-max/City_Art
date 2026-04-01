import Image from "next/image";
import "../../styles/socialProfile.css";

import Instagram from "../../../public/socialMediaLogos/instagramLogo.jpg";
import Facebook from "../../../public/socialMediaLogos/facebookLogo.jpg";
import LinkedIn from "../../../public/socialMediaLogos/linkedInLogo.jpg";
import Twitter from "../../../public/socialMediaLogos/twitterLogo.jpg";
import Whatsapp from "../../../public/socialMediaLogos/whatsappLogo.jpg";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/yourprofile",
    icon: Instagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/yourprofile",
    icon: Facebook,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/yourprofile",
    icon: LinkedIn,
  },
  {
    name: "Twitter",
    href: "https://twitter.com/yourprofile",
    icon: Twitter,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/919999999999",
    icon: Whatsapp,
  },
];

export default function SocialProfiles() {
  return (
    <div className="screenView">
      <div className="socialMediaView">
        {socialLinks.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            className="socialIcon"
          >
            <Image
              src={item.icon}
              alt={item.name}
              width={28}
              height={28}
              priority={false}
            />
          </a>
        ))}
      </div>
    </div>
  );
}
