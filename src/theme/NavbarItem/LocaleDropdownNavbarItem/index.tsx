import {LanguageSwitch} from '../../../components/SiteBrand';

export default function NavbarLanguages({mobile}: {mobile?: boolean}) {
  return mobile ? <li className="menu__list-item"><LanguageSwitch /></li> : <LanguageSwitch />;
}
