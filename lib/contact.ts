const phone = "918275799701";
const whatsappMessage =
  "Hi Aliya, I'd like to enquire about mehendi for my event.";

export const contact = {
  email: "tahirshaikh55578@gmail.com",
  emailHref: "mailto:tahirshaikh55578@gmail.com",
  phoneDisplay: "+91 82757 99701",
  phoneHref: `tel:+${phone}`,
  whatsappMessage,
  whatsappHref: `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`,
  address: "H. No. 586, Kalay, Sanguem, Goa, India",
};
