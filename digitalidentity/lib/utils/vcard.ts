export function generateVCard() {
  const name = "Katasha Siuluta";
  const title = "Socialpreneur";
  const email = "katashahatz@gmail.com";
  const phone1 = "+260 975 799 832";
  const phone2 = "+260 766 372 472";
  const fb = "https://web.facebook.com/katasha.hatz/";
  const li = "https://www.linkedin.com/in/katasha-siuluta-80b06b277";

  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${name}`,
    `TITLE:${title}`,
    `EMAIL;type=INTERNET;type=WORK;type=pref:${email}`,
    `TEL;type=WORK;type=pref:${phone1}`,
    `TEL;type=WORK:${phone2}`,
    `URL;type=LinkedIn:${li}`,
    `URL;type=Facebook:${fb}`,
    "END:VCARD",
  ].join("\r\n");

  return vcard;
}