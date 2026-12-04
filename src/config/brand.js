// Central brand identity & business contact details for 4Ever Miles Tour and Travel
export const BRAND = {
  name: '4Ever Miles',
  fullName: '4Ever Miles Tour and Travel',
  tagline: 'Discover the Paradise on Earth.',
  location: 'Srinagar & Tangmarg, Jammu & Kashmir, India',
  address: 'Gulmarg Road, Chandiloora Tangmarg, Jammu & Kashmir, India',
  phoneDisplay: '+91 60055 96396',
  phoneHref: 'tel:+916005596396',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '916005596396',
  email: '4evermiles.travel@gmail.com',
  workingHours: 'Monday – Saturday: 9:00 AM – 7:30 PM IST (24×7 On-Tour Support)',
  social: {
    instagram: 'https://www.instagram.com/4evermiles.travel?hvrq=MTI3Zjd0ZXgyazJjcQ==',
    facebook: 'https://www.facebook.com/share/1Mv8Q6v9Lg/?mibextid=wwXIfr',
    youtube: 'https://youtube.com/@maliqumerr?si=govzJysIsXrvT22H',
  },
};

export const DEFAULT_OWNER_PASSCODE = '4evermiles@2026';

export function getOwnerPasscode() {
  try {
    return localStorage.getItem('4em_owner_passcode') || DEFAULT_OWNER_PASSCODE;
  } catch {
    return DEFAULT_OWNER_PASSCODE;
  }
}

export function setOwnerPasscode(newCode) {
  try {
    localStorage.setItem('4em_owner_passcode', newCode);
    return true;
  } catch {
    return false;
  }
}

export function buildWhatsAppUrl(message) {
  const num = String(BRAND.whatsappNumber).replace(/[^\d]/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function formatTariff(price, isSample = true) {
  if (price === null || price === undefined || price === '' || Number(price) <= 0) {
    return {
      main: 'Quote on Request',
      sub: 'Tailored to dates & hotel tier',
    };
  }
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(price));

  return {
    main: `${formatted} / person`,
    sub: isSample ? 'Editable sample tariff · subject to season' : 'Starting per person',
  };
}
