import { socials } from "../assets/profile";

export default function SocialLinks({ items = socials }) {
  return items.map(({ name, icon: Icon, url }) => (
    <a key={name} href={url} target="_blank" rel="noreferrer" className="button icon-button" aria-label={name}>
      <Icon aria-hidden="true" />
    </a>
  ));
}
