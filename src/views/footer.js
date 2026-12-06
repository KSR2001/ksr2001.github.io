import { githubBase, linkedInUrl } from '../data/portfolio.js';
import { sectionHref } from '../config/navigation';

export function renderFooter({ link, tx }) {
  return `<span>© ${new Date().getFullYear()} Kuldeep Singh · ${tx('Persönliches Forschungsportfolio','Personal research portfolio')}</span><span>${link(githubBase.replace(/\/$/,''),'GitHub')} · ${link(linkedInUrl,'LinkedIn')} · <button type="button" class="textbtn" data-video-privacy>${tx('Datenschutz bei Videos','Video privacy')}</button> · <a href="${sectionHref('home')}">${tx('Nach oben','Back to top')} ↑</a></span>`;
}
