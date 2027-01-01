/* यहीं से कीमत, फोन नंबर और क्लाइंट के नाम बदलें। बाकी किसी फाइल को छूने की ज़रूरत नहीं।
   Edit prices, phone number and client names here. Nothing else needs to change. */
window.SITE = {
  phone: "6306667535",
  whatsapp: "916306667535",      // country code + number, no plus sign

  // Rupees. null shows "बात करके तय होगी".
  prices: { basic: 4999, standard: 9999, hospital: null },

  // Yearly maintenance from the second year. Hospital is shown as a starting price. null shows "काम शुरू होने से पहले लिखकर बताएँगे".
  renewal: { basic: 2499, standard: 6999, hospital: 11999 },

  // Past-employer projects shown in the founder section. Use [] to hide the names.
  clientNames: ["Air India", "IDFC FIRST Bank", "Merck", "Wockhardt", "Allscripts"]
};
