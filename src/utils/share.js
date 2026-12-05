import { invitation } from '../config/invitation.js';

export function getShareUrl() {
  if (typeof window === 'undefined') return '';
  return `${window.location.origin}${window.location.pathname}`;
}

/** The text people see when the invitation is shared. */
export function buildShareMessage(url, { includeUrl = true } = {}) {
  const { couple, event, venue } = invitation;
  const lines = [
    "\u{1F48D} You're Cordially Invited \u{1F48D}",
    '',
    'Together with their families, we joyfully invite you to celebrate the Engagement Ceremony of',
    '',
    `✨ ${couple.groom.name} & ${couple.bride.name} ✨`,
  ];

  if (event.date || event.time) {
    lines.push('', `\u{1F4C5} ${[event.date, event.time].filter(Boolean).join(' · ')}`);
  }
  lines.push('', `\u{1F4CD} ${venue.name}`, venue.address);
  if (includeUrl && url) {
    lines.push('', 'Open your invitation:', url);
  }
  return lines.join('\n');
}

export function whatsappShareLink(url) {
  return `https://wa.me/?text=${encodeURIComponent(buildShareMessage(url))}`;
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {
    /* fall through to legacy copy */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
}

/** Returns 'shared' | 'copied' | 'cancelled' | 'failed' */
export async function shareInvitation() {
  const url = getShareUrl();
  const payload = {
    title: invitation.share.title,
    text: buildShareMessage(url, { includeUrl: false }),
    url,
  };
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share(payload);
      return 'shared';
    } catch (e) {
      if (e && e.name === 'AbortError') return 'cancelled';
    }
  }
  return (await copyText(url)) ? 'copied' : 'failed';
}
