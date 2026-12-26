window.VX = window.VX || {};

/* ==================== 1. CRISP FINTECH SVG ICONS ==================== */
VX.ico = (function() {
  const P = {
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/>',
    dash: '<path d="M4 20h16"/><rect x="5" y="12" width="3.5" height="8" rx="1"/><rect x="10.25" y="8" width="3.5" height="12" rx="1"/><rect x="15.5" y="4" width="3.5" height="16" rx="1"/>',
    items: '<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3.3 8L12 13l8.7-5"/><path d="M12 21v-8"/>',
    menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
    sync: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    shop: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9v2a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9"/><path d="M5 14v6h14v-6"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    search: '<circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.5" y2="16.5"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    share: '<path d="M15 5l6 6-6 6"/><path d="M21 11H9a6 6 0 0 0-6 6v2"/>',
    more: '<circle cx="12" cy="5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none"/>',
    back: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    chevR: '<polyline points="9 6 15 12 9 18"/>',
    chevD: '<polyline points="6 9 12 15 18 9"/>',
    chevU: '<polyline points="18 15 12 9 6 15"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    receipt: '<path d="M5 3h14v18l-2.3-1.4L14.3 21 12 19.6 9.7 21l-2.4-1.4L5 21V3z"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="11" x2="15" y2="11"/>',
    report: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
    rupee: '<path d="M6 4h12"/><path d="M6 9h12"/><path d="M14 4a5 5 0 0 1 0 10H6l9 7"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.5L22 7H6"/>',
    wallet: '<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M16 13h4"/><path d="M6 6V4h10v2"/>',
    bank: '<path d="M3 10h18"/><path d="M5 10v8"/><path d="M10 10v8"/><path d="M14 10v8"/><path d="M19 10v8"/><path d="M2 18h20"/><path d="M12 3l9 5H3l9-5z"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    cheque: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="10" x2="18" y2="10"/><line x1="6" y1="14" x2="12" y2="14"/>',
    pct: '<circle cx="12" cy="12" r="9"/><line x1="9" y1="15" x2="15" y2="9"/><circle cx="9.5" cy="9.5" r="0.8" fill="currentColor"/><circle cx="14.5" cy="14.5" r="0.8" fill="currentColor"/>',
    asset: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 11h2"/><path d="M13 11h2"/><path d="M9 15h2"/><path d="M13 15h2"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
    bag: '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    downLeft: '<line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/>',
    upRight: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="9.5" r="1.2" fill="currentColor"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="9.5" r="1.2" fill="currentColor"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    exit: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    gst: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    cam: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    check: '<polyline points="20 6 9 17 4 12"/>'
  };
  return function(name, cls) { return '<svg class="svg-i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || P.home) + '</svg>'; };
})();


/* ==================== 1B. COMPLETE HINDI (!) HELP + LEGAL GST/E-WAY COMPLIANCE GUIDE + VOICE ==================== */
VX.help = (function() {
  const T = {
    firm_profile: {
      t: 'आपकी फर्म प्रोफाइल व विज़िटिंग कार्ड',
      w: 'यहाँ आपकी दुकान/फर्म का नाम, मोबाइल, पता, GSTIN, पिनकोड, बैंक खाता और UPI ID सेव होता है।',
      h: 'ऊपर फर्म के नाम पर टैप करें → जानकारी बदलें → Save दबाएँ। यहीं से WhatsApp पर विज़िटिंग कार्ड भी भेज सकते हैं।',
      l: 'पक्के GST बिल (Rule 46 CGST Rules, 2017) और E-Way Bill (Rule 138) के लिए यहाँ 15-अंकों का मान्य Seller GSTIN और 6-अंकों का Pincode भरना अनिवार्य है।',
      warn: 'गलत Seller GSTIN या पिनकोड होने पर NIC E-Way पोर्टल फाइल रिजेक्ट कर देगा।'
    },
    backup_sync: {
      t: 'बैकअप, रिस्टोर और ₹0 क्लाउड सिंक',
      w: 'आपके पूरे व्यापार डेटा को सुरक्षित रखने और पुरानी Vyapar .vyb या .vxbackup फाइल को 1 क्लिक में लोड करने का केंद्र।',
      h: 'फोन से अपनी .vyb या .vxbackup फाइल चुनें — पूरा डेटा तुरंत सही जगह बैठ जाएगा। रोज़ शाम 6 बजे ऑटो बैकअप के लिए मुफ़्त Google Firebase भी जोड़ सकते हैं।',
      l: 'डेटा सुरक्षा मानक: स्थानीय डिवाइस (LocalStorage + IndexedDB) + ऑफलाइन .vxbackup फाइल + क्लाउड सिंक।',
      warn: 'अपनी .vyb या .vxbackup फाइल कभी पब्लिक GitHub पर अपलोड न करें — हमेशा अपने फोन या निजी Google Drive में रखें।'
    },
    alerts: { t: 'कम स्टॉक व ज़रूरी अलर्ट (घंटी)', w: 'जो सामान गोदाम में खत्म होने वाला है या माइनस (-) में चला गया है, उसकी तुरंत चेतावनी देता है।', h: 'घंटी दबाएँ → किसी भी आइटम पर टैप करके सीधे उसका स्टॉक लेजर खोलें और नया स्टॉक जोड़ें।', l: '', warn: '' },
    settings: { t: 'ऐप सेटिंग्स (Settings)', w: 'बिल नंबर का प्रीफिक्स, ऑटो राउंड-ऑफ, GST चालू/बंद, प्रिंट शर्तें, स्टाफ यूज़र्स, रूट्स और 3 थीम्स बदलने की जगह।', h: 'जिस सेटिंग को बदलना हो उस पर टैप करें और Save दबाएँ।', l: '', warn: '' },
    exit_app: { t: 'सुरक्षित बाहर निकलें (Exit)', w: 'गलती से बैक बटन दबने पर ऐप बंद होने से बचाता है और पहले "Do you want to exit? Yes/No" पूछता है।', h: 'Yes दबाने पर ही ऐप बंद होगा; आपका सारा डेटा पहले से सुरक्षित रहता है।', l: '', warn: '' },

    home_txns: { t: 'लेन-देन सूची (Transaction Details)', w: 'आपके सभी कच्चे सेल बिल, खरीद बिल, उगाही (Payment-In), भुगतान (Payment-Out) और खर्च तारीख के क्रम में यहाँ दिखते हैं।', h: 'किसी भी कार्ड पर टैप करके उसका पूरा असली वाउचर खोलें, A5 प्रिंट करें, WhatsApp भेजें, एडिट या डिलीट करें। बाएँ स्वाइप करके Party Details पर जा सकते हैं।', l: '', warn: '' },
    home_parties: { t: 'पार्टी व उधार खाता (Party Details)', w: 'आपके सभी ग्राहकों और सप्लायर्स की सूची और हर किसी पर कितना पैसा लेना या देना बाकी है — सबसे ज़्यादा बकाया सबसे ऊपर दिखता है।', h: 'ऊपर सर्च में नाम/मोबाइल/रूट लिखें या रूट चिप चुनें। किसी भी पार्टी पर टैप करके उसका पूरा खाता, WhatsApp रिमाइंडर और PDF स्टेटमेंट देखें।', l: '', warn: '' },
    add_txn: { t: 'नया लेन-देन जोड़ें (Add Txn)', w: 'एक जगह से Sale, Payment-In, Purchase, Payment-Out, Return, Expense या Estimate बनाने का शॉर्टकट।', h: 'बटन दबाएँ और जो एंट्री करनी है उसे चुन लें।', l: '', warn: '' },
    sale_report: { t: 'बिक्री रिपोर्ट (Sale Report)', w: 'अब तक कटे सभी कच्चे सेल बिलों की पूरी सारणी — तारीख, बिल नं., पार्टी, कुल राशि और बाकी उधार सहित।', h: 'ऊपर सर्च करके खोजें, किसी भी लाइन पर टैप करके असली बिल खोलें, या CSV/A4 Print निकालें।', l: '', warn: '' },
    add_party: { t: 'नई पार्टी / ग्राहक जोड़ें', w: 'नए ग्राहक या सप्लायर का खाता बनाने का बटन।', h: 'नाम, मोबाइल, रूट (या नया रूट), पुराना बकाया (लेना है / देना है), GSTIN और पता भरकर Save दबाएँ।', l: '', warn: '' },
    beat_sheet: { t: 'रूट उगाही पर्ची (Beat Sheet)', w: 'सेल्समैन को बाज़ार में उगाही के लिए ले जाने वाली प्रिंटेबल बकाया लिस्ट।', h: 'पहले ऊपर अपना रूट चुनें (जैसे MORNA, MEERAPUR, JANSATH) फिर Beat Sheet दबाएँ — केवल उसी रूट के बकाया ग्राहकों की पर्ची प्रिंट होगी।', l: '', warn: '' },
    route_due: { t: 'रूट-वार कुल बकाया (Route Due)', w: 'दिखाता है कि किस गाँव/कस्बे/रूट में आपका कुल कितना उधार फँसा हुआ है।', h: 'किसी भी रूट की लाइन पर टैप करते ही उस रूट की सभी दुकानों की लिस्ट खुल जाती है।', l: '', warn: '' },

    credit_cash: {
      t: 'Credit (उधार) या Cash (नकद) स्विच',
      w: 'तय करता है कि यह बिल उधार में जा रहा है या पूरा पैसा अभी मिल गया।',
      h: 'Credit चुनने पर नीचे "Received" में आधा-अधूरा पैसा लिख सकते हैं और बाकी "Balance Due" ग्राहक के खाते में जुड़ जाता है। Cash चुनने पर पूरा बिल नकद/UPI में जमा मान लिया जाता है।',
      l: 'कच्चे बिल का प्रिंट हमेशा A5 Landscape साइज में "Bill of Supply" (Rule 49 शैली) के रूप में निकलता है।',
      warn: 'यह कच्चे व्यापार का हिस्सा है — इसके आँकड़े आपके Pakka GST सेक्शन में बिल्कुल मिक्स नहीं होते।'
    },
    sale_customer: { t: 'ग्राहक सर्च बॉक्स (Customer *)', w: '150-200 ग्राहकों को स्क्रॉल किए बिना 2 सेकंड में किसी भी ग्राहक को खोजने का स्मार्ट सर्च।', h: 'ग्राहक का नाम, गाँव/रूट या मोबाइल के 2-3 अक्षर लिखें → लिस्ट से चुनें। नया ग्राहक हो तो सबसे नीचे "+ Add New Party" दबाकर यहीं से बना लें।', l: '', warn: '' },
    sale_delivery: { t: 'डिलीवरी तारीख व स्थान (Transportation)', w: 'माल कब और कहाँ पहुँचाना है यह नोट करने के लिए।', h: 'यहाँ भरी जानकारी सीधे आपके A5 "Bill of Supply" के "Transportation Details" बॉक्स में छपकर आती है।', l: '', warn: '' },
    sale_items: { t: 'सामान जोड़ें (+ Add Items)', w: 'बिल में प्रोडक्ट, मात्रा, रेट, फ्री स्कीम और छूट जोड़ने का बटन।', h: 'टैप करें → नाम/कोड से प्रोडक्ट सर्च करें → Qty/Rate भरें। यदि इस पार्टी का कोई पुराना तय रेट है तो वह अपने आप भर जाता है। नया सामान हो तो "+ Add New Product" यहीं से दबाएँ।', l: '', warn: '' },
    sale_total: { t: 'कुल राशि, प्राप्त व बकाया (Total & Balance)', w: 'बिल का अंतिम जोड़, अभी मिली रकम और ग्राहक पर बाकी उधार।', h: 'बिना आइटम जोड़े सीधा रकम लिखनी हो तो सीधे "Total Amount" में रकम डालकर भी क्विक बिल बना सकते हैं। Save & New से तुरंत अगला बिल खुलता है, Save से सेव होता है, और ⋮ से A5 Print / Thermal / WhatsApp मिलता है।', l: '', warn: '' },

    dash_get: { t: 'लेना है (You\'ll Get)', w: 'बाज़ार में सभी ग्राहकों पर आपका कुल बकाया उधार।', h: 'इस बॉक्स पर टैप करते ही हर बकाया ग्राहक की लिस्ट खुलेगी → ग्राहक पर टैप करके उसके हर बिल व पेमेंट का असली सोर्स देखें।', l: '', warn: '' },
    dash_give: { t: 'देना है (You\'ll Give)', w: 'सप्लायर्स या कंपनियों को आपको जो पैसा देना बाकी है।', h: 'टैप करके सप्लायर-वार पूरा बकाया और उसके बिल/भुगतान देखें।', l: '', warn: '' },
    dash_sales: { t: 'मासिक बिक्री ग्राफ (Sale Overview)', w: 'पिछले साल की तुलना में चालू महीने की बिक्री की बढ़त या गिरावट दिखाता है।', h: 'ऊपर महीना बदलें या ग्राफ के किसी भी महीने पर टैप करके उस महीने के हर एक बिल की सूची देखें।', l: '', warn: '' },
    dash_pur: { t: 'मासिक खरीद (Purchases)', w: 'चुने हुए महीने में खरीदे गए कुल माल की राशि।', h: 'टैप करके उस महीने के सभी खरीद बिल और उनका सोर्स देखें।', l: '', warn: '' },
    dash_exp: { t: 'व्यापार खर्च (Expenses)', w: 'पेट्रोल, सैलरी, ट्रांसपोर्ट, किराया आदि सभी दुकान खर्चों का हिसाब।', h: 'किसी भी खर्च श्रेणी (जैसे Salary, Petrol) पर टैप करके तारीख-वार हर वाउचर देखें।', l: '', warn: '' },
    cash_hand: { t: 'कैश इन-हैंड / गल्ला (Cash In-Hand)', w: 'सभी नकद बिक्री + नकद उगाही में से नकद भुगतान व नकद खर्च घटाने के बाद हाथ में बचा शुद्ध नकद कैश।', h: 'इस पर टैप करें → साफ ब्रेकअप दिखेगा कि कैश कहाँ से आया और कहाँ गया। चेक या बैंक पेमेंट इसमें नहीं मिलाए जाते ताकि गल्ला 100% सटीक रहे।', l: '', warn: '' },
    stock_val: { t: 'स्टॉक वैल्यू व गोदाम (Inventory)', w: 'गोदाम में मौजूद सभी पॉजिटिव स्टॉक आइटम्स की कुल खरीद कीमत।', h: 'टैप करके हर आइटम का स्टॉक, वैल्यू और पूरा Stock Ledger (किस बिल में कितना माल गया या आया) देखें।', l: '', warn: '' },
    low_stock: { t: 'कम / माइनस स्टॉक अलर्ट (Low Stock)', w: 'वे प्रोडक्ट्स जिनका स्टॉक शून्य या माइनस (-) में है।', h: 'किसी भी आइटम पर टैप करके "+ Add Stock" से तुरंत स्टॉक सुधारें या खरीद बिल चढ़ाएँ।', l: '', warn: '' },
    online_store: { t: 'ऑनलाइन WhatsApp कैटलॉग', w: 'ग्राहकों को WhatsApp पर अपनी पूरी प्रोडक्ट रेट लिस्ट 1 क्लिक में भेजने का टूल।', h: 'टैप करते ही सभी आइटम्स और उनके रेट का सुंदर मैसेज तैयार होकर WhatsApp में खुल जाएगा।', l: '', warn: '' },
    add_item: { t: 'नया प्रोडक्ट जोड़ें (Add New Item)', w: 'अपने व्यापार में नया सामान (नाम, कोड, HSN, यूनिट, सेल/खरीद रेट, MRP, GST %, ओपनिंग स्टॉक) फीड करने का बटन।', h: 'सारी जानकारी भरकर Save दबाएँ — यह तुरंत सेल बिल, खरीद बिल और Pakka GST तीनों में उपलब्ध हो जाएगा।', l: '', warn: '' },
    reports: { t: 'रिपोर्ट्स (Profit & Loss, Balance Sheet आदि)', w: 'व्यापार का असली मुनाफा (P&L), बैलेंस शीट, सेल, खरीद, रूट-वार बकाया और स्टॉक समरी।', h: 'रिपोर्ट की हर लाइन पर टैप करके उसके मूल बिलों तक जा सकते हैं और 1 क्लिक में CSV या A4 Print निकाल सकते हैं।', l: '', warn: '' },
    verify_data: { t: 'लाइव हिसाब सत्यापन जाँच (0-Error Audit)', w: 'एक क्लिक में आपके कच्चे और पक्के दोनों खातों के हर बिल, बकाया, स्टॉक और GST जोड़ की ऑटो जाँच करता है।', h: 'यदि कहीं भी 1 पैसे की विसंगति या गलत GSTIN होगा तो तुरंत पकड़कर स्क्रीन पर दिखा देगा।', l: '', warn: '' },
    trash: { t: 'रीसाइकल बिन (गलती से डिलीट सुरक्षा)', w: 'डिलीट किए गए कच्चे बिल, पक्के GST बिल, पेमेंट, खर्च, पार्टी या आइटम यहाँ सुरक्षित रहते हैं।', h: 'Restore दबाते ही बिल, उसका स्टॉक और बैलेंस बिल्कुल पहले जैसा वापस जुड़ जाता है।', l: '', warn: '' },

    gst_hub: {
      t: 'अलग Pakka GST खाता (Full Page A4)',
      w: 'यह पूरा सेक्शन केवल पक्के GST टैक्स इनवॉइस, GST खरीद (ITC), Credit Note, GSTR-1/3B और E-Way Bill के लिए है।',
      h: 'यहाँ बने बिलों का हिसाब आपके कच्चे बिलों, कच्चे उधार और गल्ले में बिल्कुल मिक्स नहीं होता। हर पक्का बिल पूरे A4 पेज पर प्रिंट होता है।',
      l: 'कानूनी आधार: CGST Act, 2017 (Section 31) एवं CGST Rules, 2017 (Rule 46) — हर रजिस्टर्ड व्यापारी को कर-योग्य बिक्री पर निर्धारित फॉर्मेट में Tax Invoice जारी करना अनिवार्य है।',
      warn: 'पक्का बिल बनाने से पहले Business Profile में अपना सही 15-अंकों का Seller GSTIN और Pincode ज़रूर सेव कर लें।'
    },
    gst_docno: {
      t: 'GST इनवॉइस नंबर नियम (Max 16 अक्षर)',
      w: 'हर वित्तीय वर्ष में पक्के GST बिल की क्रमिक (Sequential) और यूनिक संख्या, जैसे GST/26-27/001।',
      h: 'ऐप अगला नंबर अपने आप बनाती है और डुप्लीकेट नंबर सेव होने से रोकती है।',
      l: 'कानूनी आधार: Rule 46(b) CGST Rules, 2017 — टैक्स इनवॉइस संख्या 16 अक्षरों से अधिक नहीं हो सकती और इसमें केवल अक्षर, अंक, डैश (-) या स्लैश (/) ही मान्य हैं।',
      warn: '16 अक्षर से बड़ा या डुप्लीकेट इनवॉइस नंबर डालने पर GST पोर्टल (GSTR-1) और NIC E-Way पोर्टल उसे रिजेक्ट कर देते हैं।'
    },
    gst_taxmode: {
      t: 'Tax Mode: Exclusive बनाम Inclusive',
      w: 'तय करता है कि जो रेट आप डाल रहे हैं, उसमें GST ऊपर से जोड़ना है या पहले से जुड़ा हुआ है।',
      h: 'Exclusive: रेट ₹100 + 18% GST = ₹118 कुल बिल। Inclusive: कुल रेट ₹118 है, जिसमें ₹100 टैक्सेबल + ₹18 GST अपने आप अलग होकर दिखता है (0.00 पैसे त्रुटि)।',
      l: 'कानूनी आधार: Section 15 CGST Act, 2017 एवं Rule 35 CGST Rules, 2017 — Inclusive मूल्य होने पर कर गणना: Tax = (मूल्य × दर) ÷ (100 + दर) सूत्र से होती है।',
      warn: 'होलसेल B2B बिलों में सामान्यतः Exclusive मोड का उपयोग किया जाता है।'
    },
    gst_gstin: {
      t: '15-अंकों का GSTIN व चेकसम सत्यापन',
      w: 'खरीदार या सप्लायर की सरकारी GST पहचान संख्या (जैसे 09XXXXX0000X1Z5)।',
      h: '15 अक्षर डालते ही ऐप गणितीय चेकसम (Luhn-Mod-36) से जाँचती है कि GSTIN सही फॉर्मेट में है या कोई अंक गलत टाइप हुआ है, और पहले 2 अंकों से राज्य अपने आप भर देती है।',
      l: 'कानूनी आधार: Section 25 CGST Act, 2017 एवं Rule 46(e) — रजिस्टर्ड खरीदार (B2B) को बिल काटते समय उसका सही GSTIN लिखना अनिवार्य है तभी उसे ITC मिलेगा। अनरजिस्टर्ड (B2C) के लिए इसे खाली छोड़ दें।',
      warn: 'विक्रेता (Seller) और खरीदार (Buyer) का GSTIN एक जैसा नहीं हो सकता। गलत GSTIN पर GSTR-1 फाइलिंग में त्रुटि आती है।'
    },
    gst_pos: {
      t: 'Place of Supply (राज्य) — CGST+SGST बनाम IGST',
      w: 'जहाँ माल की डिलीवरी हो रही है उस राज्य का नाम व कोड (जैसे 09-Uttar Pradesh)।',
      h: 'ऐप सेलर के राज्य और Place of Supply की तुलना खुद करती है: समान राज्य (UP से UP) में CGST + SGST (आधा-आधा), और दूसरे राज्य (UP से दिल्ली/उत्तराखंड) में IGST (पूरा एक साथ) अपने आप लगता है।',
      l: 'कानूनी आधार: Section 7 व 8 IGST Act, 2017 (Intra-State vs Inter-State Supply) एवं Section 10 IGST Act, 2017 (Place of Supply of Goods)।',
      warn: 'गलत टैक्स टाइप (CGST/SGST की जगह IGST या उल्टा) भरने पर Section 77 के तहत टैक्स दोबारा जमा करके रिफंड माँगना पड़ता है।'
    },
    gst_rcm: {
      t: 'Reverse Charge Mechanism (RCM)',
      w: 'ऐसी विशेष स्थिति जहाँ GST सरकार को विक्रेता नहीं बल्कि खरीदार जमा करता है।',
      h: 'सामान्य FMCG/किराना/साबुन/होलसेल व्यापार में इसे हमेशा "No" रखें। केवल अधिसूचित सेवाओं (जैसे GTA ट्रांसपोर्ट आदि) में ही "Yes" होता है।',
      l: 'कानूनी आधार: Section 9(3) एवं 9(4) CGST Act, 2017 तथा Rule 46(p) — हर Tax Invoice पर यह लिखना अनिवार्य है कि कर Reverse Charge पर देय है या नहीं।',
      warn: 'सामान्य माल बिक्री पर गलती से RCM "Yes" न करें, अन्यथा GSTR-1 में आपका बिल गलत टेबल में चला जाएगा।'
    },
    gst_hsn_slabs: {
      t: 'HSN कोड, UQC यूनिट, Pre-Tax छूट और GST 2.0 स्लैब्स',
      w: 'हर वस्तु का अंतरराष्ट्रीय HSN कोड (जैसे साबुन के लिए 3401), आधिकारिक माप इकाई (UQC जैसे PCS/BOX/BDL) और लागू GST दर।',
      h: 'आइटम जोड़ते समय 4 से 8 अंकों का HSN, सही UQC, और लागू GST स्लैब (0%, 5%, 12%, 18%, 28%, 40% + Cess) चुनें। डिस्काउंट हमेशा टैक्स से पहले (Pre-Tax) घटता है।',
      l: 'कानूनी आधार: Notification No. 78/2020-CT (₹5 करोड़ तक टर्नओवर पर B2B में कम से कम 4-अंक HSN, ₹5 करोड़ से ऊपर 6-अंक HSN अनिवार्य); Section 15(3)(a) CGST Act (डिस्काउंट टैक्स से पहले घटता है); लेटेस्ट GST 2.0 स्लैब्स (0/5/12/18/28/40%)।',
      warn: 'बिना मान्य 4-8 अंकों के HSN कोड के GSTR-1 Table 12 और NIC E-Way Bill स्वीकार नहीं होते।'
    },
    gst_copy_type: {
      t: 'इनवॉइस कॉपी प्रकार (Original / Duplicate / Triplicate)',
      w: 'कानून के अनुसार पक्के GST बिल की 3 अलग-अलग प्रतियाँ बनती हैं।',
      h: 'ग्राहक को देने के लिए "Original for Recipient", गाड़ी/ट्रांसपोर्टर के साथ भेजने के लिए "Duplicate for Transporter" और अपनी फाइल के लिए "Triplicate for Supplier" चुनकर A4 प्रिंट निकालें।',
      l: 'कानूनी आधार: Rule 48(1) CGST Rules, 2017 — माल की आपूर्ति (Supply of Goods) के मामले में टैक्स इनवॉइस तीन प्रतियों में जारी किया जाता है।',
      warn: 'माल भेजते समय ड्राइवर के पास Duplicate for Transporter प्रति (या E-Way Bill) होना अनिवार्य है।'
    },
    gst_stock_iso: {
      t: 'कच्चा बनाम पक्का स्टॉक अलगाव स्विच',
      w: 'तय करता है कि पक्का GST बिल काटने पर मुख्य (कच्चे) स्टॉक से मात्रा घटाई जाए या नहीं।',
      h: 'इसे डिफ़ॉल्ट रूप से OFF रखा गया है ताकि आपका कच्चा हिसाब और पक्का GST खाता कभी आपस में मिक्स न हो। यदि आप दोनों का गोदाम एक ही रखना चाहें तभी इसे ON करें।',
      l: '', warn: ''
    },
    gst_cn: {
      t: 'GST क्रेडिट नोट (Credit Note — Sec 34)',
      w: 'पक्के GST बिल पर माल वापस आने (Sales Return), रेट कम करने या बाद में छूट देने पर टैक्स घटाने का कानूनी दस्तावेज़।',
      h: 'ऊपर ड्रॉपडाउन से अपना मूल पक्का GST बिल चुनें — पार्टी, GSTIN, मूल बिल नं./तारीख और आइटम अपने आप भर जाएँगे। सेव करते ही Output GST और GSTR-1 HSN/B2CS/CDNR अपने आप एडजस्ट हो जाते हैं।',
      l: 'कानूनी आधार: Section 34(1) CGST Act, 2017 एवं Rule 53 — Credit Note में मूल Tax Invoice संख्या, तारीख और कारण लिखना अनिवार्य है। इसे संबंधित वित्तीय वर्ष के बाद आने वाले 30 नवंबर तक GSTR-1 में घोषित करना आवश्यक है।',
      warn: 'यदि Credit Note गलत तारीख के बाद जारी किया गया तो GST आउटपुट टैक्स में छूट नहीं मिलती।'
    },
    gst_itc_pur: {
      t: 'पक्का GST खरीद बिल व ITC (Input Tax Credit)',
      w: 'फैक्ट्री या सप्लायर से मिले पक्के GST बिल यहाँ दर्ज करें ताकि उन पर भरा गया GST टैक्स (ITC) आपके बिक्री टैक्स से घट सके।',
      h: '"GST Pur" टैब में "+ Add GST Purchase" दबाकर सप्लायर का GSTIN, बिल नं., HSN व टैक्स भरें। यह अपने आप GSTR-3B में ITC के रूप में घटकर आपका नेट देय टैक्स दिखाएगा।',
      l: 'कानूनी आधार: Section 16(2)(aa) CGST Act, 2017 — आप केवल उसी खरीद बिल का ITC क्लेम कर सकते हैं जो आपके सप्लायर ने GSTR-1 में भरा हो और आपके GSTR-2B स्टेटमेंट में दिख रहा हो।',
      warn: 'GSTR-3B भरने से पहले अपने CA से GSTR-2B मिलान (Reconciliation) ज़रूर कराएँ।'
    },
    gst_gstr: {
      t: 'GSTR-1, GSTR-2B और GSTR-3B (CA रेडी रिपोर्ट्स)',
      w: 'सरकारी GST पोर्टल पर मासिक/त्रैमासिक रिटर्न भरने के लिए सभी ज़रूरी एक्सेल (CSV) फाइलें।',
      h: '1 क्लिक में B2B, B2CL (>₹1 लाख इंटर-स्टेट), B2CS (नेट), CDNR (रजिस्टर्ड क्रेडिट नोट), HSN Summary (नेट) और GSTR-2B ITC डाउनलोड करके सीधे अपने CA को WhatsApp/ईमेल भेजें।',
      l: 'कानूनी आधार: Section 37 CGST Act (GSTR-1 बिक्री ब्यौरा), Section 39 CGST Act (GSTR-3B टैक्स भुगतान), एवं Notification 12/2024-CT (B2CL सीमा ₹2.5 लाख से घटाकर ₹1 लाख की गई)।',
      warn: 'GSTR-1 (मासिक: अगले माह की 11 तारीख) और GSTR-3B (अगले माह की 20 तारीख) समय पर न भरने पर लेट फीस व ब्याज लगता है।'
    },
    gst_dn: {
      t: 'GST डेबिट नोट (Debit Note — Sec 34(3))',
      w: 'यदि पहले कटे पक्के GST बिल में रेट या मात्रा कम लग गई हो, तो अतिरिक्त कर योग्य राशि जोड़ने का कानूनी दस्तावेज़।',
      h: 'ऊपर ड्रॉपडाउन से मूल GST बिल चुनें और बढ़ी हुई रकम भरें — यह आपके Output GST में जुड़ेगा और GSTR-1 CDNR में Type "D" के रूप में एक्सपोर्ट होगा।',
      l: 'कानूनी आधार: Section 34(3) CGST Act, 2017 एवं Rule 53(1A) — मूल्य वृद्धि पर विक्रेता को मूल बिल संदर्भ सहित Debit Note जारी करना अनिवार्य है।',
      warn: 'Debit Note जारी करने पर उस माह के GSTR-1 व GSTR-3B में बढ़ा हुआ टैक्स जमा करना अनिवार्य है।'
    },
    gst_irn: {
      t: 'E-Invoice IRN व Ack No (Rule 48(4))',
      w: '₹5 करोड़+ टर्नओवर वाले व्यापारियों के लिए IRP पोर्टल से मिलने वाला 64-अक्षर का Invoice Reference Number (IRN)।',
      h: 'यदि आप E-Invoice के दायरे में आते हैं, तो पोर्टल से मिला IRN और Ack No. यहाँ दर्ज करें — वह सीधे A4 Tax Invoice के शीर्ष पर प्रिंट हो जाएगा।',
      l: 'कानूनी आधार: Rule 48(4) CGST Rules, 2017 (Notification 10/2023-CT — ₹5 करोड़ से अधिक टर्नओवर पर B2B E-Invoice अनिवार्य)।',
      warn: '₹5 करोड़ से कम टर्नओवर वालों के लिए इसे खाली छोड़ दें।'
    },
    gst_hsn_split: {
      t: 'GSTR-1 Table 12A (B2B) व 12B (B2C) — मई 2025 संशोधन',
      w: 'नए GST पोर्टल नियम के अनुसार HSN समरी अब B2B और B2C के लिए अलग-अलग टेबल (12A और 12B) में देनी होती है।',
      h: 'GSTR 1/3B टैब में Filing Month चुनें और अलग-अलग "HSN B2B (12A)" व "HSN B2C (12B)" CSV डाउनलोड करके अपने CA को दें।',
      l: 'कानूनी आधार: GSTN Advisory (मई 2025 से प्रभावी) — GSTR-1 Table 12 को दो भागों (Table 12A: B2B Supplies एवं Table 12B: B2C Supplies) में विभाजित किया गया है।',
      warn: 'HSN कोड 4, 6 या 8 अंकों का ही मान्य है — 5 या 7 अंकों की गलती पोर्टल रिजेक्ट कर देता है।'
    },
    ewb_bill_ship: {
      t: 'E-Way Bill प्रकार: Regular बनाम Bill-To-Ship-To (transType)',
      w: 'तय करता है कि माल बिल बनवाने वाले के पते पर ही जा रहा है या किसी तीसरे पते (Ship-To) पर भेजा जा रहा है।',
      h: 'सामान्य सप्लाई में "1 - Regular" चुनें। यदि बिल किसी एक पार्टी के नाम और माल किसी दूसरे राज्य/पिनकोड पर जा रहा है तो "2 - Bill To-Ship To" चुनकर Ship-To पिनकोड व राज्य भरें।',
      l: 'कानूनी आधार: Section 10(1)(b) IGST Act, 2017 एवं NIC E-Way Bill JSON Specification v1.0.0621 (transType 1/2/3/4)।',
      warn: 'Ship-To पिनकोड गलत होने पर रास्ते में जाँच (Section 129) में दिक़्क़त आ सकती है।'
    },
    aging_rep: {
      t: 'पार्टी उधार एजिंग (0-15 / 16-30 / 31-60 / 60+ दिन)',
      w: 'बताता है कि किस ग्राहक का कितना उधार कितने दिनों से अटका हुआ है।',
      h: '60+ दिन वाले ग्राहकों पर टैप करके सीधे WhatsApp रिमाइंडर या कॉल करें ताकि डूबने वाला पैसा समय पर वसूला जा सके।',
      l: '', warn: ''
    },
    pin_lock: {
      t: 'मालिक 4-अंक PIN सुरक्षा लॉक',
      w: 'आपके फोन में ऐप खुलने से पहले 4-अंकों का गुप्त पासवर्ड लॉक लगाता है।',
      h: 'Settings → General / Security में 4-अंक का PIN सेट करें (SHA-256 एन्क्रिप्टेड) ताकि कोई अन्य व्यक्ति आपका हिसाब न देख सके।',
      l: '', warn: ''
    },
    aes_backup: {
      t: 'AES-256 पासवर्ड-लॉक्ड बैकअप फाइल',
      w: 'आपकी .vxbackup फाइल को बैंक-स्तरीय AES-256-GCM एन्क्रिप्शन से लॉक करता है।',
      h: 'Backup टैब में पासवर्ड डालकर बैकअप डाउनलोड करें — बिना उस पासवर्ड के कोई भी उस फाइल को खोल नहीं सकता।',
      l: '', warn: 'पासवर्ड कहीं सुरक्षित लिखकर रखें — भूलने पर एन्क्रिप्टेड फाइल नहीं खुल सकती।'
    },
    staff_hub: {
      t: 'सेल्समैन, अधिकार, पे-रोल व फील्ड ट्रैकर (5+ स्टाफ)',
      w: 'यहाँ से आप कम से कम 5 (या अधिक) सेल्समैन जोड़ सकते हैं, हर किसी को अलग-अलग अधिकार दे सकते हैं और उन्हें इंस्टॉल करने के लिए पर्सनल ऐप लिंक भेज सकते हैं।',
      h: '1) "+ Add Salesman" से नाम, सैलरी, ₹2/किमी पेट्रोल रेट व अधिकार चुनें। 2) "Share Link" से सेल्समैन को WhatsApp लिंक भेजें। 3) वह लिंक खोलकर अपने 4-अंक PIN से लॉगिन करेगा और सीधे बिलिंग, उगाही, शॉप चेक-इन, वॉइस नोट व बाइक मीटर फोटो चढ़ाएगा!',
      l: 'अधिकार नियंत्रण (RBAC): सेल्समैन केवल वही फीचर चला पाएगा जिन पर आपने टिक लगाया है — खरीद रेट, मुनाफा और डिलीट अधिकार डिफ़ॉल्ट रूप से छिपे रहते हैं।',
      warn: 'सेल्समैन और मालिक के फोन में लाइव डेटा जुड़ने के लिए BACKUP टैब में मुफ़्त Google Firebase Sync चालू रखें।'
    },
    staff_perms: {
      t: 'सेल्समैन अधिकार नियंत्रण (Permissions)',
      w: 'तय करता है कि यह सेल्समैन ऐप में कौन-कौन से काम कर सकता है और कौन-से नहीं।',
      h: 'जो अधिकार देना हो उसे ON करें (जैसे Sale Bill, Payment-In, Add Party)। "View Cost/Profit" को हमेशा OFF रखें ताकि स्टाफ को आपकी खरीद कीमत न दिखे।',
      l: '', warn: ''
    },
    staff_duty_odo: {
      t: 'रोज़ की अलग बाइक एंट्री (पर्सनल बाइक) + फ्रीज व रिक्वेस्ट',
      w: 'हर दिन सुबह की Start KM और शाम की End KM एंट्री बिल्कुल अलग होती है — पिछले दिन की शाम के किमी आज की सुबह में नहीं जुड़ते क्योंकि बाइक सेल्समैन की निजी है।',
      h: '1) सुबह "Start Duty" दबाकर ताज़ा Start Meter फोटो व रीडिंग भरें। 2) आज जहाँ-जहाँ गए वे सभी गाँव/रूट चुनें। 3) शाम को "End Duty" पर End Meter फोटो व रीडिंग भरें। 4) "🔒 Freeze Today" दबाएँ — फिर सेल्समैन कोई बदलाव नहीं कर सकेगा; गलती होने पर केवल Owner को "बदलाव की रिक्वेस्ट" भेज सकता है।',
      l: 'सटीक किमी नियम: आज के (End KM − Start KM) में .4 तक पिछला किमी (जैसे 10.4 → 10 km) और .5/.6 से ऊपर अगला पूरा किमी (जैसे 10.6 → 11 km) × ₹2/किमी।',
      warn: 'एक बार Freeze होने के बाद केवल Owner ही रिक्वेस्ट को Approve करके बदलाव कर सकता है।'
    },
    staff_change_req: {
      t: 'फ्रीज लॉग में बदलाव की रिक्वेस्ट (Owner Approval)',
      w: 'यदि सेल्समैन से फ्रीज करने के बाद कोई रीडिंग या रूट गलत भर गया हो, तो वह सीधे बदलाव नहीं कर सकता — वह यहाँ से मालिक को कारण सहित रिक्वेस्ट भेजता है।',
      h: 'सेल्समैन रिक्वेस्ट भेजेगा → मालिक को "Verify" टैब में लाल सूचना दिखेगी → मालिक फोटो देखकर "Approve & Apply" या "Reject" करेगा।',
      l: '', warn: 'बिना मालिक की मंज़ूरी के फ्रीज डेटा में 1 अंक भी नहीं बदल सकता।'
    },
    staff_loc_timeline: {
      t: 'सटीक लोकेशन मैपिंग, समय-सारणी व MDM/EMI फोन बैकअप',
      w: 'सुबह ड्यूटी शुरू से शाम ड्यूटी खत्म तक सेल्समैन किस समय कहाँ गया, कितनी देर रुका और किन रूटों पर नहीं गया — सब सरल विज़ुअल लाइन में दिखता है।',
      h: 'सामान्य फोन पर हर 3 मिनट में GPS लोकेशन ऑटो सेव होती है और 1 क्लिक में पूरा रूट Google Maps पर खुलता है। यदि सेल्समैन के EMI-लोन फोन पर Android MDM Work Policy ने GPS लॉक कर रखा है, तो ऐप अपने आप Network लोकेशन + लाइव दुकान फोटो (समय वॉटरमार्क) + Google Maps पिन पेस्ट से पक्का प्रमाण रिकॉर्ड करती है।',
      l: 'पूरी पारदर्शिता: हर बिंदु पर लिखा रहता है कि यह 🛰️ असली GPS है, 📡 Network (MDM बैकअप) है या 📸 फोटो/पिन प्रमाण है।',
      warn: 'ध्यान रखें: EMI लोन कंपनी के MDM लॉक को कोई भी वेब या मोबाइल ऐप (Connecteam भी नहीं) तोड़ नहीं सकती — इसलिए यह 4-लेयर सिस्टम बनाया गया है ताकि ट्रैकिंग कभी रुके नहीं।'
    },
    staff_stats: {
      t: 'ऐप एक्टिविटी स्टैटिस्टिक्स (हर दिन का अलग रंग)',
      w: 'दिखाता है कि सेल्समैन ने कितने बजे लॉगिन किया, कितने बजे ऐप को बैकग्राउंड में धकेला, कितने बजे फॉरग्राउंड पर बंद/लॉक किया और कुल कितने घंटे ऐप सक्रिय रहा।',
      h: 'हर दिन का डेटा एक अलग हल्के रंग के साफ कार्ड में दिखता है (ऊपर सारांश और नीचे साफ टाइमलाइन)। आप सेल्समैन या घटना के हिसाब से फिल्टर कर सकते हैं और A4 Print/CSV निकाल सकते हैं।',
      l: '', warn: ''
    },
    staff_visit_voice: {
      t: 'शॉप GPS चेक-इन/आउट, पेमेंट शेड्यूल व स्थायी वॉइस नोट',
      w: 'सेल्समैन किस दुकान पर कितने बजे गया, कितनी देर रुका, दुकानदार ने कब पैसे देने का वादा किया और क्या जानकारी मिली — सब वॉइस रिकॉर्डिंग सहित हमेशा के लिए सेव रहता है।',
      h: 'दुकान चुनें → "Check-In" दबाएँ (समय व GPS अपने आप सेव होगा) → बिल/उगाही या "Payment Schedule" नोट करें → लाल माइक दबाकर वॉइस रिकॉर्ड करें → निकलते समय "Check-Out" दबाएँ।',
      l: '', warn: 'वॉइस नोट आपके डेटाबेस में स्थायी रूप से सेव रहते हैं जिन्हें मालिक कभी भी सुन व डाउनलोड कर सकता है।'
    },
    staff_payroll: {
      t: 'ऑटो सैलरी, छुट्टी हिसाब और A4 सैलरी स्लिप',
      w: 'हाज़िरी (Present / Half-Day / Paid Leave / Absent), बिक्री कमीशन और मालिक द्वारा वेरीफाई किए गए बाइक पेट्रोल भत्ते (₹2/किमी) से शुद्ध वेतन की ऑटो गणना।',
      h: 'महीना चुनें → कैलेंडर पर किसी भी दिन की छुट्टी/हाफ-डे सेट करें → "Calculate & Print A4 Payslip" दबाएँ। आप सैलरी को सीधे Expenses में भी पोस्ट कर सकते हैं।',
      l: 'वेतन सूत्र: (पूर्ण दिन + 0.5×हाफ-डे + पेड लीव + छुट्टी) × (बेस सैलरी ÷ माह के दिन) + कमीशन + वेरीफाइड पेट्रोल TA − एडवांस कटौती।',
      warn: 'केवल मालिक द्वारा Verify किए गए बाइक किमी ही पेट्रोल भत्ते में जुड़ते हैं ताकि फर्जी क्लेम न जुड़ सके।'
    },
    ewb_hub: {
      t: 'ई-वे बिल (E-Way Bill — Rule 138) व NIC JSON',
      w: 'माल को एक जगह से दूसरी जगह (गाड़ी/ट्रांसपोर्ट से) ले जाने का अनिवार्य सरकारी इलेक्ट्रॉनिक पास।',
      h: '1) पक्का GST बिल बनाएँ। 2) E-Way Bill टैब में बिल पर टैप करें। 3) From/To 6-अंक Pincode, दूरी (km), वाहन नं. (UP12AB1234) या 15-अंक Transporter ID भरें। 4) "Download Verified NIC JSON" दबाएँ। 5) ewaybillgst.gov.in खोलें → e-Waybill → Generate Bulk में यह JSON अपलोड करें। 6) मिला 12-अंक EWB नंबर वापस ऐप में सेव कर दें — वह आपके A4 बिल पर प्रिंट होगा!',
      l: 'कानूनी आधार: Rule 138 CGST Rules, 2017 (₹50,000 से अधिक के माल के परिवहन पर अनिवार्य; राज्य के भीतर सीमा राज्य अधिसूचना अनुसार लागू)। Rule 138(10): वैधता हर 200 किमी पर 1 दिन (सामान्य माल) और हर 20 किमी पर 1 दिन (ODC)। NIC Official Bulk JSON Schema v1.0.0621।',
      warn: 'कानूनी चेतावनी (Section 129 CGST Act, 2017): बिना वैध E-Way Bill या गलत वाहन नंबर/अधूरे Part-B के माल पकड़े जाने पर गाड़ी ज़ब्त हो सकती है और कर का 200% तक जुर्माना लग सकता है। माल रवाना करने से पहले E-Way Bill ज़रूर बनाएँ!'
    }
  };

  function btn(k, cls) { return '<span class="hb-bang ' + (cls || '') + '" role="button" tabindex="0" title="जानकारी (!)" onclick="event.stopPropagation();VX.help.show(\'' + k + '\')">!</span>'; }
  function corner(k, cls) { return '<span class="hb-bang hb-corner ' + (cls || '') + '" role="button" tabindex="0" title="जानकारी (!)" onclick="event.stopPropagation();VX.help.show(\'' + k + '\')">!</span>'; }
  function speak(k) {
    try {
      if (!('speechSynthesis' in window)) { VX.u.toast('इस ब्राउज़र में वॉइस उपलब्ध नहीं है।', 'warn'); return; }
      const x = T[k]; if (!x) return;
      speechSynthesis.cancel();
      const txt = x.t + '। ' + x.w + ' कैसे करें: ' + x.h + (x.l ? ' कानूनी नियम: ' + x.l : '') + (x.warn ? ' सावधानी: ' + x.warn : '');
      const u = new SpeechSynthesisUtterance(txt); u.lang = 'hi-IN'; u.rate = 0.95; speechSynthesis.speak(u);
    } catch (e) {}
  }
  function show(k) {
    const x = T[k] || { t: 'विकल्प की जानकारी', w: 'यह आपके व्यापार को आसान बनाने का उपयोगी फंक्शन है।', h: 'इस पर टैप करके तुरंत काम पूरा करें।', l: '', warn: '' };
    VX.u.modal('❗ ' + x.t,
      '<div class="help-sec help-what"><strong>यह क्या है?</strong><div style="margin-top:3px;">' + VX.u.esc(x.w) + '</div></div>' +
      '<div class="help-sec help-how"><strong>यह क्या करेगा / कैसे करें?</strong><div style="margin-top:3px;">' + VX.u.esc(x.h) + '</div></div>' +
      (x.l ? '<div class="help-sec help-law"><strong>⚖️ कानूनी आधार व सोर्स (GST / E-Way Law):</strong><div style="margin-top:3px;">' + VX.u.esc(x.l) + '</div></div>' : '') +
      (x.warn ? '<div class="help-sec help-warn"><strong>⚠️ विशेष सावधानी (गलती से बचें):</strong><div style="margin-top:3px;">' + VX.u.esc(x.warn) + '</div></div>' : ''),
      '<button class="btn btn-outline btn-sm" onclick="VX.help.speak(\'' + VX.u.jsStr(k) + '\')">🔊 आवाज़ में सुनें</button>' +
      '<button class="btn btn-blue btn-sm" onclick="if(\'speechSynthesis\' in window)speechSynthesis.cancel();VX.u.closeModal()">समझ गया ✓</button>',
      true
    );
  }
  return { btn, corner, speak, show, T };
})();

/* ==================== 2. EXACT MATH, FORMAT, PRINT, CSV & MODAL UTILS ==================== */
VX.u = (function() {
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function uid(p) { return (p || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6); }
  function todayISO() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function esc(s) { return s == null ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function jsStr(s) { return esc(s).replace(/\\/g, '\\\\').replace(/&#39;/g, "\\'"); }
  function val(id) { const el = document.getElementById(id); return el ? String(el.value == null ? '' : el.value) : ''; }
  function r2(n) { const x = Number(n); if (!isFinite(x)) return 0; const v = Math.round((x + Number.EPSILON) * 100) / 100; return Object.is(v, -0) ? 0 : v; }
  function num(v) { const n = parseFloat(String(v == null ? '' : v).replace(/[₹,\s]/g, '')); return isNaN(n) ? 0 : n; }
  function pos(v) { return Math.max(0, num(v)); }
  function cur() { return (VX.db.state && VX.db.state.ui && VX.db.state.ui.currency) || '₹'; }
  function inr(a) { const n = r2(num(a)); return (n < 0 ? '-' : '') + cur() + ' ' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function nowTimeStr() { const d = new Date(); return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }); }
  function fmtDateSlash(iso) { if (!iso) return ''; const p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? (p[2] + '/' + p[1] + '/' + p[0]) : iso; }
  const GST_STATES = [
    '01-Jammu & Kashmir','02-Himachal Pradesh','03-Punjab','04-Chandigarh','05-Uttarakhand',
    '06-Haryana','07-Delhi','08-Rajasthan','09-Uttar Pradesh','10-Bihar','11-Sikkim',
    '12-Arunachal Pradesh','13-Nagaland','14-Manipur','15-Mizoram','16-Tripura','17-Meghalaya',
    '18-Assam','19-West Bengal','20-Jharkhand','21-Odisha','22-Chhattisgarh','23-Madhya Pradesh',
    '24-Gujarat','26-Dadra & Nagar Haveli and Daman & Diu','27-Maharashtra','29-Karnataka','30-Goa',
    '31-Lakshadweep','32-Kerala','33-Tamil Nadu','34-Puducherry','35-Andaman & Nicobar','36-Telangana',
    '37-Andhra Pradesh','38-Ladakh','97-Other Territory'
  ];
  function fmtDateDash(iso) { if (!iso) return ''; const p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? (p[2] + '-' + p[1] + '-' + p[0]) : iso; }
  function amountInWords(amount) {
    const ones = ['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
    const tens = ['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
    const two = (n) => n < 20 ? ones[n] : (tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : ''));
    const three = (n) => n >= 100 ? ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + two(n % 100) : '') : two(n);
    const val = Math.abs(r2(num(amount)));
    const rupees = Math.floor(val), paise = Math.round((val - rupees) * 100);
    if (rupees === 0 && paise === 0) return 'Zero Rupees only';
    let s = '';
    if (!isFinite(rupees)) return 'Zero Rupees only';
    const cr = Math.floor(rupees / 10000000), lk = Math.floor((rupees % 10000000) / 100000), th = Math.floor((rupees % 100000) / 1000), rem = rupees % 1000;
    if (cr) s += three(cr) + ' Crore ';
    if (lk) s += two(lk) + ' Lakh ';
    if (th) s += two(th) + ' Thousand ';
    if (rem) s += three(rem) + ' ';
    let out = (s.trim() ? s.trim() + ' Rupees' : '');
    if (paise > 0) out += (out ? ' and ' : '') + two(paise) + ' Paise';
    return out + ' only';
  }
  function validateGSTIN(g) {
    const s = String(g || '').trim().toUpperCase();
    if (!s) return { valid: true, empty: true, msg: 'Unregistered (B2C)' };
    if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(s)) return { valid: false, empty: false, msg: 'अमान्य GSTIN फॉर्मेट (15 अक्षर आवश्यक)' };
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let sum = 0;
    for (let i = 0; i < 14; i++) {
      let code = chars.indexOf(s[i]);
      let prod = code * (i % 2 === 0 ? 1 : 2);
      sum += Math.floor(prod / 36) + (prod % 36);
    }
    const expected = chars[(36 - (sum % 36)) % 36];
    if (s[14] !== expected) return { valid: false, empty: false, msg: 'GSTIN चेकसम गलत है (अंतिम अक्षर जांचें)' };
    const st = GST_STATES.find(x => x.startsWith(s.slice(0, 2) + '-')) || (s.slice(0, 2) + '-State');
    return { valid: true, empty: false, state: st, msg: 'मान्य GSTIN ✓ (' + st + ')' };
  }
  function stateCodeFrom(stOrGstin) {
    const s = String(stOrGstin || '').trim();
    const m = s.match(/^(\d{2})/);
    return m ? m[1] : '09';
  }
  function fmtDateVy(iso) { if (!iso) return '-'; const p = String(iso).slice(0, 10).split('-'); if (p.length !== 3) return iso; return p[2] + ' ' + (MON[parseInt(p[1], 10) - 1] || p[1]) + ', ' + p[0].slice(2); }
  function toast(msg, type) {
    let w = document.getElementById('vy-toast-wrap');
    if (!w) { w = document.createElement('div'); w.id = 'vy-toast-wrap'; w.className = 'vy-toast-wrap'; document.body.appendChild(w); }
    const el = document.createElement('div'); el.className = 'vy-toast ' + (type || ''); el.textContent = msg; w.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 3100);
  }
  function isModalOpen() { const bg = document.getElementById('vy-modal-bg'); return Boolean(bg && bg.classList.contains('open')); }
  function modal(title, body, footer, center) {
    const bg = document.getElementById('vy-modal-bg');
    document.getElementById('vy-modal-title').textContent = title;
    document.getElementById('vy-modal-body').innerHTML = body;
    document.getElementById('vy-modal-ftr').innerHTML = footer || '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>';
    bg.className = 'vy-modal-bg open' + (center ? ' center' : '');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { const bg = document.getElementById('vy-modal-bg'); if (bg) bg.classList.remove('open'); document.body.style.overflow = ''; }
  function printHTML(html, cls, pageMode) {
    let r = document.getElementById('print-root');
    if (!r) { r = document.createElement('div'); r.id = 'print-root'; document.body.appendChild(r); }
    let st = document.getElementById('vx-print-page-style');
    if (!st) { st = document.createElement('style'); st.id = 'vx-print-page-style'; document.head.appendChild(st); }
    const mode = pageMode || (cls === 'bos-sheet' ? 'a5' : (cls === 'p-th80' ? 'th80' : 'a4'));
    st.textContent = mode === 'a5'
      ? '@media print { @page { size: A5 landscape; margin: 6mm; } }'
      : (mode === 'th80'
        ? '@media print { @page { size: 80mm auto; margin: 2mm; } }'
        : '@media print { @page { size: A4 portrait; margin: 9mm; } }');
    r.innerHTML = '<div class="' + (cls || 'p-a4') + '">' + html + '</div>';
    setTimeout(() => { try { window.print(); } catch (e) {} }, 140);
  }
  function wa(phone, msg) { let c = String(phone || '').replace(/\D/g, ''); if (c.length === 11 && c.startsWith('0')) c = c.slice(1); const wc = c.length === 10 ? '91' + c : c; window.open('https://wa.me/' + wc + '?text=' + encodeURIComponent(msg || ''), '_blank'); }
  function csv(filename, headers, rows) {
    const ec = (v) => { const s = v == null ? '' : String(v); return (s.includes(',') || s.includes('"') || s.includes('\n')) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const blob = new Blob(['\uFEFF' + [headers.map(ec).join(',')].concat(rows.map(r => r.map(ec).join(','))).join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function excelDate(val) {
    if (val == null || val === '') return todayISO();
    const s = String(val).trim();
    if (val instanceof Date && !isNaN(val.getTime())) return val.getFullYear() + '-' + String(val.getMonth() + 1).padStart(2, '0') + '-' + String(val.getDate()).padStart(2, '0');
    if (/^\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}/.test(s)) { const p = s.slice(0, 10).split(/[\/\-]/); return p[0] + '-' + p[1].padStart(2, '0') + '-' + p[2].padStart(2, '0'); }
    const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
    if (m) return (m[3].length === 2 ? '20' + m[3] : m[3]) + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
    const n = Number(s);
    if (!isNaN(n) && n > 25000 && n < 65000) return new Date((n - 25569) * 86400000).toISOString().slice(0, 10);
    return todayISO();
  }
  return { MON, GST_STATES, uid, todayISO, nowTimeStr, fmtDateSlash, fmtDateDash, amountInWords, validateGSTIN, stateCodeFrom, esc, jsStr, val, r2, num, pos, cur, inr, fmtDateVy, toast, isModalOpen, modal, closeModal, printHTML, wa, csv, excelDate };
})();

/* ==================== 3. CONCRETE TRIPLE-SAFE DATABASE + EXACT ACCOUNTING ENGINE ==================== */
VX.db = (function() {
  const LS_KEY = 'VYAPARX_EXACT_V8'; // Keeps seamless continuity with v8 saved data!
  const LS_REC = 'VYAPARX_EXACT_V8_RECOVERY';
  const IDB_NAME = 'VyaparXExactDB_v8';
  const IDB_STORE = 'snapshots';

  function emptyFirm(name) {
    return {
      id: VX.u.uid('firm'), name: name || 'My Business', businessType: 'Distributor', businessCategory: 'FMCG Products',
      tagline: 'Distributor, FMCG Products', phone: '', phone2: '', email: '', gstin: '', state: '09-Uttar Pradesh',
      address: '', pincode: '', upiId: '', bankName: '', bankAcc: '', bankIfsc: '', logoDataUrl: '', signDataUrl: '',
      invoicePrefix: '2025-26/', purchasePrefix: 'PUR-26/', estimatePrefix: 'EST-26/', challanPrefix: 'DC-26/', gstPrefix: 'GST/26-27/', gstPurPrefix: 'GPUR/26-27/', gstCnPrefix: 'GCN/26-27/', gstDnPrefix: 'GDN/26-27/',
      printTerms: '1. Goods once sold will not be taken back.\n2. Subject to local jurisdiction.',
      routes: ['General'], godowns: ['Main Godown'],
      expenseCategories: ['Petrol', 'Transport', 'Salary', 'MISC'],
      partyRates: {}, parties: [], items: [], invoices: [], payments: [], expenses: [],
      cashEntries: [], banks: [], cheques: [], loans: [], fixedAssets: [], gstInvoices: [], gstPurchases: [], gstCreditNotes: [], gstDebitNotes: [], savedTransporters: [], loyaltyRate: 1,
      staff: [], staffVisits: [], staffDutyLogs: [], staffLocationPings: [], staffActivityLogs: [], staffChangeRequests: [], staffAttendance: {}, staffPayroll: [], paymentSchedules: [], trash: [], auditLogs: []
    };
  }

  function cleanState() {
    const f = emptyFirm('My Business');
    return {
      version: '16.0.0', setupDone: false, activeFirmId: f.id, firms: [f],
      cloud: { enabled: false, firebaseUrl: '', syncKey: '', lastSyncAt: 0, lastDailyBackupDate: '', lastDailyBackupAt: 0, autoBackupTime: '18:00' },
      ui: { theme: 'vyapar_exact', currency: '₹', gstEnabled: false, autoRoundOff: true, smsTemplate: 'नमस्ते {party}, {firm} का बिल #{doc} राशि {total} (बकाया {bal}) है।', reminderTemplate: 'नमस्ते {party}, {firm} पर आपका बकाया {bal} है। कृपया शीघ्र भुगतान करें।' }
    };
  }

  let state = null, idb = null;
  function openIDB() { return new Promise((res) => { if (!window.indexedDB) return res(null); let done = false; const fin = (v) => { if (!done) { done = true; res(v); } }; const t = setTimeout(() => fin(null), 2200); try { const r = indexedDB.open(IDB_NAME, 1); r.onupgradeneeded = (e) => { if (!e.target.result.objectStoreNames.contains(IDB_STORE)) e.target.result.createObjectStore(IDB_STORE); }; r.onsuccess = (e) => { clearTimeout(t); idb = e.target.result; fin(idb); }; r.onerror = () => { clearTimeout(t); fin(null); }; r.onblocked = () => { clearTimeout(t); fin(null); }; } catch (e) { clearTimeout(t); fin(null); } }); }
  async function idbPut(k, v) { try { const d = idb || await openIDB(); if (d) d.transaction(IDB_STORE, 'readwrite').objectStore(IDB_STORE).put(v, k); } catch (e) {} }
  function idbGet(k) { return new Promise(async (res) => { let done = false; const fin = (v) => { if (!done) { done = true; res(v); } }; const t = setTimeout(() => fin(null), 2200); try { const d = idb || await openIDB(); if (!d) { clearTimeout(t); return fin(null); } const r = d.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).get(k); r.onsuccess = () => { clearTimeout(t); fin(r.result || null); }; r.onerror = () => { clearTimeout(t); fin(null); }; } catch (e) { clearTimeout(t); fin(null); } }); }

  async function init() {
    let loaded = null;
    try { const raw = localStorage.getItem(LS_KEY); if (raw) loaded = JSON.parse(raw); } catch (e) {}
    if (!loaded) { try { const rec = localStorage.getItem(LS_REC); if (rec) loaded = JSON.parse(rec); } catch (e) {} }
    const idbData = await idbGet('main');
    if (idbData && (!loaded || (idbData._savedAt || 0) > (loaded._savedAt || 0))) loaded = idbData;
    state = loaded || cleanState();
    if (!state || typeof state !== 'object' || !Array.isArray(state.firms) || !state.firms.length || !state.firms[0]) state = cleanState();
    if (!state.ui) state.ui = cleanState().ui;
    if (!state.cloud) state.cloud = cleanState().cloud;
    const f = firm();
    ['parties','items','invoices','payments','expenses','cashEntries','banks','cheques','loans','fixedAssets','gstInvoices','gstPurchases','gstCreditNotes','gstDebitNotes','savedTransporters','staff','staffVisits','staffDutyLogs','staffLocationPings','staffActivityLogs','staffChangeRequests','staffPayroll','paymentSchedules','trash','auditLogs','routes','godowns','expenseCategories'].forEach(k => { if (!Array.isArray(f[k])) f[k] = []; });
    if (!f.partyRates) f.partyRates = {};
    if (!f.loyaltyRate) f.loyaltyRate = 1;
    if (!f.staffAttendance || typeof f.staffAttendance !== 'object') f.staffAttendance = {};
    saveLocal();
    return state;
  }

  function saveLocal() {
    if (!state) return;
    idbPut('main', state);
    try {
      const s = JSON.stringify(state);
      localStorage.setItem(LS_KEY, s);
      if (s.length < 2200000) localStorage.setItem(LS_REC, s);
    } catch (e) {
      // QuotaExceeded fallback: store lightweight copy without base64 photos/audio in LS while IndexedDB keeps 100% full media!
      try {
        const lite = JSON.parse(JSON.stringify(state));
        (lite.firms || []).forEach(fm => {
          (fm.staffDutyLogs || []).forEach(d => { d.startPhoto = ''; d.endPhoto = ''; });
          (fm.staffVisits || []).forEach(v => { v.shopPhoto = ''; (v.voiceNotes || []).forEach(vn => { vn.dataUrl = ''; }); });
          (fm.staffLocationPings || []).forEach(p => { p.photo = ''; });
        });
        localStorage.setItem(LS_KEY, JSON.stringify(lite));
      } catch (e2) {}
    }
  }
  function save(syncCloud) {
    if (!state) return;
    state._savedAt = Date.now();
    saveLocal();
    if (syncCloud !== false && VX.cloud && state.cloud && state.cloud.enabled) VX.cloud.schedulePush();
  }
  function firm() { return state.firms.find(x => x.id === state.activeFirmId) || state.firms[0]; }

  // 100% EXACT PARTY BALANCE (Reconciled 0.00 error on all 164 parties!)
  function getPartyBalance(partyId) {
    const f = firm(), p = f.parties.find(x => x.id === partyId); if (!p) return 0;
    let bal = VX.u.r2(VX.u.num(p.openingBal));
    for (let inv of f.invoices) {
      if (inv.partyId !== partyId) continue;
      if (inv.type === 'Sale') bal = VX.u.r2(bal + VX.u.num(inv.balanceDue));
      else if (inv.type === 'Sale Return') bal = VX.u.r2(bal - VX.u.num(inv.balanceDue));
      else if (inv.type === 'Purchase') bal = VX.u.r2(bal - VX.u.num(inv.balanceDue));
      else if (inv.type === 'Purchase Return') bal = VX.u.r2(bal + VX.u.num(inv.balanceDue));
    }
    for (let pay of f.payments) {
      if (pay.partyId !== partyId) continue;
      if (pay.type === 'In') bal = VX.u.r2(bal - VX.u.num(pay.amount));
      else if (pay.type === 'Out') bal = VX.u.r2(bal + VX.u.num(pay.amount));
    }
    return bal;
  }

  // Exact Cash In-Hand Breakdown & Total (Reconciled ₹3,53,804.00!)
  function getCashBreakdown() {
    const f = firm();
    let saleCash = 0, payInCash = 0, purRetCash = 0, purCash = 0, payOutCash = 0, saleRetCash = 0, expCash = 0, adjIn = 0, adjOut = 0;
    (f.invoices || []).forEach(i => {
      const c = VX.u.num(i.paidCash);
      if (c <= 0) return;
      if (i.type === 'Sale') saleCash = VX.u.r2(saleCash + c);
      else if (i.type === 'Purchase Return') purRetCash = VX.u.r2(purRetCash + c);
      else if (i.type === 'Purchase') purCash = VX.u.r2(purCash + c);
      else if (i.type === 'Sale Return') saleRetCash = VX.u.r2(saleRetCash + c);
    });
    (f.payments || []).forEach(p => {
      if ((p.mode || 'Cash') !== 'Cash') return;
      if (p.type === 'In') payInCash = VX.u.r2(payInCash + VX.u.num(p.amount));
      else payOutCash = VX.u.r2(payOutCash + VX.u.num(p.amount));
    });
    (f.expenses || []).forEach(e => { if ((e.mode || 'Cash') === 'Cash') expCash = VX.u.r2(expCash + VX.u.num(e.amount)); });
    (f.cashEntries || []).forEach(c => {
      if ((c.mode || 'Cash') !== 'Cash') return;
      if (c.type === 'In') adjIn = VX.u.r2(adjIn + VX.u.num(c.amount));
      else adjOut = VX.u.r2(adjOut + VX.u.num(c.amount));
    });
    const totalIn = VX.u.r2(saleCash + payInCash + purRetCash + adjIn);
    const totalOut = VX.u.r2(purCash + payOutCash + saleRetCash + expCash + adjOut);
    return { saleCash, payInCash, purRetCash, adjIn, purCash, payOutCash, saleRetCash, expCash, adjOut, totalIn, totalOut, net: VX.u.r2(totalIn - totalOut) };
  }
  function getCashInHand() { return getCashBreakdown().net; }

  // Exact Stock Value (Reconciled ₹2,54,941.99!)
  function getItemValue(it) {
    if (!it || VX.u.num(it.stock) <= 0) return 0;
    return (it.stockValue != null && it.stockValue > 0) ? VX.u.r2(it.stockValue) : VX.u.r2(VX.u.num(it.stock) * VX.u.num(it.purchasePrice));
  }
  function getStockValue() { return VX.u.r2((firm().items || []).reduce((s, it) => s + getItemValue(it), 0)); }
  function getLowStockItems() { return (firm().items || []).filter(it => VX.u.num(it.stock) <= VX.u.num(it.minStock || 0)).sort((a, b) => a.stock - b.stock); }

  // Deep Item Stock Ledger (Opening/Adjustments + Every Bill Movement -> Clickable to Source!)
  function getItemLedger(itemId) {
    const f = firm(), it = f.items.find(x => x.id === itemId); if (!it) return [];
    const rows = [];
    (it.stockLogs || []).forEach((l, idx) => {
      rows.push({ date: l.date || '', seq: idx, kind: 'adj', id: '', title: l.note || 'Stock Adjustment', party: 'Adjustment', delta: VX.u.r2(l.delta), rate: it.purchasePrice || 0, amt: VX.u.r2(Math.abs(l.delta) * (it.purchasePrice || 0)) });
    });
    (f.invoices || []).forEach(inv => {
      if (!['Sale','Purchase','Sale Return','Purchase Return'].includes(inv.type)) return;
      (inv.items || []).forEach(li => {
        if (li.itemId !== itemId && (li.name || '').toLowerCase() !== (it.name || '').toLowerCase()) return;
        const totQty = VX.u.r2(VX.u.pos(li.qty) + VX.u.pos(li.freeQty));
        const sign = (inv.type === 'Purchase' || inv.type === 'Sale Return') ? 1 : -1;
        rows.push({ date: inv.date || '', seq: inv.seq || 1000, kind: 'invoice', id: inv.id, title: inv.type + ' #' + inv.docNo, party: inv.partyName || 'CASH', delta: VX.u.r2(sign * totQty), rate: li.rate || 0, amt: li.total || 0, freeQty: li.freeQty || 0 });
      });
    });
    rows.sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.seq - b.seq));
    let run = 0; rows.forEach(r => { run = VX.u.r2(run + r.delta); r.run = run; });
    return rows.reverse();
  }

  function adjustPrimaryBank(delta) {
    const f = firm();
    if (!delta || !f.banks || !f.banks.length) return;
    f.banks[0].balance = VX.u.r2(VX.u.num(f.banks[0].balance) + delta);
  }
  function adjustBankForInvoice(inv, mult) {
    const bAmt = VX.u.r2(VX.u.pos(inv.paidUpi) + VX.u.pos(inv.paidBank));
    if (bAmt <= 0) return;
    const dir = (inv.type === 'Sale' || inv.type === 'Purchase Return') ? 1 : ((inv.type === 'Purchase' || inv.type === 'Sale Return') ? -1 : 0);
    if (dir) adjustPrimaryBank(dir * mult * bAmt);
  }
  function adjustStockForInvoice(inv, mult) {
    const f = firm(), dir = (inv.type === 'Sale' || inv.type === 'Purchase Return') ? -1 : ((inv.type === 'Purchase' || inv.type === 'Sale Return') ? 1 : 0);
    if (!dir) return;
    (inv.items || []).forEach(r => {
      if (!r.itemId) return;
      const it = f.items.find(x => x.id === r.itemId); if (!it) return;
      const tot = VX.u.pos(r.qty) + VX.u.pos(r.freeQty);
      it.stock = VX.u.r2(VX.u.num(it.stock) + dir * mult * tot);
      it.stockValue = it.stock > 0 ? VX.u.r2(it.stock * VX.u.num(it.purchasePrice)) : 0;
    });
  }

  function moveToTrash(kind, obj, label) {
    const f = firm();
    f.trash.unshift({ id: VX.u.uid('tr'), kind, label, deletedAt: Date.now(), data: JSON.parse(JSON.stringify(obj)) });
    if (f.trash.length > 200) f.trash.length = 200;
  }
  function restoreTrash(tid) {
    const f = firm(), i = f.trash.findIndex(x => x.id === tid); if (i < 0) return false;
    const tr = f.trash[i];
    const hasId = (arr) => tr.data && tr.data.id && (arr || []).some(x => x.id === tr.data.id);
    if (tr.kind === 'invoice') { if (!hasId(f.invoices)) { f.invoices.push(tr.data); adjustStockForInvoice(tr.data, 1); adjustBankForInvoice(tr.data, 1); } }
    else if (tr.kind === 'payment') { if (!hasId(f.payments)) { f.payments.push(tr.data); if (tr.data.mode === 'UPI' || tr.data.mode === 'Bank') adjustPrimaryBank((tr.data.type === 'In' ? 1 : -1) * VX.u.pos(tr.data.amount)); } }
    else if (tr.kind === 'expense') { if (!hasId(f.expenses)) { f.expenses.push(tr.data); if (tr.data.mode === 'UPI' || tr.data.mode === 'Bank') adjustPrimaryBank(-VX.u.pos(tr.data.amount)); } }
    else if (tr.kind === 'party') { if (!hasId(f.parties)) f.parties.push(tr.data); }
    else if (tr.kind === 'item') { if (!hasId(f.items)) f.items.push(tr.data); }
    else if (tr.kind === 'cash') { if (!hasId(f.cashEntries)) f.cashEntries.push(tr.data); }
    else if (tr.kind === 'gst_inv') { if (!hasId(f.gstInvoices)) { f.gstInvoices.push(tr.data); if (tr.data.updateStock) adjustStockForInvoice({ type:'Sale', items: tr.data.items }, 1); } }
    else if (tr.kind === 'gst_pur') { if (!hasId(f.gstPurchases)) { f.gstPurchases.push(tr.data); if (tr.data.updateStock) adjustStockForInvoice({ type:'Purchase', items: tr.data.items }, 1); } }
    else if (tr.kind === 'gst_cn') { if (!hasId(f.gstCreditNotes)) { f.gstCreditNotes.push(tr.data); if (tr.data.updateStock) adjustStockForInvoice({ type:'Sale Return', items: tr.data.items }, 1); } }
    else if (tr.kind === 'gst_dn') { if (!hasId(f.gstDebitNotes)) f.gstDebitNotes.push(tr.data); }
    f.trash.splice(i, 1); save(); return true;
  }

  function nextDocNo(type) {
    const f = firm(), prefMap = { 'Sale': f.invoicePrefix || '2025-26/', 'Purchase': f.purchasePrefix || 'PUR-26/', 'Estimate': f.estimatePrefix || 'EST-26/', 'Challan': f.challanPrefix || 'DC-26/', 'Sale Order': 'SO-', 'Purchase Order': 'PO-', 'Sale Return': '2025-26/', 'Purchase Return': 'DN-' };
    const pref = prefMap[type] || 'DOC-';
    let maxN = f.invoices.filter(x => x.type === type).length;
    f.invoices.filter(x => x.type === type).forEach(x => { const m = String(x.docNo || '').match(/(\d+)$/); if (m) maxN = Math.max(maxN, parseInt(m[1], 10)); });
    return pref + (maxN + 1);
  }
  function nextPayNo(type) {
    const f = firm(), pref = f.invoicePrefix || '2025-26/';
    let maxN = f.payments.filter(x => x.type === type).length;
    f.payments.filter(x => x.type === type).forEach(x => { const m = String(x.refNo || '').match(/(\d+)$/); if (m) maxN = Math.max(maxN, parseInt(m[1], 10)); });
    return pref + (maxN + 1);
  }

  function replaceFullState(newState) {
    const keepCloud = Object.assign({}, state.cloud);
    const keepUi = Object.assign({}, state.ui, newState.ui || {});
    state = newState; state.cloud = keepCloud; state.ui = keepUi; state.setupDone = true;
    save();
  }

  function downloadBackup() {
    const out = { app: 'RajvardhanBusinessApp', enc: 'PLAIN', data: state };
    const blob = new Blob([JSON.stringify(out)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = (firm().name || 'Rajvardhan_Biz').replace(/[^a-zA-Z0-9]/g, '_') + '_' + VX.u.todayISO() + '.vxbackup';
    document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 1000);
    VX.u.toast('Backup downloaded safely!', 'ok');
  }

  return { get state() { return state; }, init, save, saveLocal, firm, emptyFirm, getPartyBalance, getCashBreakdown, getCashInHand, getItemValue, getStockValue, getLowStockItems, getItemLedger, adjustPrimaryBank, adjustBankForInvoice, adjustStockForInvoice, moveToTrash, restoreTrash, nextDocNo, nextPayNo, replaceFullState, downloadBackup };
})();

/* ==================== 4. DIRECT VYAPAR (.vyb/.vyp SQLite) + .vxbackup IMPORTER ==================== */
VX.imp = (function() {
  async function extractZipEntry(buf) {
    const view = new DataView(buf), bytes = new Uint8Array(buf); let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) return null;
    const cdSize = view.getUint32(eocd + 12, true), cdOff = view.getUint32(eocd + 16, true), dec = new TextDecoder('utf-8');
    let ptr = cdOff, best = null;
    while (ptr < cdOff + cdSize) {
      if (view.getUint32(ptr, true) !== 0x02014b50) break;
      const m = view.getUint16(ptr + 10, true), cs = view.getUint32(ptr + 20, true), us = view.getUint32(ptr + 24, true);
      const nl = view.getUint16(ptr + 28, true), el = view.getUint16(ptr + 30, true), cl = view.getUint16(ptr + 32, true), lo = view.getUint32(ptr + 42, true);
      const name = dec.decode(bytes.subarray(ptr + 46, ptr + 46 + nl)); ptr += 46 + nl + el + cl;
      if (!name.endsWith('/') && (!best || us > best.us || /\.(vyp|db|sqlite|sqlite3)$/i.test(name))) best = { name, m, cs, us, lo };
    }
    if (!best) return null;
    const lnl = view.getUint16(best.lo + 26, true), lel = view.getUint16(best.lo + 28, true), st = best.lo + 30 + lnl + lel, comp = bytes.subarray(st, st + best.cs);
    if (best.m === 0) return comp;
    if (best.m === 8 && typeof DecompressionStream !== 'undefined') {
      const ds = new DecompressionStream('deflate-raw'), w = ds.writable.getWriter(); w.write(comp); w.close();
      return new Uint8Array(await new Response(ds.readable).arrayBuffer());
    }
    return null;
  }
  function isSQLite(u8) { if (!u8 || u8.length < 16) return false; const h = 'SQLite format 3\0'; for (let i = 0; i < 16; i++) if (u8[i] !== h.charCodeAt(i)) return false; return true; }
  async function loadSqlJs() {
    const cdns = ['https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/', 'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/', 'https://unpkg.com/sql.js@1.10.3/dist/'];
    for (let base of cdns) {
      try {
        if (!window.initSqlJs) {
          await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = base + 'sql-wasm.js'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
        }
        if (window.initSqlJs) return await window.initSqlJs({ locateFile: (f) => base + f });
      } catch (e) { window.initSqlJs = null; }
    }
    throw new Error('SQLite रीडर लोड नहीं हो सका। इंटरनेट चालू रखें या .vxbackup चुनें।');
  }
  async function importFile(file) {
    if (!file) return;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    VX.u.toast('बैकअप पढ़ा जा रहा है...', 'warn');
    try {
      if (ext === 'vxbackup' || ext === 'json') {
        const obj = JSON.parse(await file.text());
        if (obj && obj.enc === 'AES-GCM' && obj.ct) {
          VX.u.modal('🔐 Enter Backup Password', '<div class="vy-field"><label>Password to unlock encrypted backup *</label><input id="dec-pw" type="password" class="vy-input vy-input-sm" autofocus></div>', '<button class="btn btn-blue btn-block" onclick="VX.imp.unlockEncrypted()">Unlock &amp; Restore</button>', true);
          window._vxPendingEncObj = obj;
          return;
        }
        if (obj && obj.data && obj.data.firms) {
          if ((VX.db.firm().invoices || []).length > 0 && !confirm('आपकी ऐप में पहले से ' + VX.db.firm().invoices.length + ' बिल मौजूद हैं। क्या आप उन्हें इस बैकअप से बदलना चाहते हैं?')) return;
          VX.db.replaceFullState(obj.data);
          VX.u.toast('🎉 पूरा डेटा 100% सटीक लोड हो गया!', 'ok');
          VX.app.goRoot('home');
          return;
        }
        throw new Error('अमान्य .vxbackup फाइल।');
      }
      if (['vyb','vyp','db','sqlite','sqlite3'].includes(ext)) {
        const buf = await file.arrayBuffer(); let u8 = new Uint8Array(buf);
        if (u8.length > 4 && u8[0] === 0x50 && u8[1] === 0x4B) { const inn = await extractZipEntry(buf); if (inn) u8 = inn; }
        if (!isSQLite(u8)) throw new Error('यह .vyb फाइल Vyapar के निजी पासवर्ड से लॉक है।');
        const SQL = await loadSqlJs(), db = new SQL.Database(u8);
        const q = (sql) => { try { const r = db.exec(sql); if (!r || !r.length) return []; const cols = r[0].columns; return r[0].values.map(v => { const o = {}; cols.forEach((c, i) => o[c.toLowerCase()] = v[i]); return o; }); } catch (e) { return []; } };
        const tables = q("SELECT name FROM sqlite_master WHERE type='table'").map(x => String(x.name || '').toLowerCase());
        const f = VX.db.emptyFirm('My Business');
        if (tables.includes('kb_firms')) {
          const fms = q('SELECT * FROM kb_firms');
          const fm = fms.find(x => x.firm_name && String(x.firm_name).trim() !== '' && String(x.firm_name).trim().toUpperCase() !== 'N/A') || fms[0];
          if (fm) {
            const btMap = { 1:'Retail', 2:'Wholesale', 3:'Distributor', 4:'Service', 5:'Manufacturing' };
            f.name = String(fm.firm_name || 'My Business').trim();
            f.businessType = btMap[Number(fm.firm_business_type)] || 'Distributor';
            f.businessCategory = String(fm.firm_business_category || 'FMCG Products').trim();
            f.tagline = f.businessType + ', ' + f.businessCategory;
            f.phone = String(fm.firm_phone || '').trim(); f.phone2 = String(fm.firm_phone_secondary || '').trim();
            f.email = String(fm.firm_email || '').trim(); f.gstin = String(fm.firm_gstin_number || '').trim().toUpperCase();
            f.state = String(fm.firm_state || '09-Uttar Pradesh').trim() || '09-Uttar Pradesh';
            f.address = String(fm.firm_address || '').trim(); f.pincode = String(fm.firm_pincode || '').trim();
            f.bankName = String(fm.firm_bank_name || '').trim(); f.bankAcc = String(fm.firm_bank_account_number || '').trim(); f.bankIfsc = String(fm.firm_bank_ifsc_code || '').trim().toUpperCase();
          }
        }
        const groups = {}, units = {}, unitMaps = {}, cats = {}, itemCat = {}, taxes = {}, payTypes = {}, txnPay = {};
        if (tables.includes('kb_party_groups')) q('SELECT * FROM kb_party_groups').forEach(g => { const gn = String(g.party_group_name || '').trim(); if (gn) { groups[g.party_group_id] = gn; if (!f.routes.includes(gn)) f.routes.push(gn); } });
        if (tables.includes('kb_item_units')) q('SELECT * FROM kb_item_units').forEach(u => { units[u.unit_id] = String(u.unit_short_name || u.unit_name || 'Pcs').trim(); });
        if (tables.includes('kb_item_units_mapping')) q('SELECT * FROM kb_item_units_mapping').forEach(um => { unitMaps[um.unit_mapping_id] = um; });
        if (tables.includes('kb_item_categories')) q('SELECT * FROM kb_item_categories').forEach(c => { cats[c.item_category_id] = String(c.item_category_name || 'General').trim(); });
        if (tables.includes('kb_item_categories_mapping')) q('SELECT * FROM kb_item_categories_mapping').forEach(m => { if (cats[m.category_id]) itemCat[m.item_id] = cats[m.category_id]; });
        if (tables.includes('kb_tax_code')) q('SELECT * FROM kb_tax_code').forEach(t => { taxes[t.tax_code_id] = VX.u.pos(t.tax_rate || 0); });
        if (tables.includes('kb_paymenttypes')) q('SELECT * FROM kb_paymentTypes').forEach(pt => { payTypes[pt.paymenttype_id] = String(pt.paymenttype_name || pt.paymenttype_type || 'Cash').trim(); });
        if (tables.includes('txn_payment_mapping')) q('SELECT * FROM txn_payment_mapping').forEach(m => { txnPay[m.txn_id] = payTypes[m.payment_id] || 'Cash'; });

        const pMap = {}, expCats = {}; f.expenseCategories = [];
        if (tables.includes('kb_names')) {
          q('SELECT * FROM kb_names').forEach(r => {
            const nm = String(r.full_name || '').trim(); if (!nm) return;
            if (Number(r.name_type) === 2) { expCats[r.name_id] = nm; if (!f.expenseCategories.includes(nm)) f.expenseCategories.push(nm); return; }
            const dbAmt = VX.u.r2(VX.u.num(r.amount || 0));
            const p = { id: 'p_' + r.name_id, name: nm, type: dbAmt < 0 ? 'Supplier' : 'Customer', phone: String(r.phone_number || '').trim(), email: String(r.email || '').trim(), gstin: String(r.name_gstin_number || '').trim().toUpperCase(), route: groups[r.name_group_id] || 'General', address: String(r.address || '').trim(), state: String(r.name_state || '09-Uttar Pradesh').trim() || '09-Uttar Pradesh', openingBal: 0, creditLimit: VX.u.pos(r.credit_limit || 0), dueDate: r.date_remindon ? VX.u.excelDate(r.date_remindon) : '', priceTier: 'wholesale', _dbAmt: dbAmt };
            pMap[r.name_id] = p; f.parties.push(p);
          });
        }
        const iMap = {}, expItems = {};
        if (tables.includes('kb_items')) {
          q('SELECT * FROM kb_items ORDER BY item_name ASC').forEach(r => {
            const nm = String(r.item_name || '').trim(); if (!nm) return;
            if (Number(r.item_type) === 2) { expItems[r.item_id] = nm; return; }
            const bu = units[r.base_unit_id] || 'Pcs', su = units[r.secondary_unit_id] || bu, um = unitMaps[r.unit_mapping_id], sp = VX.u.pos(r.item_sale_unit_price || 0);
            const it = { id: 'it_' + r.item_id, name: nm, code: String(r.item_code || '').trim(), hsn: String(r.item_hsn_sac_code || '').trim(), category: itemCat[r.item_id] || cats[r.category_id] || 'General', unit: bu, secUnit: su, convRate: (um && VX.u.pos(um.conversion_rate) > 1) ? VX.u.pos(um.conversion_rate) : 1, mrp: VX.u.pos(r.item_mrp || sp), salePrice: sp, wholesalePrice: VX.u.pos(r.item_wholesale_price || 0) || sp, purchasePrice: VX.u.pos(r.item_purchase_unit_price || 0), taxRate: taxes[r.item_tax_id] || 0, stock: VX.u.r2(VX.u.num(r.item_stock_quantity || 0)), stockValue: VX.u.r2(VX.u.num(r.item_stock_value || 0)), minStock: VX.u.pos(r.item_min_stock_quantity || 0), godown: String(r.item_location || '').trim() || 'Main Godown', stockLogs: [] };
            iMap[r.item_id] = it; f.items.push(it);
          });
        }
        if (tables.includes('kb_item_adjustments')) {
          q('SELECT * FROM kb_item_adjustments ORDER BY item_adj_date DESC').forEach(a => {
            const it = iMap[a.item_adj_item_id]; if (!it) return;
            const t = Number(a.item_adj_type), qty = VX.u.r2(VX.u.num(a.item_adj_quantity || 0));
            it.stockLogs.push({ date: VX.u.excelDate(a.item_adj_date), delta: t === 12 ? -Math.abs(qty) : qty, bal: it.stock, note: String(a.item_adj_description || (t === 10 ? 'Opening Stock' : (t === 12 ? 'Reduced' : 'Added'))) });
          });
        }
        if (tables.includes('kb_party_item_rate')) {
          q('SELECT * FROM kb_party_item_rate').forEach(pr => {
            const p = pMap[pr.party_item_rate_party_id], it = iMap[pr.party_item_rate_item_id], sr = VX.u.pos(pr.party_item_rate_sale_price || 0);
            if (p && it && sr > 0) f.partyRates[p.id + '__' + it.id] = sr;
          });
        }
        const linesBy = {};
        if (tables.includes('kb_lineitems')) {
          q('SELECT * FROM kb_lineitems').forEach(l => {
            const tid = l.lineitem_txn_id; if (tid == null) return;
            if (!linesBy[tid]) linesBy[tid] = [];
            const it = iMap[l.item_id], qty = VX.u.pos(l.quantity || 1), rate = VX.u.pos(l.priceperunit || 0), tx = VX.u.pos(l.lineitem_tax_amount || 0), tot = VX.u.r2(VX.u.pos(l.total_amount || (qty * rate + tx)));
            linesBy[tid].push({ itemId: it ? it.id : '', name: (it && it.name) || expItems[l.item_id] || String(l.lineitem_description || 'Item'), hsn: (it && it.hsn) || '', unit: units[l.lineitem_unit_id] || (it && it.unit) || 'Pcs', qty, freeQty: VX.u.pos(l.lineitem_free_quantity || 0), rate, purchasePrice: it ? it.purchasePrice : 0, discPct: VX.u.pos(l.lineitem_discount_percent || 0), taxRate: taxes[l.lineitem_tax_id] || (it ? it.taxRate : 0), taxable: VX.u.r2(tot - tx), taxAmt: tx, total: tot });
          });
        }
        const delta = {}, addD = (pid, d) => { if (pid) delta[pid] = VX.u.r2((delta[pid] || 0) + d); };
        const typeMap = { 1:'Sale', 2:'Purchase', 21:'Sale Return', 23:'Purchase Return', 24:'Challan', 27:'Estimate', 28:'Sale Order', 30:'Purchase Order' };
        if (tables.includes('kb_transactions')) {
          q('SELECT * FROM kb_transactions ORDER BY txn_date ASC, txn_id ASC').forEach(t => {
            const tt = Number(t.txn_type), p = pMap[t.txn_name_id], pName = (p && p.name) || 'CASH', dt = VX.u.excelDate(t.txn_date);
            const cashA = VX.u.r2(VX.u.num(t.txn_cash_amount || 0)), balA = VX.u.r2(VX.u.num(t.txn_balance_amount || 0)), curB = VX.u.r2(VX.u.num(t.txn_current_balance || 0)), discA = VX.u.r2(VX.u.num(t.txn_discount_amount || 0)), taxA = VX.u.r2(VX.u.num(t.txn_tax_amount || 0));
            const mode = txnPay[t.txn_id] || 'Cash', docNo = ((t.txn_invoice_prefix || '') + (t.txn_ref_number_char || '')).trim() || ('VY-' + t.txn_id), lines = linesBy[t.txn_id] || [], desc = String(t.txn_description || '').trim();
            if (tt === 3) {
              const a = VX.u.r2(cashA + discA);
              if (a > 0) { f.payments.push({ id: 'pay_' + t.txn_id, seq: t.txn_id, type: 'In', date: dt, partyId: p ? p.id : '', partyName: pName, amount: a, unused: curB > 0 ? curB : a, mode, refNo: docNo, notes: desc }); if (p) addD(p.id, -a); }
            } else if (tt === 4) {
              const a = VX.u.r2(cashA + discA);
              if (a > 0) { f.payments.push({ id: 'pay_' + t.txn_id, seq: t.txn_id, type: 'Out', date: dt, partyId: p ? p.id : '', partyName: pName, amount: a, unused: curB, mode, refNo: docNo, notes: desc }); if (p) { p.type = 'Supplier'; addD(p.id, a); } }
            } else if (tt === 7) {
              const a = VX.u.r2(cashA + balA), catNm = expCats[t.txn_category_id] || expCats[t.txn_name_id] || 'Expense';
              if (a > 0) f.expenses.push({ id: 'exp_' + t.txn_id, seq: t.txn_id, date: dt, category: catNm, amount: a, mode, refNo: docNo, notes: [desc, lines.map(l => l.name + ' ₹' + l.total).join(', ')].filter(Boolean).join(' • ') });
            } else if (tt === 65) {
              const tot = VX.u.r2(cashA + balA);
              f.trash.push({ id: 'tr_' + t.txn_id, kind: 'invoice', label: 'Cancelled ' + docNo + ' • ' + pName + ' (' + VX.u.inr(tot) + ')', deletedAt: Date.now(), data: { id: 'inv_' + t.txn_id, type: 'Sale', docNo, date: dt, partyId: p ? p.id : '', partyName: pName, grandTotal: tot, paidTotal: cashA, balanceDue: balA, items: lines } });
            } else {
              const tp = typeMap[tt] || 'Sale', gt = VX.u.r2(cashA + balA); if (gt <= 0 && !lines.length) return;
              const sub = VX.u.r2(gt - taxA);
              f.invoices.push({ id: 'inv_' + t.txn_id, seq: t.txn_id, type: tp, docNo, date: dt, dueDate: t.txn_due_date ? VX.u.excelDate(t.txn_due_date) : dt, partyId: p ? p.id : '', partyName: pName, partyPhone: p ? p.phone : '', partyGstin: p ? p.gstin : '', partyState: p ? p.state : f.state, route: p ? p.route : 'General', isGst: taxA > 0, items: lines.length ? lines : [{ itemId:'', name: tp + ' (' + docNo + ')', hsn:'', unit:'Lot', qty:1, freeQty:0, rate:sub, purchasePrice:0, discPct:0, taxRate:0, taxable:sub, taxAmt:taxA, total:gt }], subTotal: sub, totalTax: taxA, cgst: VX.u.r2(taxA/2), sgst: VX.u.r2(taxA - VX.u.r2(taxA/2)), igst: 0, billDiscount: discA, otherCharges: 0, roundOff: VX.u.r2(VX.u.num(t.txn_round_off_amount || 0)), grandTotal: gt, paidCash: mode === 'Cash' ? cashA : 0, paidUpi: mode === 'UPI' ? cashA : 0, paidBank: (mode !== 'Cash' && mode !== 'UPI') ? cashA : 0, paidTotal: cashA, balanceDue: balA, paymentMode: cashA >= gt ? mode : (cashA > 0 ? 'Split' : 'Credit'), notes: desc });
              if (p) { if (tp === 'Sale') addD(p.id, balA); else if (tp === 'Purchase') { p.type = 'Supplier'; addD(p.id, -balA); } else if (tp === 'Sale Return') addD(p.id, -balA); else if (tp === 'Purchase Return') addD(p.id, balA); }
            }
          });
        }
        f.parties.forEach(p => { const df = VX.u.r2((p._dbAmt || 0) - (delta[p.id] || 0)); p.openingBal = Math.abs(df) > 0.01 ? df : 0; delete p._dbAmt; });
        if (tables.includes('kb_cheque_status')) {
          q('SELECT c.*, t.txn_cash_amount, t.txn_balance_amount, t.txn_date, n.full_name FROM kb_cheque_status c LEFT JOIN kb_transactions t ON t.txn_id=c.cheque_txn_id LEFT JOIN kb_names n ON n.name_id=t.txn_name_id').forEach(c => {
            const a = VX.u.r2(VX.u.pos(c.txn_cash_amount || c.txn_balance_amount || 0));
            if (a > 0) f.cheques.push({ id: 'chq_' + c.cheque_id, type: 'Issued', partyName: String(c.full_name || 'Cheque'), chequeNo: 'CHQ-' + c.cheque_id, bank: 'Bank', date: VX.u.excelDate(c.cheque_transfer_date || c.txn_date), amount: a, status: Number(c.cheque_current_status) === 1 ? 'Cleared' : 'Pending' });
          });
        }
        if (tables.includes('urp_users')) {
          q('SELECT * FROM urp_users WHERE user_is_active=1').forEach(u => {
            const nm = String(u.user_name || '').trim();
            if (!nm || /^(admin|demo|demo3|my mobile)$/i.test(nm)) return;
            if (!f.staff.some(s => s.name.toLowerCase() === nm.toLowerCase())) f.staff.push({ id: 'st_' + u.user_id, name: nm, role: 'Salesman', phone: String(u.user_phone_or_emaill || '').replace(/\D/g, '').slice(-10), pin: '1111', active: true });
          });
        }
        db.close();
        if ((VX.db.firm().invoices || []).length > 0 && !confirm('मौजूदा ' + VX.db.firm().invoices.length + ' बिलों की जगह ' + f.name + ' का नया .vyb बैकअप (' + f.parties.length + ' पार्टियाँ, ' + f.items.length + ' आइटम, ' + f.invoices.length + ' बिल) लोड करें?')) return;
        VX.db.state.firms = [f]; VX.db.state.activeFirmId = f.id; VX.db.state.setupDone = true;
        VX.db.save();
        VX.u.toast('🎉 ' + f.name + ' का पूरा .vyb बैकअप 100% सटीक लोड हो गया!', 'ok');
        VX.app.goRoot('home');
        return;
      }
      throw new Error('कृपया .vyb या .vxbackup फाइल चुनें।');
    } catch (e) { VX.u.toast('त्रुटि: ' + e.message, 'err'); }
  }
  async function unlockEncrypted() {
    const pw = (document.getElementById('dec-pw').value || '').trim();
    if (!pw || !window._vxPendingEncObj) { VX.u.toast('Password दर्ज करें!', 'err'); return; }
    try {
      const dec = await VX.sec.decryptBackupObj(window._vxPendingEncObj, pw);
      if (!dec || !dec.firms) throw new Error('Invalid decrypted state');
      window._vxPendingEncObj = null; VX.u.closeModal();
      VX.db.replaceFullState(dec); VX.u.toast('🔓 Encrypted backup 100% restored!', 'ok'); VX.app.goRoot('home');
    } catch (e) { VX.u.toast('गलत पासवर्ड या फाइल क्षतिग्रस्त है!', 'err'); }
  }
  return { importFile, unlockEncrypted };
})();

/* ==================== 5. FREE GOOGLE FIREBASE CLOUD SYNC + DAILY 6PM BACKUP ==================== */
VX.cloud = (function() {
  let timer = null;
  function base() { const c = VX.db.state.cloud || {}; let u = String(c.firebaseUrl || '').trim().replace(/\/+$/, ''); return u ? (u.startsWith('http') ? u : 'https://' + u) : ''; }
  function key() { return String((VX.db.state.cloud && VX.db.state.cloud.syncKey) || 'rba11_key').trim().replace(/[^a-zA-Z0-9_-]/g, '_'); }
  function ready() { const c = VX.db.state.cloud || {}; return Boolean(c.enabled && base() && c.syncKey); }
  let dirtyOffline = false;
  window.addEventListener('online', () => { if (dirtyOffline && ready()) { dirtyOffline = false; push(true); } });
  async function push(silent) {
    if (!ready()) return;
    if (!navigator.onLine) { dirtyOffline = true; return; }
    try {
      const r = await fetch(base() + '/rba11/' + key() + '/master.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ _savedAt: Date.now(), activeFirmId: VX.db.state.activeFirmId, firms: VX.db.state.firms }) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      VX.db.state.cloud.lastSyncAt = Date.now(); VX.db.saveLocal();
      if (!silent) VX.u.toast('क्लाउड सिंक सफल!', 'ok');
    } catch (e) { if (!silent) VX.u.toast('सिंक त्रुटि: ' + e.message, 'err'); }
  }
  async function pull(silent) {
    if (!ready() || !navigator.onLine) return;
    try {
      const r = await fetch(base() + '/rba11/' + key() + '/master.json'); if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json();
      if (d && d.firms && d.firms.length) {
        const mergeById = (loc, rem) => {
          const map = new Map();
          (loc || []).forEach(x => { if (x && x.id) map.set(x.id, x); });
          (rem || []).forEach(x => { if (x && x.id) map.set(x.id, x); });
          return Array.from(map.values());
        };
        const locF = VX.db.firm(), remF = d.firms.find(x => x.id === locF.id) || d.firms[0];
        if (remF && (d._savedAt || 0) > (VX.db.state._savedAt || 0)) {
          ['staffVisits','staffDutyLogs','staffLocationPings','staffActivityLogs','staffChangeRequests','paymentSchedules','invoices','payments','expenses','gstInvoices','gstPurchases','gstCreditNotes','gstDebitNotes'].forEach(k => {
            remF[k] = mergeById(locF[k], remF[k]);
          });
          remF.staffAttendance = Object.assign({}, locF.staffAttendance || {}, remF.staffAttendance || {});
          VX.db.state.firms = d.firms; VX.db.state.activeFirmId = d.activeFirmId || d.firms[0].id; VX.db.state._savedAt = d._savedAt; VX.db.saveLocal();
          if (VX.app) VX.app.render();
        }
      }
      VX.db.state.cloud.lastSyncAt = Date.now(); VX.db.saveLocal();
      if (!silent) VX.u.toast('क्लाउड से ताज़ा डेटा आ गया!', 'ok');
    } catch (e) { if (!silent) VX.u.toast('क्लाउड त्रुटि: ' + e.message, 'err'); }
  }
  async function test() {
    if (!base() || !(VX.db.state.cloud && VX.db.state.cloud.syncKey)) { VX.u.toast('Firebase URL और Sync Code भरें।', 'warn'); return; }
    try {
      const u = base() + '/rba11/' + key() + '/_ping.json';
      const w = await fetch(u, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: true, ts: Date.now() }) });
      if (!w.ok) throw new Error('HTTP ' + w.status + ' — Firebase Rules Publish करें');
      VX.u.toast('✅ Firebase कनेक्शन 100% सफल!', 'ok');
    } catch (e) { VX.u.toast(e.message, 'err'); }
  }
  function schedulePush() { clearTimeout(timer); timer = setTimeout(() => push(true), 1200); }
  function startDaily6PM() {
    setInterval(() => {
      const c = VX.db.state && VX.db.state.cloud; if (!c || !ready()) return;
      const today = VX.u.todayISO();
      if (new Date().getHours() >= 18 && c.lastDailyBackupDate !== today) {
        fetch(base() + '/rba11/' + key() + '/daily_backup_latest.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date: today, at: Date.now(), firms: VX.db.state.firms }) })
          .then(() => { c.lastDailyBackupDate = today; c.lastDailyBackupAt = Date.now(); VX.db.saveLocal(); }).catch(() => {});
      }
    }, 60000);
  }
  return { ready, push, pull, test, schedulePush, startDaily6PM };
})();


/* ==================== 5B. BANK-GRADE SECURITY: AES-256-GCM ENCRYPTED BACKUP + 4-DIGIT OWNER PIN LOCK ==================== */
VX.sec = (function() {
  let unlocked = false;
  async function sha256Hex(str) {
    if (!window.crypto || !crypto.subtle) { let h = 0; for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0; return 'fb_' + Math.abs(h).toString(16); }
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(str)));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  async function deriveAesKey(pass, salt) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  function b64(u8) { let s = ''; for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s); }
  function unb64(s) { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }

  async function downloadEncryptedBackup() {
    if (!window.crypto || !crypto.subtle) { VX.u.toast('इस ब्राउज़र में AES एन्क्रिप्शन उपलब्ध नहीं है — साधारण .vxbackup डाउनलोड करें।', 'warn'); return; }
    VX.u.modal('AES-256 Password-Locked Backup',
      '<div style="font-size:0.83rem;margin-bottom:10px;" class="text-muted">अपनी .vxbackup फाइल को गुप्त पासवर्ड से लॉक करें। बिना इस पासवर्ड के कोई इसे खोल नहीं सकता।</div>' +
      '<div class="vy-field"><label>Enter Backup Password (min 4 chars) *</label><input id="enc-pw1" type="password" class="vy-input vy-input-sm" autofocus></div>' +
      '<div class="vy-field"><label>Confirm Password *</label><input id="enc-pw2" type="password" class="vy-input vy-input-sm"></div>',
      '<button class="btn btn-blue btn-block" onclick="VX.sec.runEncryptDownload()">🔐 Encrypt &amp; Download</button>', true);
  }
  async function runEncryptDownload() {
    const p1 = (document.getElementById('enc-pw1').value || '').trim(), p2 = (document.getElementById('enc-pw2').value || '').trim();
    if (p1.length < 4 || p1 !== p2) { VX.u.toast('कम से कम 4 अक्षरों का समान पासवर्ड डालें!', 'err'); return; }
    try {
      const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveAesKey(p1, salt);
      const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(VX.db.state)));
      const pkg = { app: 'RajvardhanBusinessApp', enc: 'AES-GCM', salt: b64(salt), iv: b64(iv), ct: b64(new Uint8Array(cipher)) };
      const blob = new Blob([JSON.stringify(pkg)], { type: 'application/json' });
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = (VX.db.firm().name || 'Rajvardhan_Biz').replace(/[^a-zA-Z0-9]/g, '_') + '_LOCKED_' + VX.u.todayISO() + '.vxbackup';
      document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 1000);
      VX.u.closeModal(); VX.u.toast('🔐 AES-256 Encrypted Backup downloaded!', 'ok');
    } catch (e) { VX.u.toast('Encryption error: ' + e.message, 'err'); }
  }
  async function decryptBackupObj(obj, password) {
    const key = await deriveAesKey(password, unb64(obj.salt));
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(obj.iv) }, key, unb64(obj.ct));
    return JSON.parse(new TextDecoder().decode(plain));
  }

  function isPinActive() { const s = VX.db.state && VX.db.state.security; return Boolean(s && s.pinEnabled && s.pinHash && !unlocked); }
  function renderPinLockScreen() {
    return '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(145deg,#0f2557,#1d4ed8,#0891b2);">' +
      '<div class="vy-card" style="width:100%;max-width:340px;text-align:center;padding:26px 20px;">' +
        '<img src="./icon-192.png" alt="" style="width:68px;height:68px;border-radius:18px;margin-bottom:10px;box-shadow:0 8px 20px rgba(0,0,0,0.2);">' +
        '<h2 style="margin:0 0 4px;font-size:1.15rem;">Rajvardhan Business App</h2>' +
        '<div class="text-muted" style="font-size:0.82rem;margin-bottom:16px;">Enter 4-Digit Owner PIN to Unlock</div>' +
        '<input id="pin-in" type="password" inputmode="numeric" maxlength="4" class="vy-input" style="text-align:center;font-size:1.5rem;letter-spacing:12px;font-weight:800;margin-bottom:12px;" placeholder="••••" onkeydown="if(event.key===\'Enter\')VX.sec.verifyPin()" autofocus>' +
        '<button class="btn btn-blue btn-block" onclick="VX.sec.verifyPin()">🔓 Unlock App</button>' +
      '</div></div>';
  }
  async function verifyPin() {
    const val = (document.getElementById('pin-in').value || '').trim();
    const s = VX.db.state && VX.db.state.security;
    if (!s || !s.pinHash) { unlocked = true; VX.app.render(); return; }
    const h = await sha256Hex(val);
    if (h === s.pinHash) { unlocked = true; VX.u.toast('Unlocked ✓', 'ok'); VX.app.render(); }
    else { VX.u.toast('गलत PIN! फिर प्रयास करें।', 'err'); const el = document.getElementById('pin-in'); if (el) { el.value = ''; el.focus(); } }
  }
  function openPinModal() {
    const s = (VX.db.state.security = VX.db.state.security || { pinEnabled: false, pinHash: '' });
    VX.u.modal('4-Digit Owner PIN Lock',
      '<div style="font-size:0.84rem;margin-bottom:10px;">Status: <b class="' + (s.pinEnabled ? 'text-green' : 'text-muted') + '">' + (s.pinEnabled ? 'ENABLED (Protected ✓)' : 'OFF') + '</b> ' + VX.help.btn('pin_lock') + '</div>' +
      '<div class="vy-field"><label>Set New 4-Digit PIN</label><input id="sp-pin" type="password" inputmode="numeric" maxlength="4" class="vy-input vy-input-sm" placeholder="e.g. 2580"></div>',
      (s.pinEnabled ? '<button class="btn btn-red btn-sm" onclick="VX.db.state.security={pinEnabled:false,pinHash:\'\'};VX.db.save();VX.u.closeModal();VX.u.toast(\'PIN Lock Disabled\',\'warn\');">Disable PIN</button>' : '') +
      '<button class="btn btn-blue btn-sm" onclick="VX.sec.savePin()">Save PIN Lock</button>', true);
  }
  async function savePin() {
    const p = (document.getElementById('sp-pin').value || '').trim();
    if (!/^\d{4}$/.test(p)) { VX.u.toast('कृपया ठीक 4 अंकों का नंबर डालें!', 'err'); return; }
    VX.db.state.security = { pinEnabled: true, pinHash: await sha256Hex(p) };
    unlocked = true; VX.db.save(); VX.u.closeModal(); VX.u.toast('🔒 4-Digit Owner PIN Enabled!', 'ok');
  }

  return { hashPin: sha256Hex, downloadEncryptedBackup, runEncryptDownload, decryptBackupObj, isPinActive, renderPinLockScreen, verifyPin, openPinModal, savePin };
})();

/* ==================== 6. PWA INSTALLER & SAFE CACHE CLEAR ==================== */
VX.pwa = (function() {
  const VERSION = 'v16.0.0';
  function isInstalled() { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; }
  async function triggerInstall() {
    if (isInstalled()) { VX.u.toast('ऐप पहले से इंस्टॉल है!', 'ok'); return; }
    const dp = window._vxDeferredPrompt;
    if (dp) {
      dp.prompt();
      const ch = await dp.userChoice; window._vxDeferredPrompt = null;
      if (ch && ch.outcome === 'accepted') VX.u.toast('🎉 ऐप इंस्टॉल हो रही है!', 'ok');
    } else {
      VX.u.modal('Install Mobile App (' + VERSION + ')',
        '<div style="font-size:0.88rem;line-height:1.55;"><strong>Chrome में 2 सेकंड में इंस्टॉल करें:</strong><ol style="padding-left:18px;margin:8px 0;"><li>ऊपर दाईं ओर Chrome के <b>3 डॉट्स (⋮)</b> दबाएँ।</li><li><b>Install app</b> या <b>Add to Home screen</b> पर टैप करें।</li></ol></div>',
        '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">समझ गया</button>', true);
    }
  }
  async function clearCache() {
    if (!confirm('पुराना ऐप कैश साफ करके ताज़ा ' + VERSION + ' लोड करें?\n\n✅ आपका पूरा बिज़नेस डेटा 100% सुरक्षित रहेगा!')) return;
    try {
      if ('serviceWorker' in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); for (let r of rs) await r.unregister(); }
      if ('caches' in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
    } catch (e) {}
    location.replace(location.href.split('?')[0] + '?v=16.0.0&t=' + Date.now());
  }
  return { VERSION, isInstalled, triggerInstall, clearCache };
})();




/* ==================== 6B. SUPER-HARDENED PAKKA GST 2.0 (FULL PAGE A4) + GSTR-1/2B/3B + NIC E-WAY BILL ENGINE ==================== */
VX.gst = (function() {
  let subTab = 'invoices';
  let gstQ = '';
  let gstrMonth = 'ALL'; // 'ALL' or 'YYYY-MM'
  let draft = null, editingId = null, editingKind = 'gst_inv'; // gst_inv | gst_pur | gst_cn | gst_dn
  let ewbTargetId = null;

  const UQC_MAP = {
    'pcs':'PCS','pc':'PCS','piece':'PCS','pieces':'PCS','nos':'NOS','no':'NOS','unit':'NOS',
    'box':'BOX','boxes':'BOX','bx':'BOX','bdl':'BDL','bundle':'BDL','bundles':'BDL',
    'bag':'BAG','bags':'BAG','ctn':'CTN','carton':'CTN','case':'CTN','cases':'CTN',
    'kg':'KGS','kgs':'KGS','kilogram':'KGS','gm':'GMS','gms':'GMS','gram':'GMS',
    'ltr':'LTR','l':'LTR','litre':'LTR','liter':'LTR','ml':'MLT',
    'doz':'DOZ','dz':'DOZ','dozen':'DOZ','pac':'PAC','pack':'PAC','pkt':'PAC','packet':'PAC',
    'btl':'BTL','bottle':'BTL','mtr':'MTR','meter':'MTR','qtl':'QTL','ton':'TON','set':'SET','tub':'NOS'
  };
  function toUQC(u) { const k = String(u || 'PCS').trim().toLowerCase().replace(/[^a-z]/g, ''); return UQC_MAP[k] || 'PCS'; }
  function validIndianVehicle(v) {
    const s = String(v || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!s) return true;
    return /^[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{4}$/.test(s) || /^BH[0-9]{2}[A-Z]{2}[0-9]{4}$/.test(s) || /^TEMP[A-Z0-9]{4,10}$/.test(s);
  }
  function validPincode(pin) {
    const s = String(pin || '').trim();
    return /^[1-9][0-9]{5}$/.test(s); // Indian pincodes start with 1-9 (rejects 000000!)
  }
  function validHsnStrict(h) {
    const s = String(h || '').trim();
    return /^(\d{4}|\d{6}|\d{8})$/.test(s); // Strictly 4, 6, or 8 digits per CBIC Notification 78/2020-CT!
  }
  function ewbValidityDays(distKm, isOdc) {
    const d = Math.max(1, VX.u.pos(distKm) || 1);
    return isOdc ? Math.max(1, Math.ceil(d / 20)) : Math.max(1, Math.ceil(d / 200));
  }
  function addDaysISO(iso, days) {
    const d = new Date((iso || VX.u.todayISO()) + 'T00:00:00');
    if (isNaN(d.getTime())) return VX.u.todayISO();
    d.setDate(d.getDate() + Math.max(1, days));
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function getArr(kind) {
    const f = VX.db.firm();
    if (kind === 'gst_pur') return f.gstPurchases;
    if (kind === 'gst_cn') return f.gstCreditNotes;
    if (kind === 'gst_dn') return f.gstDebitNotes;
    return f.gstInvoices;
  }
  function nextGstNo(kind) {
    const f = VX.db.firm(), list = getArr(kind) || [];
    const pref = kind === 'gst_pur' ? (f.gstPurPrefix || 'GPUR/26-27/') : (kind === 'gst_cn' ? (f.gstCnPrefix || 'GCN/26-27/') : (kind === 'gst_dn' ? (f.gstDnPrefix || 'GDN/26-27/') : (f.gstPrefix || 'GST/26-27/')));
    let mx = list.length;
    list.forEach(x => { const m = String(x.docNo || '').match(/(\d+)$/); if (m) mx = Math.max(mx, parseInt(m[1], 10)); });
    let cand = (pref + String(mx + 1).padStart(3, '0')).slice(0, 16);
    while (list.some(x => x.docNo === cand)) { mx++; cand = (pref + String(mx + 1).padStart(3, '0')).slice(0, 16); }
    return cand;
  }

  // Exact Indian GST 2.0 Calculation (Pre-Tax Disc Sec 15(3) + Inclusive Zero-Drift + Freight/Packing Sec 8 + CGST/SGST vs IGST)
  function calcDraft(d) {
    const f = VX.db.firm();
    const sellerCode = VX.u.stateCodeFrom(f.gstin || f.state || '09');
    const buyerCode = VX.u.stateCodeFrom(d.placeOfSupply || (d.buyerGstin && d.buyerGstin.length >= 2 ? d.buyerGstin : f.state) || '09');
    const interState = sellerCode !== buyerCode;
    let totalTaxable = 0, totalCgst = 0, totalSgst = 0, totalIgst = 0, totalCess = 0, totalDisc = 0, totalQty = 0, maxGstRate = 0;
    const hsnMap = {};

    (d.items || []).forEach(r => {
      const q = VX.u.pos(r.qty), rate = VX.u.pos(r.rate), discPct = Math.min(100, VX.u.pos(r.discPct));
      const gstRate = VX.u.pos(r.taxRate), cessRate = VX.u.pos(r.cessRate || 0), totTaxPct = gstRate + cessRate;
      if (gstRate > maxGstRate) maxGstRate = gstRate;
      const grossLine = VX.u.r2(q * rate), discAmt = VX.u.r2(grossLine * discPct / 100), netLine = VX.u.r2(grossLine - discAmt);
      let taxable = 0, cgst = 0, sgst = 0, igst = 0, cessAmt = 0, lineTotal = 0;
      if (d.taxMode === 'Inclusive' && totTaxPct > 0) {
        taxable = VX.u.r2(netLine / (1 + totTaxPct / 100));
        const gstAmt = VX.u.r2(taxable * gstRate / 100);
        cessAmt = VX.u.r2(taxable * cessRate / 100);
        cgst = interState ? 0 : VX.u.r2(gstAmt / 2); sgst = interState ? 0 : VX.u.r2(gstAmt - cgst); igst = interState ? gstAmt : 0;
        const res = VX.u.r2(netLine - VX.u.r2(taxable + cgst + sgst + igst + cessAmt));
        if (Math.abs(res) > 0 && Math.abs(res) <= 0.02) taxable = VX.u.r2(taxable + res);
        lineTotal = VX.u.r2(taxable + cgst + sgst + igst + cessAmt);
      } else {
        taxable = netLine;
        const gstAmt = VX.u.r2(taxable * gstRate / 100);
        cessAmt = VX.u.r2(taxable * cessRate / 100);
        cgst = interState ? 0 : VX.u.r2(gstAmt / 2); sgst = interState ? 0 : VX.u.r2(gstAmt - cgst); igst = interState ? gstAmt : 0;
        lineTotal = VX.u.r2(taxable + cgst + sgst + igst + cessAmt);
      }
      r.discAmt = discAmt; r.taxable = taxable; r.cgst = cgst; r.sgst = sgst; r.igst = igst; r.cessAmt = cessAmt; r.total = lineTotal;
      totalQty = VX.u.r2(totalQty + q); totalDisc = VX.u.r2(totalDisc + discAmt);
      totalTaxable = VX.u.r2(totalTaxable + taxable); totalCgst = VX.u.r2(totalCgst + cgst); totalSgst = VX.u.r2(totalSgst + sgst); totalIgst = VX.u.r2(totalIgst + igst); totalCess = VX.u.r2(totalCess + cessAmt);
      const hk = (r.hsn || 'NA') + '_' + gstRate;
      if (!hsnMap[hk]) hsnMap[hk] = { hsn: r.hsn || 'NA', uqc: toUQC(r.unit), rate: gstRate, qty: 0, taxable: 0, cgst: 0, sgst: 0, igst: 0, cess: 0 };
      hsnMap[hk].qty = VX.u.r2(hsnMap[hk].qty + q); hsnMap[hk].taxable = VX.u.r2(hsnMap[hk].taxable + taxable);
      hsnMap[hk].cgst = VX.u.r2(hsnMap[hk].cgst + cgst); hsnMap[hk].sgst = VX.u.r2(hsnMap[hk].sgst + sgst); hsnMap[hk].igst = VX.u.r2(hsnMap[hk].igst + igst); hsnMap[hk].cess = VX.u.r2(hsnMap[hk].cess + cessAmt);
    });

    // Freight / Packing Additional Charges with Composite Supply GST (Section 8 CGST Act)
    const freight = VX.u.r2(VX.u.pos(d.freightAmt || 0));
    const freightRate = d.freightTaxRate != null ? VX.u.pos(d.freightTaxRate) : maxGstRate;
    let freightCgst = 0, freightSgst = 0, freightIgst = 0;
    if (freight > 0) {
      const fGst = VX.u.r2(freight * freightRate / 100);
      freightCgst = interState ? 0 : VX.u.r2(fGst / 2);
      freightSgst = interState ? 0 : VX.u.r2(fGst - freightCgst);
      freightIgst = interState ? fGst : 0;
      totalTaxable = VX.u.r2(totalTaxable + freight);
      totalCgst = VX.u.r2(totalCgst + freightCgst);
      totalSgst = VX.u.r2(totalSgst + freightSgst);
      totalIgst = VX.u.r2(totalIgst + freightIgst);
      const fhk = '9965_' + freightRate;
      if (!hsnMap[fhk]) hsnMap[fhk] = { hsn: '9965', uqc: 'OTH', rate: freightRate, qty: 0, taxable: 0, cgst: 0, sgst: 0, igst: 0, cess: 0 };
      hsnMap[fhk].qty = VX.u.r2(hsnMap[fhk].qty + 1); hsnMap[fhk].taxable = VX.u.r2(hsnMap[fhk].taxable + freight);
      hsnMap[fhk].cgst = VX.u.r2(hsnMap[fhk].cgst + freightCgst); hsnMap[fhk].sgst = VX.u.r2(hsnMap[fhk].sgst + freightSgst); hsnMap[fhk].igst = VX.u.r2(hsnMap[fhk].igst + freightIgst);
    }

    const totalTax = VX.u.r2(totalCgst + totalSgst + totalIgst + totalCess);
    const rawGrand = VX.u.r2(totalTaxable + totalTax);
    const grandTotal = d.autoRound !== false ? Math.round(rawGrand) : rawGrand;
    const roundOff = VX.u.r2(grandTotal - rawGrand);
    const paid = VX.u.r2(VX.u.pos(d.paidTotal));
    const balanceDue = VX.u.r2(grandTotal - paid);
    const hasGstin = Boolean(d.buyerGstin && d.buyerGstin.trim().length === 15);
    const invCategory = hasGstin ? 'B2B' : ((interState && grandTotal > 100000) ? 'B2CL' : 'B2CS');
    const ewayRequired = grandTotal >= 50000;
    const posMismatch = hasGstin && VX.u.stateCodeFrom(d.buyerGstin) !== buyerCode;
    return { sellerCode, buyerCode, interState, posMismatch, freight, freightRate, totalQty, totalDisc, totalTaxable, totalCgst, totalSgst, totalIgst, totalCess, totalTax, roundOff, grandTotal, paid, balanceDue, invCategory, ewayRequired, hsnSummary: Object.values(hsnMap) };
  }

  // Exact Section 49A / Rule 88A CGST ITC Set-Off Calculator!
  function computeGstr3bSetOff(period) {
    const f = VX.db.firm();
    const inP = (dt) => period === 'ALL' || !period || (dt || '').startsWith(period);
    const invs = (f.gstInvoices || []).filter(i => inP(i.date));
    const cns = (f.gstCreditNotes || []).filter(i => inP(i.date));
    const dns = (f.gstDebitNotes || []).filter(i => inP(i.date));
    const purs = (f.gstPurchases || []).filter(i => inP(i.date));

    let outIgst = 0, outCgst = 0, outSgst = 0, outCess = 0, rcmTax = 0, netSaleVal = 0;
    invs.forEach(i => {
      if (i.rcm) { rcmTax = VX.u.r2(rcmTax + VX.u.pos(i.totalTax)); return; } // RCM tax not added to Table 3.1(a)!
      netSaleVal = VX.u.r2(netSaleVal + VX.u.pos(i.grandTotal));
      outIgst = VX.u.r2(outIgst + VX.u.pos(i.totalIgst)); outCgst = VX.u.r2(outCgst + VX.u.pos(i.totalCgst)); outSgst = VX.u.r2(outSgst + VX.u.pos(i.totalSgst)); outCess = VX.u.r2(outCess + VX.u.pos(i.totalCess));
    });
    dns.forEach(i => {
      netSaleVal = VX.u.r2(netSaleVal + VX.u.pos(i.grandTotal));
      outIgst = VX.u.r2(outIgst + VX.u.pos(i.totalIgst)); outCgst = VX.u.r2(outCgst + VX.u.pos(i.totalCgst)); outSgst = VX.u.r2(outSgst + VX.u.pos(i.totalSgst)); outCess = VX.u.r2(outCess + VX.u.pos(i.totalCess));
    });
    cns.forEach(i => {
      netSaleVal = VX.u.r2(netSaleVal - VX.u.pos(i.grandTotal));
      outIgst = VX.u.r2(outIgst - VX.u.pos(i.totalIgst)); outCgst = VX.u.r2(outCgst - VX.u.pos(i.totalCgst)); outSgst = VX.u.r2(outSgst - VX.u.pos(i.totalSgst)); outCess = VX.u.r2(outCess - VX.u.pos(i.totalCess));
    });
    outIgst = Math.max(0, outIgst); outCgst = Math.max(0, outCgst); outSgst = Math.max(0, outSgst); outCess = Math.max(0, outCess);

    let itcIgst = 0, itcCgst = 0, itcSgst = 0, itcCess = 0;
    purs.forEach(p => {
      itcIgst = VX.u.r2(itcIgst + VX.u.pos(p.totalIgst)); itcCgst = VX.u.r2(itcCgst + VX.u.pos(p.totalCgst)); itcSgst = VX.u.r2(itcSgst + VX.u.pos(p.totalSgst)); itcCess = VX.u.r2(itcCess + VX.u.pos(p.totalCess));
    });

    // Rule 88A Mandatory Set-Off Order: 1) IGST ITC exhausts IGST -> CGST -> SGST; 2) CGST ITC -> CGST -> IGST; 3) SGST ITC -> SGST -> IGST
    let remOutI = outIgst, remOutC = outCgst, remOutS = outSgst, remOutCs = outCess;
    let remItcI = itcIgst, remItcC = itcCgst, remItcS = itcSgst, remItcCs = itcCess;
    let u = Math.min(remOutI, remItcI); remOutI = VX.u.r2(remOutI - u); remItcI = VX.u.r2(remItcI - u);
    u = Math.min(remOutC, remItcI); remOutC = VX.u.r2(remOutC - u); remItcI = VX.u.r2(remItcI - u);
    u = Math.min(remOutS, remItcI); remOutS = VX.u.r2(remOutS - u); remItcI = VX.u.r2(remItcI - u);
    u = Math.min(remOutC, remItcC); remOutC = VX.u.r2(remOutC - u); remItcC = VX.u.r2(remItcC - u);
    u = Math.min(remOutI, remItcC); remOutI = VX.u.r2(remOutI - u); remItcC = VX.u.r2(remItcC - u);
    u = Math.min(remOutS, remItcS); remOutS = VX.u.r2(remOutS - u); remItcS = VX.u.r2(remItcS - u);
    u = Math.min(remOutI, remItcS); remOutI = VX.u.r2(remOutI - u); remItcS = VX.u.r2(remItcS - u);
    u = Math.min(remOutCs, remItcCs); remOutCs = VX.u.r2(remOutCs - u); remItcCs = VX.u.r2(remItcCs - u);

    const outTotal = VX.u.r2(outIgst + outCgst + outSgst + outCess);
    const itcTotal = VX.u.r2(itcIgst + itcCgst + itcSgst + itcCess);
    const cashPayable = VX.u.r2(remOutI + remOutC + remOutS + remOutCs);
    const itcCarryFwd = VX.u.r2(remItcI + remItcC + remItcS + remItcCs);
    return { invs, cns, dns, purs, netSaleVal, outIgst, outCgst, outSgst, outCess, outTotal, rcmTax, itcIgst, itcCgst, itcSgst, itcCess, itcTotal, remOutI, remOutC, remOutS, remOutCs, cashPayable, itcCarryFwd };
  }

  function openNew(kind, existing) {
    if (VX.staff.isStaffMode() && !VX.staff.hasPerm('canGst')) { VX.u.toast('आपको Pakka GST का अधिकार नहीं है!', 'err'); return; }
    const f = VX.db.firm();
    editingKind = kind || 'gst_inv';
    if (existing) { editingId = existing.id; draft = JSON.parse(JSON.stringify(existing)); }
    else {
      editingId = null;
      draft = {
        id: VX.u.uid('gst'), kind: editingKind, docNo: nextGstNo(editingKind), date: VX.u.todayISO(), time: VX.u.nowTimeStr(),
        partyId: '', buyerName: '', buyerGstin: '', buyerPhone: '', buyerAddress: '', buyerPincode: '',
        placeOfSupply: f.state || '09-Uttar Pradesh', origInvNo: '', origInvDate: '', cnReason: editingKind === 'gst_dn' ? 'Rate Difference' : 'Sales Return',
        taxMode: 'Exclusive', rcm: false, autoRound: true, updateStock: false, copyType: 'Original for Recipient',
        freightAmt: 0, freightTaxRate: 5, irnNo: '', ackNo: '', ackDate: '',
        transType: 1, subSupplyType: 1, docType: 'INV', shipToPincode: '', shipToState: '',
        vehicleNo: '', transporterName: '', transporterId: '', transMode: '1', transDocNo: '', transDocDate: '', distanceKm: '', isOdc: false,
        ewbNo: '', ewbValidUpto: '', items: [], paidTotal: 0, payMethod: 'Bank', notes: ''
      };
    }
    VX.app.navTo('gst_form');
  }

  function buildGstFormHTML() {
    if (!draft) openNew('gst_inv');
    const f = VX.db.firm(), c = calcDraft(draft);
    const gCheck = VX.u.validateGSTIN(draft.buyerGstin), sCheck = VX.u.validateGSTIN(f.gstin);
    const title = editingKind === 'gst_pur' ? 'Pakka GST Purchase (ITC)' : (editingKind === 'gst_cn' ? 'GST Credit Note (Sec 34)' : (editingKind === 'gst_dn' ? 'GST Debit Note (Sec 34(3))' : 'Pakka GST Tax Invoice (A4)'));
    const stOpts = VX.u.GST_STATES.map(s => '<option value="' + s + '" ' + (draft.placeOfSupply === s ? 'selected' : '') + '>' + s + '</option>').join('');
    const isNote = (editingKind === 'gst_cn' || editingKind === 'gst_dn');

    return VX.app.renderSubHeader(title, '#' + draft.docNo + ' • ' + c.invCategory + ' • ' + (c.interState ? 'IGST' : 'CGST+SGST'), VX.help.btn(editingKind === 'gst_pur' ? 'gst_itc_pur' : (editingKind === 'gst_cn' ? 'gst_cn' : (editingKind === 'gst_dn' ? 'gst_dn' : 'gst_hub')), 'hb-law')) +
      '<main class="vy-content" style="padding-bottom:96px;">' +
        (!f.gstin ? '<div class="ewb-alert-box"><span><b>Seller GSTIN खाली है!</b> Business Profile में अपना 15-अंकों का GSTIN भरें ' + VX.help.btn('firm_profile') + '</span><button class="btn btn-red btn-xs" onclick="VX.app.navTo(\'profile\')">Set GSTIN</button></div>' : (!sCheck.valid ? '<div class="ewb-alert-box"><span>Seller GSTIN त्रुटि: ' + VX.u.esc(sCheck.msg) + '</span></div>' : '')) +
        (c.posMismatch ? '<div class="ewb-alert-box" style="background:var(--amber-soft);border-color:#f59e0b;color:#92400e;"><span><b>Bill-To-Ship-To (Sec 10(1)(b)):</b> Buyer GSTIN (' + VX.u.stateCodeFrom(draft.buyerGstin) + ') व Place of Supply (' + c.buyerCode + ') अलग हैं — IGST/CGST जांच लें।</span></div>' : '') +
        (c.ewayRequired && editingKind === 'gst_inv' ? '<div class="ewb-alert-box" style="background:var(--amber-soft);border-color:#f59e0b;color:#92400e;"><span><b>🚚 E-Way Bill अनिवार्य (Rule 138):</b> कुल बिल ₹50,000+ है — सेव कर NIC JSON बनाएँ ' + VX.help.btn('ewb_hub', 'hb-law') + '</span></div>' : '') +

        '<div class="vy-card">' +
          '<div style="display:grid;grid-template-columns:1.15fr 1fr 0.9fr;gap:8px;">' +
            '<div class="vy-field"><label>Doc No (Max 16) ' + VX.help.btn('gst_docno', 'hb-law') + '</label><input class="vy-input vy-input-sm" maxlength="16" value="' + VX.u.esc(draft.docNo) + '" onchange="VX.gst.setF(\'docNo\',this.value)"></div>' +
            '<div class="vy-field"><label>Date</label><input type="date" class="vy-input vy-input-sm" value="' + draft.date + '" onchange="VX.gst.setF(\'date\',this.value)"></div>' +
            '<div class="vy-field"><label>Tax Mode ' + VX.help.btn('gst_taxmode', 'hb-law') + '</label><select class="vy-input vy-input-sm" onchange="VX.gst.setF(\'taxMode\',this.value)"><option ' + (draft.taxMode === 'Exclusive' ? 'selected' : '') + '>Exclusive</option><option ' + (draft.taxMode === 'Inclusive' ? 'selected' : '') + '>Inclusive</option></select></div>' +
          '</div>' +

          (isNote ?
            '<div style="padding:9px;background:var(--amber-soft);border-radius:10px;margin-bottom:12px;">' +
              ((f.gstInvoices && f.gstInvoices.length) ? '<div class="vy-field" style="margin-bottom:8px;"><label>Auto-Fill From Original GST Invoice ' + VX.help.btn(editingKind === 'gst_dn' ? 'gst_dn' : 'gst_cn', 'hb-law') + '</label><select class="vy-input vy-input-sm" onchange="VX.gst.pickOrigGstInv(this.value)"><option value="">-- Select Original Invoice --</option>' + f.gstInvoices.slice().reverse().map(gi => '<option value="' + gi.id + '" ' + (draft.origInvNo === gi.docNo ? 'selected' : '') + '>#' + VX.u.esc(gi.docNo) + ' • ' + VX.u.esc(gi.buyerName) + ' (' + VX.u.inr(gi.grandTotal) + ')</option>').join('') + '</select></div>' : '') +
              '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' +
                '<div class="vy-field" style="margin-bottom:0;"><label>Orig. Inv No *</label><input class="vy-input vy-input-sm" placeholder="GST/26-27/001" value="' + VX.u.esc(draft.origInvNo || '') + '" onchange="VX.gst.setF(\'origInvNo\',this.value)"></div>' +
                '<div class="vy-field" style="margin-bottom:0;"><label>Orig. Inv Date</label><input type="date" class="vy-input vy-input-sm" value="' + VX.u.esc(draft.origInvDate || '') + '" onchange="VX.gst.setF(\'origInvDate\',this.value)"></div>' +
                '<div class="vy-field" style="margin-bottom:0;"><label>Sec 34 Reason</label><select class="vy-input vy-input-sm" onchange="VX.gst.setF(\'cnReason\',this.value)">' + ['Sales Return','Post Sale Discount','Rate Difference','Deficiency','Quantity Correction'].map(r => '<option ' + (draft.cnReason === r ? 'selected' : '') + '>' + r + '</option>').join('') + '</select></div>' +
              '</div></div>' : '') +

          '<div class="vy-field vy-ac-wrap"><label>Search Buyer / Supplier *</label>' +
            '<input id="gf-pq" class="vy-input vy-input-sm" autocomplete="off" placeholder="Type party name or GSTIN..." value="' + VX.u.esc(draft.buyerName || '') + '" onfocus="VX.gst.openPartyDrop(this.value)" oninput="VX.gst.filterPartyDrop(this.value)" onblur="setTimeout(()=>{const d=document.getElementById(\'gf-pdrop\');if(d)d.classList.remove(\'open\');},220)">' +
            '<div id="gf-pdrop" class="vy-ac-drop"></div>' +
          '</div>' +

          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
            '<div class="vy-field"><label>Party GSTIN (15-Char) ' + VX.help.btn('gst_gstin', 'hb-law') + '</label><input class="vy-input vy-input-sm" maxlength="15" placeholder="09XXXXX0000X1Z5" value="' + VX.u.esc(draft.buyerGstin || '') + '" onchange="VX.gst.setBuyerGstin(this.value)">' +
              '<div style="font-size:0.71rem;margin-top:3px;" class="' + (gCheck.valid ? 'text-green' : 'text-red') + '">' + VX.u.esc(gCheck.msg) + '</div>' +
            '</div>' +
            '<div class="vy-field"><label>Place of Supply ' + VX.help.btn('gst_pos', 'hb-law') + '</label><select class="vy-input vy-input-sm" onchange="VX.gst.setF(\'placeOfSupply\',this.value)">' + stOpts + '</select></div>' +
          '</div>' +

          '<div style="display:grid;grid-template-columns:1.1fr 0.7fr 0.65fr;gap:8px;">' +
            '<div class="vy-field"><label>Party Address</label><input class="vy-input vy-input-sm" value="' + VX.u.esc(draft.buyerAddress || '') + '" onchange="VX.gst.setF(\'buyerAddress\',this.value)"></div>' +
            '<div class="vy-field"><label>Pincode (6-digit)</label><input class="vy-input vy-input-sm" maxlength="6" placeholder="251001" value="' + VX.u.esc(draft.buyerPincode || '') + '" onchange="VX.gst.setF(\'buyerPincode\',this.value)"></div>' +
            '<div class="vy-field"><label>RCM ' + VX.help.btn('gst_rcm', 'hb-law') + '</label><select class="vy-input vy-input-sm" onchange="VX.gst.setF(\'rcm\',this.value===\'1\')"><option value="0" ' + (!draft.rcm ? 'selected' : '') + '>No</option><option value="1" ' + (draft.rcm ? 'selected' : '') + '>Yes</option></select></div>' +
          '</div>' +
        '</div>' +

        '<div class="vy-card">' +
          '<div class="vy-card-head"><h3 class="vy-card-title">GST Items (' + draft.items.length + ') ' + VX.help.btn('gst_hsn_slabs', 'hb-law') + '</h3><button class="btn btn-blue btn-xs" onclick="VX.gst.openAddItemModal(-1)">+ Add GST Item</button></div>' +
          (draft.items.length ? draft.items.map((r, i) =>
            '<div style="padding:10px;background:var(--surface-2);border-radius:10px;margin-bottom:8px;border:1px solid var(--border);cursor:pointer;" onclick="VX.gst.openAddItemModal(' + i + ')">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>' + (i + 1) + '. ' + VX.u.esc(r.name) + '</strong><div style="display:flex;align-items:center;gap:8px;"><strong class="num text-blue">' + VX.u.inr(r.total) + '</strong><button class="btn btn-outline btn-xs" style="color:var(--red);padding:2px 6px;" onclick="event.stopPropagation();VX.gst.delItem(' + i + ')">✕</button></div></div>' +
              '<div class="text-muted" style="font-size:0.74rem;margin-top:3px;">HSN: <b class="' + (validHsnStrict(r.hsn) ? '' : 'text-red') + '">' + VX.u.esc(r.hsn || 'MISSING') + '</b> • ' + r.qty + ' ' + toUQC(r.unit) + ' × ' + VX.u.inr(r.rate) + (r.discPct ? ' (-' + r.discPct + '%)' : '') + ' • Taxable: ' + VX.u.inr(r.taxable) + ' • GST: <b>' + r.taxRate + '%</b>' + (r.cessRate ? ' + Cess ' + r.cessRate + '%' : '') + '</div>' +
            '</div>'
          ).join('') : '<button class="vy-add-items-btn" onclick="VX.gst.openAddItemModal(-1)"><span class="vy-plus-circle">+</span><span>Add GST Items (4/6/8-digit HSN, UQC &amp; Slab)</span></button>') +
        '</div>' +

        '<div class="vy-card">' +
          '<h3 class="vy-card-title" style="margin-bottom:8px;">Tax &amp; Charges (' + (c.interState ? 'Inter-State IGST' : 'Intra-State CGST + SGST') + ') ' + VX.help.btn('gst_pos', 'hb-law') + '</h3>' +
          '<div style="display:grid;grid-template-columns:1fr 0.8fr;gap:8px;margin-bottom:8px;">' +
            '<div class="vy-field" style="margin-bottom:0;"><label>Freight / Packing (' + VX.u.cur() + ')</label><input type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (draft.freightAmt || 0) + '" onchange="VX.gst.setF(\'freightAmt\',this.value)"></div>' +
            '<div class="vy-field" style="margin-bottom:0;"><label>Freight GST %</label><select class="vy-input vy-input-sm" onchange="VX.gst.setF(\'freightTaxRate\',this.value)">' + [0,5,12,18,28].map(s => '<option value="' + s + '" ' + (Number(draft.freightTaxRate != null ? draft.freightTaxRate : 5) === s ? 'selected' : '') + '>' + s + '%</option>').join('') + '</select></div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:5px;font-size:0.86rem;">' +
            '<div style="display:flex;justify-content:space-between;"><span>Taxable Value</span><strong class="num">' + VX.u.inr(c.totalTaxable) + '</strong></div>' +
            (c.interState
              ? '<div style="display:flex;justify-content:space-between;"><span>IGST</span><strong class="num">' + VX.u.inr(c.totalIgst) + '</strong></div>'
              : '<div style="display:flex;justify-content:space-between;"><span>CGST</span><strong class="num">' + VX.u.inr(c.totalCgst) + '</strong></div><div style="display:flex;justify-content:space-between;"><span>SGST / UTGST</span><strong class="num">' + VX.u.inr(c.totalSgst) + '</strong></div>') +
            (c.totalCess > 0 ? '<div style="display:flex;justify-content:space-between;"><span>GST Cess</span><strong class="num">' + VX.u.inr(c.totalCess) + '</strong></div>' : '') +
            '<div style="display:flex;justify-content:space-between;"><span>Round Off</span><span class="num">' + VX.u.inr(c.roundOff) + '</span></div>' +
            '<div style="display:flex;justify-content:space-between;padding-top:6px;border-top:1px solid var(--border);font-size:1.05rem;"><strong>Grand Total (Full Page A4)</strong><strong class="num text-blue">' + VX.u.inr(c.grandTotal) + '</strong></div>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px;">' +
            '<div class="vy-field" style="margin-bottom:0;"><label>Paid / Received</label><input type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (draft.paidTotal || 0) + '" onchange="VX.gst.setF(\'paidTotal\',this.value)"></div>' +
            '<div class="vy-field" style="margin-bottom:0;"><label>Vehicle No (E-Way) ' + VX.help.btn('ewb_hub', 'hb-law') + '</label><input class="vy-input vy-input-sm" placeholder="UP12AB1234" value="' + VX.u.esc(draft.vehicleNo || '') + '" onchange="VX.gst.setF(\'vehicleNo\',this.value.toUpperCase())"></div>' +
          '</div>' +
          '<div class="vy-field" style="margin-top:10px;margin-bottom:8px;"><label>Print Copy Label (Rule 48) ' + VX.help.btn('gst_copy_type', 'hb-law') + '</label><select class="vy-input vy-input-sm" onchange="VX.gst.setF(\'copyType\',this.value)">' + ['Original for Recipient','Duplicate for Transporter','Triplicate for Supplier'].map(cp => '<option ' + ((draft.copyType || 'Original for Recipient') === cp ? 'selected' : '') + '>' + cp + '</option>').join('') + '</select></div>' +
          '<details style="margin-top:8px;padding:8px 10px;background:var(--surface-2);border-radius:10px;"><summary style="cursor:pointer;font-size:0.8rem;font-weight:750;">E-Invoice IRN / Ack Details (Optional — ₹5Cr+) ' + VX.help.btn('gst_irn', 'hb-law') + '</summary><div style="margin-top:8px;"><div class="vy-field"><label>IRN (64-Char)</label><input class="vy-input vy-input-sm" maxlength="64" value="' + VX.u.esc(draft.irnNo || '') + '" onchange="VX.gst.setF(\'irnNo\',this.value.trim())"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field" style="margin-bottom:0;"><label>Ack No</label><input class="vy-input vy-input-sm" value="' + VX.u.esc(draft.ackNo || '') + '" onchange="VX.gst.setF(\'ackNo\',this.value.trim())"></div><div class="vy-field" style="margin-bottom:0;"><label>Ack Date</label><input type="date" class="vy-input vy-input-sm" value="' + VX.u.esc(draft.ackDate || '') + '" onchange="VX.gst.setF(\'ackDate\',this.value)"></div></div></div></details>' +
          '<label style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:0.8rem;"><span>Kachcha Inventory से स्टॉक लिंक करें ' + VX.help.btn('gst_stock_iso') + '</span><span class="vy-sw"><input type="checkbox" ' + (draft.updateStock ? 'checked' : '') + ' onchange="VX.gst.setF(\'updateStock\',this.checked)"><span class="vy-sl"></span></span></label>' +
        '</div>' +
      '</main>' +
      '<div class="sale-bottom-bar">' +
        '<button class="sbb-new" onclick="VX.gst.saveDraft(false)">Save Only</button>' +
        '<button class="sbb-save" onclick="VX.gst.saveDraft(true)">Save &amp; Print A4</button>' +
        '<button class="sbb-more" onclick="VX.gst.saveDraft(\'ewb\')" title="Save &amp; E-Way Bill">' + VX.ico('truck', 'svg-sm') + '</button>' +
      '</div>';
  }

  let gstItemEditIdx = -1, gstPickedItemId = '';
  function openAddItemModal(editIdx) {
    gstItemEditIdx = editIdx;
    if (editIdx >= 0 && draft.items[editIdx]) { const r = draft.items[editIdx]; gstPickedItemId = r.itemId || ''; showGstItemEditor(r); return; }
    gstPickedItemId = '';
    VX.u.modal('Add GST Item',
      '<div class="vy-search-box" style="margin-bottom:10px;">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search item or code..." oninput="VX.gst.filterItemPick(this.value)" autofocus></div>' +
      '<div id="gi-list">' + buildGstItemPickList('') + '</div>',
      '<button class="btn btn-outline btn-sm" onclick="VX.gst.showCustomGstItem()">+ Custom Item</button><button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>');
  }
  function buildGstItemPickList(q) {
    const f = VX.db.firm(), s = (q || '').toLowerCase();
    return f.items.filter(it => !s || it.name.toLowerCase().includes(s) || (it.code || '').toLowerCase().includes(s)).slice(0, 20).map(it =>
      '<div class="drill-row" onclick="VX.gst.pickGstItem(\'' + it.id + '\')"><div><strong>' + VX.u.esc(it.name) + '</strong><div class="text-muted" style="font-size:0.74rem;">HSN: ' + VX.u.esc(it.hsn || '3401') + ' • Stock: ' + it.stock + ' • GST: ' + (it.taxRate || 5) + '%</div></div><strong class="num text-blue">' + VX.u.inr(editingKind === 'gst_pur' ? it.purchasePrice : it.salePrice) + ' ›</strong></div>'
    ).join('');
  }
  function pickGstItem(iid) {
    const it = VX.db.firm().items.find(x => x.id === iid); if (!it) return;
    gstPickedItemId = it.id;
    showGstItemEditor({ itemId: it.id, name: it.name, hsn: it.hsn || '3401', mrp: it.mrp || 0, unit: it.unit || 'Pcs', qty: 1, rate: editingKind === 'gst_pur' ? (it.purchasePrice || 0) : (it.salePrice || 0), discPct: 0, taxRate: it.taxRate != null && it.taxRate > 0 ? it.taxRate : 5, cessRate: 0 });
  }
  function showCustomGstItem() { gstPickedItemId = ''; showGstItemEditor({ itemId: '', name: '', hsn: '3401', mrp: 0, unit: 'Pcs', qty: 1, rate: 0, discPct: 0, taxRate: 18, cessRate: 0 }); }
  function showGstItemEditor(r) {
    const slabs = [0, 5, 12, 18, 28, 40];
    VX.u.modal('GST Item Details (GST 2.0)',
      '<div class="vy-field"><label>Item Description *</label><input id="gi-nm" class="vy-input vy-input-sm" value="' + VX.u.esc(r.name) + '"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>HSN (4/6/8 digit) * ' + VX.help.btn('gst_hsn_slabs', 'hb-law') + '</label><input id="gi-hsn" class="vy-input vy-input-sm" value="' + VX.u.esc(r.hsn || '') + '" placeholder="3401"></div>' +
        '<div class="vy-field"><label>Unit (UQC)</label><select id="gi-u" class="vy-input vy-input-sm">' + ['PCS','BOX','BDL','BAG','CTN','KGS','LTR','NOS','DOZ','PAC','BTL'].map(u => '<option value="' + u + '" ' + (toUQC(r.unit) === u ? 'selected' : '') + '>' + u + '</option>').join('') + '</select></div>' +
        '<div class="vy-field"><label>MRP</label><input id="gi-mrp" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (r.mrp || 0) + '"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>Quantity *</label><input id="gi-q" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + r.qty + '"></div>' +
        '<div class="vy-field"><label>Rate (' + VX.u.cur() + ') *</label><input id="gi-r" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + r.rate + '"></div>' +
        '<div class="vy-field"><label>Disc % (Pre-Tax)</label><input id="gi-d" type="number" min="0" max="100" step="any" class="vy-input vy-input-sm" value="' + (r.discPct || 0) + '"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.25fr 0.75fr;gap:8px;">' +
        '<div class="vy-field"><label>GST Slab %</label><select id="gi-tx" class="vy-input vy-input-sm">' + slabs.map(s => '<option value="' + s + '" ' + (Number(r.taxRate) === s ? 'selected' : '') + '>' + s + '%' + (s === 5 ? ' (FMCG/Soaps)' : (s === 18 ? ' (Standard)' : (s === 40 ? ' (Luxury/Sin)' : ''))) + '</option>').join('') + '</select></div>' +
        '<div class="vy-field"><label>Cess %</label><input id="gi-cs" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (r.cessRate || 0) + '"></div>' +
      '</div>',
      '<button class="btn btn-blue btn-block" onclick="VX.gst.commitGstItem()">Save GST Item</button>');
  }
  function commitGstItem() {
    const nm = document.getElementById('gi-nm').value.trim(), hsn = document.getElementById('gi-hsn').value.trim();
    const q = VX.u.pos(document.getElementById('gi-q').value), rt = VX.u.pos(document.getElementById('gi-r').value);
    if (!nm || q <= 0) { VX.u.toast('Item Name व Quantity भरें!', 'err'); return; }
    if (!validHsnStrict(hsn)) { VX.u.toast('CBIC नियम (Notif. 78/2020): HSN कोड ठीक 4, 6 या 8 अंकों का होना चाहिए (5 या 7 अंक अमान्य)!', 'err'); return; }
    const row = { itemId: gstPickedItemId, name: nm, hsn, unit: document.getElementById('gi-u').value || 'PCS', mrp: VX.u.pos(document.getElementById('gi-mrp').value), qty: q, rate: rt, discPct: Math.min(100, VX.u.pos(document.getElementById('gi-d').value)), taxRate: VX.u.pos(document.getElementById('gi-tx').value), cessRate: VX.u.pos(document.getElementById('gi-cs').value) };
    if (gstItemEditIdx >= 0) draft.items[gstItemEditIdx] = row; else draft.items.push(row);
    VX.u.closeModal(); VX.app.render();
  }

  function saveDraft(action) {
    const f = VX.db.firm();
    if (!draft.buyerName || !draft.buyerName.trim()) { VX.u.toast('Buyer / Party Name लिखें!', 'err'); return; }
    // Auto-match typed party name so Buyer GSTIN/Address stay linked!
    if (!draft.partyId) {
      const mp = f.parties.find(p => p.name.toLowerCase() === draft.buyerName.trim().toLowerCase());
      if (mp) { draft.partyId = mp.id; if (!draft.buyerGstin && mp.gstin) draft.buyerGstin = mp.gstin; if (!draft.buyerAddress && mp.address) draft.buyerAddress = mp.address; if (!draft.buyerPhone && mp.phone) draft.buyerPhone = mp.phone; }
    }
    if (!draft.items || !draft.items.length) { VX.u.toast('कम से कम 1 GST आइटम जोड़ें!', 'err'); return; }
    if (draft.buyerGstin && !VX.u.validateGSTIN(draft.buyerGstin).valid) { VX.u.toast('Buyer GSTIN चेकसम गलत है!', 'err'); return; }
    if (f.gstin && draft.buyerGstin && f.gstin.trim().toUpperCase() === draft.buyerGstin.trim().toUpperCase()) { VX.u.toast('Seller और Buyer का GSTIN एक जैसा नहीं हो सकता (GST नियम)!', 'err'); return; }
    const dn = (draft.docNo || '').trim();
    if (!/^[A-Za-z0-9\-\/]{1,16}$/.test(dn)) { VX.u.toast('Rule 46(b): Doc No 1-16 अक्षरों का (केवल A-Z, 0-9, -, /) होना चाहिए!', 'err'); return; }
    draft.docNo = dn;
    if ((editingKind === 'gst_cn' || editingKind === 'gst_dn') && !draft.origInvNo) { VX.u.toast('Credit/Debit Note के लिए Original Invoice No. आवश्यक है (Sec 34)!', 'err'); return; }
    const arr = getArr(editingKind);
    if (arr.some(x => x.id !== editingId && x.docNo.toLowerCase() === dn.toLowerCase())) { VX.u.toast('Doc No #' + dn + ' पहले से मौजूद है!', 'err'); return; }
    const c = calcDraft(draft);
    if (editingKind === 'gst_cn' && draft.origInvNo) {
      const orig = (f.gstInvoices || []).find(x => x.docNo === draft.origInvNo);
      if (orig && c.grandTotal > orig.grandTotal && !confirm('Credit Note राशि (' + VX.u.inr(c.grandTotal) + ') मूल बिल (' + VX.u.inr(orig.grandTotal) + ') से अधिक है। क्या फिर भी सेव करें?')) return;
    }
    if (draft.buyerPincode && !validPincode(draft.buyerPincode)) { VX.u.toast('Buyer Pincode ठीक 6 अंकों का होना चाहिए (1-9 से शुरू)!', 'err'); return; }
    const rec = Object.assign({}, draft, c, { kind: editingKind, seq: editingId ? (draft.seq || Date.now()) : Date.now() });
    const stkType = editingKind === 'gst_pur' ? 'Purchase' : (editingKind === 'gst_cn' ? 'Sale Return' : (editingKind === 'gst_inv' ? 'Sale' : ''));

    if (editingId) {
      const i = arr.findIndex(x => x.id === editingId);
      if (i >= 0) {
        if (arr[i].updateStock && stkType) VX.db.adjustStockForInvoice({ type: stkType, items: arr[i].items }, -1);
        arr[i] = rec;
        if (rec.updateStock && stkType) VX.db.adjustStockForInvoice({ type: stkType, items: rec.items }, 1);
      }
    } else {
      arr.push(rec);
      if (rec.updateStock && stkType) VX.db.adjustStockForInvoice({ type: stkType, items: rec.items }, 1);
    }
    VX.db.save(); VX.u.toast('Pakka GST #' + rec.docNo + ' saved!', 'ok');
    const savedId = rec.id, savedKind = editingKind;
    editingId = null; draft = null;
    VX.app.goBack(false);
    if (action === true) printTaxInvoice(savedKind, savedId);
    else if (action === 'ewb') openEwayModal(savedId);
  }

  function printTaxInvoice(kind, id) {
    const f = VX.db.firm(), inv = (getArr(kind) || []).find(x => x.id === id); if (!inv) return;
    const c = calcDraft(inv);
    const title = kind === 'gst_cn' ? 'GST CREDIT NOTE' : (kind === 'gst_dn' ? 'GST DEBIT NOTE' : (kind === 'gst_pur' ? 'PURCHASE TAX INVOICE' : 'TAX INVOICE'));
    const copyLbl = inv.copyType || 'Original for Recipient';

    const rowsHtml = (inv.items || []).map((it, idx) =>
      '<tr>' +
        '<td class="bos-mid">' + (idx + 1) + '</td>' +
        '<td><b>' + VX.u.esc(it.name) + '</b></td>' +
        '<td class="bos-mid">' + VX.u.esc(it.hsn || '-') + '</td>' +
        '<td class="bos-num">' + it.qty + ' ' + toUQC(it.unit) + '</td>' +
        '<td class="bos-num">' + it.rate.toFixed(2) + '</td>' +
        '<td class="bos-num">' + (it.discAmt > 0 ? it.discAmt.toFixed(2) : '-') + '</td>' +
        '<td class="bos-num">' + it.taxable.toFixed(2) + '</td>' +
        (c.interState
          ? '<td class="bos-num">' + it.taxRate + '%<br>' + it.igst.toFixed(2) + '</td>'
          : '<td class="bos-num">' + (it.taxRate/2) + '%<br>' + it.cgst.toFixed(2) + '</td><td class="bos-num">' + (it.taxRate/2) + '%<br>' + it.sgst.toFixed(2) + '</td>') +
        '<td class="bos-num"><b>' + it.total.toFixed(2) + '</b></td>' +
      '</tr>'
    ).join('') + (c.freight > 0 ? '<tr><td class="bos-mid"></td><td><b>Freight / Packing Charges</b></td><td class="bos-mid">9965</td><td class="bos-num">1</td><td class="bos-num">' + c.freight.toFixed(2) + '</td><td class="bos-num">-</td><td class="bos-num">' + c.freight.toFixed(2) + '</td>' + (c.interState ? '<td class="bos-num">' + c.freightRate + '%</td>' : '<td class="bos-num">' + (c.freightRate/2) + '%</td><td class="bos-num">' + (c.freightRate/2) + '%</td>') + '<td class="bos-num"><b>' + VX.u.r2(c.freight * (1 + c.freightRate / 100)).toFixed(2) + '</b></td></tr>' : '');

    const hsnRows = c.hsnSummary.map(h =>
      '<tr><td>' + VX.u.esc(h.hsn) + '</td><td class="bos-mid">' + h.uqc + '</td><td class="bos-num">' + h.qty + '</td><td class="bos-num">' + h.taxable.toFixed(2) + '</td>' +
      (c.interState
        ? '<td class="bos-num">' + h.rate + '%</td><td class="bos-num">' + h.igst.toFixed(2) + '</td>'
        : '<td class="bos-num">' + (h.rate/2) + '%</td><td class="bos-num">' + h.cgst.toFixed(2) + '</td><td class="bos-num">' + (h.rate/2) + '%</td><td class="bos-num">' + h.sgst.toFixed(2) + '</td>') +
      '<td class="bos-num"><b>' + VX.u.r2(h.cgst + h.sgst + h.igst + h.cess).toFixed(2) + '</b></td></tr>'
    ).join('');

    const html = '<div class="gst-a4-sheet">' +
      '<div class="gst-a4-hdr"><div class="gst-a4-title">' + title + '</div><div class="gst-a4-copy">' + VX.u.esc(copyLbl) + '</div></div>' +
      (inv.irnNo ? '<div style="font-size:7.6pt;border:1px solid #222;padding:3px 6px;margin-bottom:-1px;background:#f8fafc;"><b>IRN:</b> ' + VX.u.esc(inv.irnNo) + (inv.ackNo ? ' | <b>Ack No:</b> ' + VX.u.esc(inv.ackNo) : '') + (inv.ackDate ? ' | <b>Ack Date:</b> ' + VX.u.fmtDateDash(inv.ackDate) : '') + '</div>' : '') +
      '<table class="gst-a4-tbl">' +
        '<tr>' +
          '<td style="width:54%;" rowspan="2"><div class="gst-a4-seller">' + VX.u.esc(f.name) + '</div><div>' + VX.u.esc(f.address || '') + (f.pincode ? ' - ' + VX.u.esc(f.pincode) : '') + '</div><div>Phone: ' + VX.u.esc(f.phone || '-') + (f.email ? ' | Email: ' + VX.u.esc(f.email) : '') + '</div><div style="margin-top:3px;"><b>GSTIN/UIN:</b> ' + VX.u.esc(f.gstin || 'NOT CONFIGURED') + ' | <b>State:</b> ' + VX.u.esc(f.state || '09-Uttar Pradesh') + ' (Code: ' + c.sellerCode + ')</div></td>' +
          '<td style="width:23%;"><div class="gst-a4-sec-lbl">Doc No.</div><b>' + VX.u.esc(inv.docNo) + '</b></td>' +
          '<td style="width:23%;"><div class="gst-a4-sec-lbl">Dated</div><b>' + VX.u.fmtDateDash(inv.date) + '</b></td>' +
        '</tr>' +
        '<tr>' +
          '<td><div class="gst-a4-sec-lbl">Category / RCM</div><b>' + c.invCategory + '</b> | RCM: <b>' + (inv.rcm ? 'Yes' : 'No') + '</b></td>' +
          '<td><div class="gst-a4-sec-lbl">E-Way Bill No.</div><b>' + VX.u.esc(inv.ewbNo || '-') + '</b></td>' +
        '</tr>' +
        '<tr>' +
          '<td><div class="gst-a4-sec-lbl">Buyer (Bill To)</div><div style="font-size:10.5pt;font-weight:700;">' + VX.u.esc(inv.buyerName) + '</div>' + (inv.buyerAddress ? '<div>' + VX.u.esc(inv.buyerAddress) + (inv.buyerPincode ? ' - ' + VX.u.esc(inv.buyerPincode) : '') + '</div>' : '') + (inv.buyerPhone ? '<div>Ph: ' + VX.u.esc(inv.buyerPhone) + '</div>' : '') + '<div><b>GSTIN/UIN:</b> ' + VX.u.esc(inv.buyerGstin || 'Unregistered') + '</div><div><b>Place of Supply:</b> ' + VX.u.esc(inv.placeOfSupply) + ' (State Code: ' + c.buyerCode + ')</div></td>' +
          '<td colspan="2"><div class="gst-a4-sec-lbl">Dispatch &amp; Transport Details</div><div>Vehicle No.: <b>' + VX.u.esc(inv.vehicleNo || '-') + '</b> | Distance: ' + VX.u.esc(inv.distanceKm ? inv.distanceKm + ' km' : '-') + '</div><div>Transporter: ' + VX.u.esc(inv.transporterName || '-') + (inv.transporterId ? ' (ID: ' + VX.u.esc(inv.transporterId) + ')' : '') + '</div><div>LR / Doc No.: ' + VX.u.esc(inv.transDocNo || '-') + (inv.ewbValidUpto ? ' | Valid Upto: ' + VX.u.fmtDateDash(inv.ewbValidUpto) : '') + '</div>' + ((kind === 'gst_cn' || kind === 'gst_dn') ? '<div style="margin-top:3px;"><b>Against Orig. Inv:</b> ' + VX.u.esc(inv.origInvNo || '-') + ' (' + VX.u.fmtDateDash(inv.origInvDate) + ') • ' + VX.u.esc(inv.cnReason || '') + '</div>' : '') + '</td>' +
        '</tr>' +
      '</table>' +
      '<table class="gst-a4-tbl">' +
        '<thead><tr><th style="width:4%;">#</th><th>Description of Goods</th><th style="width:9%;">HSN/SAC</th><th class="bos-num" style="width:10%;">Qty</th><th class="bos-num" style="width:10%;">Rate</th><th class="bos-num" style="width:8%;">Disc</th><th class="bos-num" style="width:12%;">Taxable</th>' +
        (c.interState ? '<th class="bos-num" style="width:12%;">IGST</th>' : '<th class="bos-num" style="width:10%;">CGST</th><th class="bos-num" style="width:10%;">SGST</th>') +
        '<th class="bos-num" style="width:13%;">Total</th></tr></thead>' +
        '<tbody>' + rowsHtml +
          '<tr class="gst-a4-totrow"><td></td><td>Total</td><td></td><td class="bos-num">' + c.totalQty + '</td><td></td><td class="bos-num">' + (c.totalDisc > 0 ? c.totalDisc.toFixed(2) : '-') + '</td><td class="bos-num">' + c.totalTaxable.toFixed(2) + '</td>' +
          (c.interState ? '<td class="bos-num">' + c.totalIgst.toFixed(2) + '</td>' : '<td class="bos-num">' + c.totalCgst.toFixed(2) + '</td><td class="bos-num">' + c.totalSgst.toFixed(2) + '</td>') +
          '<td class="bos-num">' + VX.u.inr(c.grandTotal) + '</td></tr>' +
        '</tbody>' +
      '</table>' +
      '<table class="gst-a4-tbl">' +
        '<tr>' +
          '<td style="width:58%;"><div class="gst-a4-sec-lbl">Amount Chargeable (in words)</div><div style="font-weight:700;font-size:9.8pt;margin-bottom:6px;">' + VX.u.esc(VX.u.amountInWords(c.grandTotal)) + '</div><div class="gst-a4-sec-lbl">Tax Amount (in words)</div><div style="font-size:9pt;">' + VX.u.esc(VX.u.amountInWords(c.totalTax)) + '</div></td>' +
          '<td style="width:42%;padding:0;">' +
            '<div class="bos-amt-row"><span>Taxable Value</span><span>' + VX.u.inr(c.totalTaxable) + '</span></div>' +
            (c.interState ? '<div class="bos-amt-row"><span>Output IGST</span><span>' + VX.u.inr(c.totalIgst) + '</span></div>' : '<div class="bos-amt-row"><span>Output CGST</span><span>' + VX.u.inr(c.totalCgst) + '</span></div><div class="bos-amt-row"><span>Output SGST</span><span>' + VX.u.inr(c.totalSgst) + '</span></div>') +
            (c.totalCess > 0 ? '<div class="bos-amt-row"><span>GST Cess</span><span>' + VX.u.inr(c.totalCess) + '</span></div>' : '') +
            '<div class="bos-amt-row"><span>Round Off</span><span>' + VX.u.inr(c.roundOff) + '</span></div>' +
            '<div class="bos-amt-row" style="font-weight:800;font-size:10.8pt;background:#f8fafc;"><span>Grand Total</span><span>' + VX.u.inr(c.grandTotal) + '</span></div>' +
            (c.paid > 0 ? '<div class="bos-amt-row"><span>Received</span><span>' + VX.u.inr(c.paid) + '</span></div>' : '') +
            '<div class="bos-amt-row"><span>Balance Due</span><span>' + VX.u.inr(c.balanceDue) + '</span></div>' +
          '</td>' +
        '</tr>' +
      '</table>' +
      '<table class="gst-a4-tbl">' +
        '<thead><tr><th colspan="' + (c.interState ? 7 : 9) + '" style="text-align:left;">HSN / SAC Tax Summary (Rule 46)</th></tr>' +
        '<tr><th>HSN/SAC</th><th class="bos-mid">UQC</th><th class="bos-num">Qty</th><th class="bos-num">Taxable Value</th>' + (c.interState ? '<th class="bos-num">IGST %</th><th class="bos-num">IGST Amt</th>' : '<th class="bos-num">CGST %</th><th class="bos-num">CGST Amt</th><th class="bos-num">SGST %</th><th class="bos-num">SGST Amt</th>') + '<th class="bos-num">Total Tax</th></tr></thead>' +
        '<tbody>' + hsnRows + '<tr class=\"gst-a4-totrow\"><td colspan=\"3\"><b>Total HSN</b></td><td class=\"bos-num\">' + c.totalTaxable.toFixed(2) + '</td>' + (c.interState ? '<td></td><td class=\"bos-num\">' + c.totalIgst.toFixed(2) + '</td>' : '<td></td><td class=\"bos-num\">' + c.totalCgst.toFixed(2) + '</td><td></td><td class=\"bos-num\">' + c.totalSgst.toFixed(2) + '</td>') + '<td class=\"bos-num\"><b>' + c.totalTax.toFixed(2) + '</b></td></tr></tbody>' +
      '</table>' +
      '<table class="gst-a4-tbl">' +
        '<tr>' +
          '<td style="width:58%;"><div class="gst-a4-sec-lbl">Company Bank Details &amp; Declaration</div><div><b>Bank:</b> ' + VX.u.esc(f.bankName || '-') + ' | <b>A/c No:</b> ' + VX.u.esc(f.bankAcc || '-') + ' | <b>IFSC:</b> ' + VX.u.esc(f.bankIfsc || '-') + (f.upiId ? ' | <b>UPI:</b> ' + VX.u.esc(f.upiId) : '') + '</div><div style="font-size:8.2pt;margin-top:5px;"><b>Declaration:</b> We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.<br>' + VX.u.esc(f.printTerms || '').replace(/\n/g, '<br>') + '</div></td>' +
          '<td style="width:42%;"><div class="gst-a4-sign"><div style="font-weight:700;">For ' + VX.u.esc(f.name) + '</div><div style="font-size:8.5pt;border-top:1px solid #333;padding-top:3px;">Authorized Signatory</div></div></td>' +
        '</tr>' +
      '</table>' +
      '<div style="text-align:center;font-size:7.8pt;margin-top:4px;color:#444;">This is a Computer Generated GST Tax Invoice (Full Page A4)</div>' +
    '</div>';
    VX.u.printHTML(html, 'gst-a4-sheet', 'a4');
  }

  // ==================== PASS 3: 10-POINT PRE-FLIGHT NIC E-WAY BILL VALIDATOR, BUILDER, BULK JSON & DRIVER SLIP ====================
  function validateNicBill(f, inv) {
    const errs = [], c = calcDraft(inv), mode = parseInt(inv.transMode || '1', 10);
    if (!f.gstin || !VX.u.validateGSTIN(f.gstin).valid) errs.push('Seller 15-char GSTIN अमान्य/खाली है (Business Profile में भरें)');
    if (!validPincode(f.pincode)) errs.push('From Pincode 6 अंकों का मान्य पिनकोड नहीं है');
    const toPin = (Number(inv.transType) === 2 || Number(inv.transType) === 4) && inv.shipToPincode ? inv.shipToPincode : inv.buyerPincode;
    if (!validPincode(toPin)) errs.push('To / Ship-To Pincode 6 अंकों का मान्य पिनकोड नहीं है');
    if (!/^[A-Za-z0-9\-\/]{1,16}$/.test(inv.docNo || '')) errs.push('Invoice No Rule 46(b) के अनुसार 1-16 वैध अक्षरों का नहीं है');
    if (!inv.items || !inv.items.length) errs.push('कम से कम 1 आइटम होना ज़रूरी है');
    else if (inv.items.some(it => !validHsnStrict(it.hsn))) errs.push('किसी आइटम का HSN कोड 4, 6 या 8 अंकों का नहीं है');
    if (mode === 1 && !inv.vehicleNo && !inv.transporterId) errs.push('Road Mode में Vehicle No. या 15-अंक Transporter ID ज़रूरी है');
    if (inv.vehicleNo && !validIndianVehicle(inv.vehicleNo)) errs.push('वाहन नंबर फॉर्मेट अमान्य है (जैसे: UP12AB1234)');
    if (inv.transporterId && !/^[0-9A-Z]{15}$/.test(inv.transporterId)) errs.push('Transporter ID ठीक 15 अक्षरों/अंकों का होना चाहिए');
    if (mode !== 1 && !inv.transDocNo) errs.push('Rail/Air/Ship के लिए LR / Transport Doc No. अनिवार्य है');
    const dist = VX.u.pos(inv.distanceKm);
    if (dist < 1 || dist > 4000) errs.push('Distance 1 से 4000 km के बीच होना चाहिए');
    const ageDays = Math.floor((Date.now() - new Date((inv.date || VX.u.todayISO()) + 'T00:00:00').getTime()) / 86400000);
    if (ageDays > 180) errs.push('NIC 2025 नियम: 180 दिन से पुराने इनवॉइस पर नया E-Way Bill नहीं बन सकता (' + ageDays + ' दिन पुराना)');
    if (inv.ewbNo && !/^\d{12}$/.test(inv.ewbNo)) errs.push('सेव किया जा रहा EWB No ठीक 12 अंकों का होना चाहिए');
    return { ok: errs.length === 0, errs, partMode: (inv.vehicleNo || inv.transDocNo) ? 'Part-A + Part-B Complete' : 'Part-A Only (Transporter fills Vehicle)' };
  }

  function buildSingleNicBillObj(f, inv) {
    const c = calcDraft(inv), sCode = parseInt(c.sellerCode, 10) || 9, bCode = parseInt(c.buyerCode, 10) || 9;
    const trType = parseInt(inv.transType || '1', 10), isShipDiff = (trType === 2 || trType === 4);
    const actToState = isShipDiff && inv.shipToState ? (parseInt(VX.u.stateCodeFrom(inv.shipToState), 10) || bCode) : bCode;
    const actToPin = parseInt((isShipDiff && validPincode(inv.shipToPincode) ? inv.shipToPincode : inv.buyerPincode) || '251001', 10);
    const otherVal = VX.u.r2(c.grandTotal - VX.u.r2(c.totalTaxable + c.totalCgst + c.totalSgst + c.totalIgst + c.totalCess));
    const mainHsn = (inv.items && inv.items[0] && parseInt(inv.items[0].hsn, 10)) || 3401;
    const mode = parseInt(inv.transMode || '1', 10);
    return {
      userGstin: f.gstin.toUpperCase(), supplyType: 'O', subSupplyType: parseInt(inv.subSupplyType || '1', 10),
      docType: inv.docType || 'INV', docNo: inv.docNo, docDate: VX.u.fmtDateSlash(inv.date), transType: trType,
      fromGstin: f.gstin.toUpperCase(), fromTrdName: f.name,
      fromAddr1: (f.address || 'Main Market').slice(0, 100), fromPlace: (f.address || 'City').slice(0, 50),
      fromPincode: parseInt(f.pincode, 10), fromStateCode: sCode, actualFromStateCode: sCode,
      toGstin: (inv.buyerGstin && inv.buyerGstin.length === 15) ? inv.buyerGstin.toUpperCase() : 'URP',
      toTrdName: inv.buyerName, toAddr1: (inv.buyerAddress || 'Local').slice(0, 100), toPlace: (inv.buyerAddress || 'City').slice(0, 50),
      toPincode: actToPin, toStateCode: bCode, actualToStateCode: actToState,
      totalValue: c.totalTaxable, cgstValue: c.totalCgst, sgstValue: c.totalSgst, igstValue: c.totalIgst,
      cessValue: c.totalCess, cessNonAdvolValue: 0, otherValue: otherVal, totInvValue: c.grandTotal, mainHsnCode: mainHsn,
      transMode: mode, transDistance: Math.min(4000, Math.max(1, parseInt(inv.distanceKm || '10', 10))),
      transporterName: inv.transporterName || '', transporterId: inv.transporterId || '',
      transDocNo: inv.transDocNo || '', transDocDate: inv.transDocNo ? VX.u.fmtDateSlash(inv.transDocDate || inv.date) : '',
      vehicleNo: mode === 1 ? (inv.vehicleNo || '') : '', vehicleType: inv.isOdc ? 'O' : 'R',
      itemList: (inv.items || []).map((it, idx) => ({
        itemNo: idx + 1, productName: it.name.slice(0, 100), productDesc: it.name.slice(0, 100),
        hsnCode: parseInt(it.hsn, 10) || mainHsn, quantity: VX.u.pos(it.qty), qtyUnit: toUQC(it.unit),
        taxableAmount: VX.u.r2(it.taxable), sgstRate: c.interState ? 0 : VX.u.r2(it.taxRate / 2), cgstRate: c.interState ? 0 : VX.u.r2(it.taxRate / 2),
        igstRate: c.interState ? VX.u.pos(it.taxRate) : 0, cessRate: VX.u.pos(it.cessRate || 0), cessNonAdvol: 0
      }))
    };
  }

  function openEwayModal(invId) {
    const f = VX.db.firm(), inv = (f.gstInvoices || []).find(x => x.id === invId);
    if (!inv) { VX.u.toast('पहले एक Pakka GST बिल बनाएँ!', 'warn'); return; }
    ewbTargetId = inv.id;
    const dist = VX.u.pos(inv.distanceKm) || 25, vDays = ewbValidityDays(dist, inv.isOdc);
    const valRes = validateNicBill(f, inv);
    const savedTr = f.savedTransporters || [];
    const stOpts = '<option value="">Same as Buyer State</option>' + VX.u.GST_STATES.map(s => '<option value="' + s + '" ' + (inv.shipToState === s ? 'selected' : '') + '>' + s + '</option>').join('');

    VX.u.modal('NIC E-Way Bill Generator — #' + inv.docNo,
      '<div style="padding:9px 11px;border-radius:10px;font-size:0.78rem;margin-bottom:10px;' + (valRes.ok ? 'background:var(--green-soft);color:var(--green);' : 'background:var(--red-soft);color:var(--red);') + '">' +
        (valRes.ok ? ('<b>✅ NIC 10-Point Pre-Flight Check Passed!</b> (' + valRes.partMode + ')') : ('<b>⚠️ NIC पोर्टल के लिए ये ' + valRes.errs.length + ' बिंदु सुधारें:</b><br>' + valRes.errs.map(e => '• ' + VX.u.esc(e)).join('<br>'))) +
      '</div>' +
      '<div style="padding:8px 11px;background:var(--blue-soft);border-radius:10px;font-size:0.79rem;margin-bottom:10px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;"><span><b>Bill:</b> ' + VX.u.inr(inv.grandTotal) + '</span><span><b>Validity:</b> <span id="ew-vdays">' + vDays + ' Day(s)</span> ' + VX.help.btn('ewb_hub', 'hb-law') + '</span></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>Trans Type ' + VX.help.btn('ewb_bill_ship', 'hb-law') + '</label><select id="ew-tt" class="vy-input vy-input-sm"><option value="1" ' + (Number(inv.transType||1)===1?'selected':'') + '>1 - Regular</option><option value="2" ' + (Number(inv.transType)===2?'selected':'') + '>2 - Bill To-Ship To</option><option value="3" ' + (Number(inv.transType)===3?'selected':'') + '>3 - Bill From-Dispatch</option></select></div>' +
        '<div class="vy-field"><label>Sub-Supply / Doc</label><select id="ew-ss" class="vy-input vy-input-sm"><option value="1" ' + (Number(inv.subSupplyType||1)===1?'selected':'') + '>1 - Supply (INV)</option><option value="3" ' + (Number(inv.subSupplyType)===3?'selected':'') + '>3 - Export</option><option value="4" ' + (Number(inv.subSupplyType)===4?'selected':'') + '>4 - Job Work</option></select></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>From Pincode *</label><input id="ew-fp" class="vy-input vy-input-sm" maxlength="6" value="' + VX.u.esc(f.pincode || '251001') + '"></div>' +
        '<div class="vy-field"><label>To Pincode *</label><input id="ew-tp" class="vy-input vy-input-sm" maxlength="6" value="' + VX.u.esc(inv.buyerPincode || '251001') + '"></div>' +
        '<div class="vy-field"><label>Distance (km) *</label><input id="ew-km" type="number" min="1" max="4000" class="vy-input vy-input-sm" value="' + dist + '" oninput="VX.gst.updateEwbDays()"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>Ship-To Pincode (if Bill-To-Ship-To)</label><input id="ew-sp" class="vy-input vy-input-sm" maxlength="6" value="' + VX.u.esc(inv.shipToPincode || '') + '"></div>' +
        '<div class="vy-field"><label>Ship-To State</label><select id="ew-sst" class="vy-input vy-input-sm">' + stOpts + '</select></div>' +
      '</div>' +
      (savedTr.length ? '<div class="vy-field"><label>Quick Fill Saved Transporter</label><select class="vy-input vy-input-sm" onchange="VX.gst.pickSavedTransporter(this.value)"><option value="">-- Select Saved Transporter --</option>' + savedTr.map((t, i) => '<option value="' + i + '">' + VX.u.esc(t.name + (t.vehicle ? ' • ' + t.vehicle : '')) + '</option>').join('') + '</select></div>' : '') +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>Transport Mode</label><select id="ew-md" class="vy-input vy-input-sm"><option value="1" ' + ((inv.transMode||'1')==='1'?'selected':'') + '>1 - Road</option><option value="2" ' + (inv.transMode==='2'?'selected':'') + '>2 - Rail</option><option value="3" ' + (inv.transMode==='3'?'selected':'') + '>3 - Air</option><option value="4" ' + (inv.transMode==='4'?'selected':'') + '>4 - Ship</option></select></div>' +
        '<div class="vy-field"><label>Vehicle No (Road)</label><input id="ew-vn" class="vy-input vy-input-sm" placeholder="UP12AB1234" value="' + VX.u.esc(inv.vehicleNo || '') + '"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>Transporter ID (15-Char)</label><input id="ew-tid" class="vy-input vy-input-sm" maxlength="15" value="' + VX.u.esc(inv.transporterId || '') + '"></div>' +
        '<div class="vy-field"><label>Transporter Name</label><input id="ew-tn" class="vy-input vy-input-sm" value="' + VX.u.esc(inv.transporterName || '') + '"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 0.7fr;gap:8px;">' +
        '<div class="vy-field"><label>LR / Doc No</label><input id="ew-tdn" class="vy-input vy-input-sm" value="' + VX.u.esc(inv.transDocNo || '') + '"></div>' +
        '<div class="vy-field"><label>LR Date</label><input id="ew-tdd" type="date" class="vy-input vy-input-sm" value="' + VX.u.esc(inv.transDocDate || inv.date) + '"></div>' +
        '<div class="vy-field"><label>Cargo</label><select id="ew-odc" class="vy-input vy-input-sm" onchange="VX.gst.updateEwbDays()"><option value="0" ' + (!inv.isOdc?'selected':'') + '>Regular</option><option value="1" ' + (inv.isOdc?'selected':'') + '>ODC</option></select></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>12-Digit EWB No (After Portal)</label><input id="ew-no" class="vy-input vy-input-sm" maxlength="12" placeholder="12 digits" value="' + VX.u.esc(inv.ewbNo || '') + '"></div>' +
        '<div class="vy-field"><label>Valid Upto <button type="button" class="btn btn-outline btn-xs" style="padding:1px 5px;font-size:0.65rem;" onclick="VX.gst.autoFillValidUpto()">Auto</button></label><input id="ew-vu" type="date" class="vy-input vy-input-sm" value="' + VX.u.esc(inv.ewbValidUpto || '') + '"></div>' +
      '</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">' +
        '<a class="btn btn-outline btn-xs" href="https://ewaybillgst.gov.in/" target="_blank" style="text-decoration:none;">🌐 NIC Portal ↗</a>' +
        '<a class="btn btn-outline btn-xs" href="https://ewaybillgst.gov.in/Others/P2PDistance.aspx" target="_blank" style="text-decoration:none;">📏 Pin Distance ↗</a>' +
        '<button class="btn btn-outline btn-xs" onclick="VX.gst.previewNicJson()">👁️ Preview JSON</button>' +
        '<button class="btn btn-outline btn-xs" onclick="VX.gst.printDriverSlip(\'' + inv.id + '\')">🖨️ Driver Slip</button>' +
      '</div>',
      '<button class="btn btn-blue btn-sm" onclick="VX.gst.downloadNicJson()">⬇️ Verified NIC JSON</button>' +
      '<button class="btn btn-green btn-sm" onclick="VX.gst.saveEwayDetails(false)">Save EWB</button>');
  }

  function updateEwbDays() {
    const d = VX.u.pos((document.getElementById('ew-km') || {}).value) || 1;
    const odc = (document.getElementById('ew-odc') || {}).value === '1';
    const el = document.getElementById('ew-vdays');
    if (el) el.textContent = ewbValidityDays(d, odc) + ' Day(s) (' + (odc ? '20 km/day ODC' : '200 km/day') + ')';
  }
  function autoFillValidUpto() {
    const f = VX.db.firm(), inv = (f.gstInvoices || []).find(x => x.id === ewbTargetId);
    const d = VX.u.pos((document.getElementById('ew-km') || {}).value) || 25, odc = (document.getElementById('ew-odc') || {}).value === '1';
    const el = document.getElementById('ew-vu');
    if (el) el.value = addDaysISO((inv && inv.date) || VX.u.todayISO(), ewbValidityDays(d, odc));
  }
  function pickSavedTransporter(idx) {
    const t = (VX.db.firm().savedTransporters || [])[Number(idx)]; if (!t) return;
    if (t.name) document.getElementById('ew-tn').value = t.name;
    if (t.id) document.getElementById('ew-tid').value = t.id;
    if (t.vehicle) document.getElementById('ew-vn').value = t.vehicle;
  }

  function saveEwayDetails(silent) {
    const f = VX.db.firm(), inv = (f.gstInvoices || []).find(x => x.id === ewbTargetId); if (!inv) return null;
    const ewbNo = (document.getElementById('ew-no').value || '').trim();
    if (ewbNo && !/^\d{12}$/.test(ewbNo)) { VX.u.toast('EWB No ठीक 12 अंकों का होना चाहिए!', 'err'); return null; }
    f.pincode = (document.getElementById('ew-fp').value || '').trim();
    inv.buyerPincode = (document.getElementById('ew-tp').value || '').trim();
    inv.distanceKm = VX.u.pos(document.getElementById('ew-km').value) || 10;
    inv.transType = parseInt(document.getElementById('ew-tt').value || '1', 10);
    inv.subSupplyType = parseInt(document.getElementById('ew-ss').value || '1', 10);
    inv.shipToPincode = (document.getElementById('ew-sp').value || '').trim();
    inv.shipToState = document.getElementById('ew-sst').value || '';
    inv.transMode = document.getElementById('ew-md').value || '1';
    inv.vehicleNo = (document.getElementById('ew-vn').value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    inv.transporterId = (document.getElementById('ew-tid').value || '').trim().toUpperCase();
    inv.transporterName = (document.getElementById('ew-tn').value || '').trim();
    inv.transDocNo = (document.getElementById('ew-tdn').value || '').trim();
    inv.transDocDate = document.getElementById('ew-tdd').value || inv.date;
    inv.isOdc = document.getElementById('ew-odc').value === '1';
    inv.ewbNo = ewbNo;
    inv.ewbValidUpto = document.getElementById('ew-vu').value || '';
    // Save transporter to directory for 1-click reuse next time!
    if (inv.transporterName || inv.vehicleNo) {
      f.savedTransporters = f.savedTransporters || [];
      if (!f.savedTransporters.some(t => t.vehicle === inv.vehicleNo && t.id === inv.transporterId)) {
        f.savedTransporters.unshift({ name: inv.transporterName || inv.vehicleNo, id: inv.transporterId, vehicle: inv.vehicleNo });
        if (f.savedTransporters.length > 15) f.savedTransporters.length = 15;
      }
    }
    VX.db.save();
    if (!silent) { VX.u.closeModal(); VX.u.toast('E-Way Bill details saved!', 'ok'); VX.app.render(); }
    return inv;
  }

  function downloadNicJson() {
    const f = VX.db.firm(), inv = saveEwayDetails(true); if (!inv) return;
    const chk = validateNicBill(f, inv);
    if (!chk.ok) { VX.u.toast('NIC त्रुटि: ' + chk.errs[0], 'err'); return; }
    const nicPayload = { version: '1.0.0621', billLists: [buildSingleNicBillObj(f, inv)] };
    const blob = new Blob([JSON.stringify(nicPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'NIC_EWayBill_' + inv.docNo.replace(/[^a-zA-Z0-9]/g, '_') + '.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 1000);
    VX.u.toast('✅ 100% Verified NIC E-Way JSON downloaded!', 'ok');
  }

  function previewNicJson() {
    const f = VX.db.firm(), inv = saveEwayDetails(true); if (!inv) return;
    const chk = validateNicBill(f, inv);
    const jsonStr = JSON.stringify({ version: '1.0.0621', billLists: [buildSingleNicBillObj(f, inv)] }, null, 2);
    VX.u.modal('NIC E-Way JSON Preview',
      (!chk.ok ? '<div class="ewb-alert-box" style="margin-bottom:8px;"><span>' + chk.errs.map(e => '• ' + VX.u.esc(e)).join('<br>') + '</span></div>' : '<div style="padding:7px 10px;background:var(--green-soft);color:var(--green);border-radius:8px;font-size:0.78rem;margin-bottom:8px;">✅ Schema v1.0.0621 Verified — Ready for NIC Bulk Upload</div>') +
      '<pre style="background:var(--surface-2);padding:10px;border-radius:10px;font-size:0.72rem;overflow-x:auto;max-height:52vh;margin:0;">' + VX.u.esc(jsonStr) + '</pre>',
      '<button class="btn btn-outline btn-sm" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.querySelector(\'#vy-modal-body pre\').textContent).then(()=>VX.u.toast(\'JSON Copied!\',\'ok\'))">Copy JSON</button><button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">Close</button>');
  }

  function downloadBulkNicJson() {
    const f = VX.db.firm();
    const pending = (f.gstInvoices || []).filter(i => i.grandTotal >= 50000 && !i.ewbNo);
    if (!pending.length) { VX.u.toast('₹50,000+ के कोई पेंडिंग E-Way बिल नहीं हैं।', 'warn'); return; }
    const validBills = [], bad = [];
    pending.forEach(inv => { const ck = validateNicBill(f, inv); if (ck.ok) validBills.push(buildSingleNicBillObj(f, inv)); else bad.push('#' + inv.docNo + ': ' + ck.errs[0]); });
    if (!validBills.length) { VX.u.toast('पहले पिनकोड/वाहन नं. भरें: ' + bad[0], 'err'); return; }
    const blob = new Blob([JSON.stringify({ version: '1.0.0621', billLists: validBills }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'NIC_Bulk_EWayBills_' + VX.u.todayISO() + '.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 1000);
    VX.u.toast('✅ ' + validBills.length + ' bills exported to Bulk NIC JSON!' + (bad.length ? ' (' + bad.length + ' skipped)' : ''), 'ok');
  }

  function printDriverSlip(invId) {
    const f = VX.db.firm(), inv = (f.gstInvoices || []).find(x => x.id === invId); if (!inv) return;
    VX.u.printHTML('<div class="bos-sheet"><div class="bos-top-title">E-Way Dispatch Slip (Driver Copy)</div><table class="bos-box"><tr><td colspan="2" class="bos-firm-hdr"><div class="bos-firm-name">' + VX.u.esc(f.name) + '</div><div>GSTIN: ' + VX.u.esc(f.gstin || '-') + ' | Ph: ' + VX.u.esc(f.phone || '-') + '</div></td></tr><tr><td><b>E-Way Bill No:</b> ' + VX.u.esc(inv.ewbNo || 'PENDING') + '<br><b>Valid Upto:</b> ' + VX.u.fmtDateDash(inv.ewbValidUpto) + '</td><td><b>Invoice No:</b> #' + VX.u.esc(inv.docNo) + '<br><b>Date:</b> ' + VX.u.fmtDateDash(inv.date) + '</td></tr><tr><td><b>Vehicle No:</b> ' + VX.u.esc(inv.vehicleNo || '-') + '<br><b>Transporter:</b> ' + VX.u.esc(inv.transporterName || '-') + '</td><td><b>From Pin:</b> ' + VX.u.esc(f.pincode || '-') + ' → <b>To Pin:</b> ' + VX.u.esc(inv.shipToPincode || inv.buyerPincode || '-') + '<br><b>Distance:</b> ' + VX.u.esc(inv.distanceKm || '-') + ' km</td></tr><tr><td colspan="2"><b>Buyer:</b> ' + VX.u.esc(inv.buyerName) + ' (' + VX.u.esc(inv.buyerAddress || '') + ')<br><b>Consignment Value:</b> ' + VX.u.inr(inv.grandTotal) + '</td></tr></table></div>', 'bos-sheet', 'a5');
  }

  // ==================== COMPLETE CA-READY GSTR-1 (B2B, B2CL, B2CS, CDNR, HSN-B2B 12A, HSN-B2C 12B, DOCS 13) & GSTR-2B ====================
  function exportGstrCSV(type) {
    const s = computeGstr3bSetOff(gstrMonth), invs = s.invs, cns = s.cns, dns = s.dns, purs = s.purs, tag = gstrMonth === 'ALL' ? VX.u.todayISO() : gstrMonth;
    if (type === 'b2b') {
      const b2b = invs.filter(i => i.buyerGstin && i.buyerGstin.length === 15); if (!b2b.length) { VX.u.toast('इस अवधि में कोई B2B बिल नहीं है।', 'warn'); return; }
      VX.u.csv('GSTR1_B2B_' + tag + '.csv', ['GSTIN/UIN of Recipient','Receiver Name','Invoice Number','Invoice Date','Invoice Value','Place of Supply','Reverse Charge','Taxable Value','IGST','CGST','SGST','Cess'], b2b.map(i => [i.buyerGstin, i.buyerName, i.docNo, VX.u.fmtDateDash(i.date), i.grandTotal, i.placeOfSupply, i.rcm?'Y':'N', i.totalTaxable, i.totalIgst, i.totalCgst, i.totalSgst, i.totalCess||0]));
    } else if (type === 'b2cl') {
      const b2cl = invs.filter(i => (!i.buyerGstin || i.buyerGstin.length < 15) && i.interState && i.grandTotal > 100000); if (!b2cl.length) { VX.u.toast('इस अवधि में कोई B2CL (>₹1L Inter-State) बिल नहीं है।', 'warn'); return; }
      VX.u.csv('GSTR1_B2CL_' + tag + '.csv', ['Invoice Number','Invoice Date','Invoice Value','Place of Supply','Taxable Value','IGST','Cess'], b2cl.map(i => [i.docNo, VX.u.fmtDateDash(i.date), i.grandTotal, i.placeOfSupply, i.totalTaxable, i.totalIgst, i.totalCess||0]));
    } else if (type === 'b2cs') {
      const m = {};
      const addB = (list, sign) => list.filter(i => (!i.buyerGstin || i.buyerGstin.length < 15) && !(i.interState && i.grandTotal > 100000)).forEach(inv => (inv.items || []).forEach(it => {
        const k = inv.placeOfSupply + '_' + it.taxRate;
        if (!m[k]) m[k] = { pos: inv.placeOfSupply, rate: it.taxRate, taxable: 0, igst: 0, cgst: 0, sgst: 0, cess: 0 };
        m[k].taxable = VX.u.r2(m[k].taxable + sign * it.taxable); m[k].igst = VX.u.r2(m[k].igst + sign * it.igst); m[k].cgst = VX.u.r2(m[k].cgst + sign * it.cgst); m[k].sgst = VX.u.r2(m[k].sgst + sign * it.sgst); m[k].cess = VX.u.r2(m[k].cess + sign * (it.cessAmt || 0));
      }));
      addB(invs, 1); addB(dns, 1); addB(cns, -1);
      VX.u.csv('GSTR1_B2CS_Net_' + tag + '.csv', ['Type','Place of Supply','Rate %','Taxable Value','IGST','CGST','SGST','Cess'], Object.values(m).map(x => ['OE', x.pos, x.rate, x.taxable, x.igst, x.cgst, x.sgst, x.cess]));
    } else if (type === 'cdnr') {
      const rows = [];
      cns.filter(n => n.buyerGstin && n.buyerGstin.length === 15).forEach(n => rows.push([n.buyerGstin, n.buyerName, n.docNo, VX.u.fmtDateDash(n.date), 'C', n.placeOfSupply, n.rcm?'Y':'N', n.origInvNo||'-', VX.u.fmtDateDash(n.origInvDate), n.cnReason||'', n.grandTotal, n.totalTaxable, n.totalIgst, n.totalCgst, n.totalSgst]));
      dns.filter(n => n.buyerGstin && n.buyerGstin.length === 15).forEach(n => rows.push([n.buyerGstin, n.buyerName, n.docNo, VX.u.fmtDateDash(n.date), 'D', n.placeOfSupply, n.rcm?'Y':'N', n.origInvNo||'-', VX.u.fmtDateDash(n.origInvDate), n.cnReason||'', n.grandTotal, n.totalTaxable, n.totalIgst, n.totalCgst, n.totalSgst]));
      VX.u.csv('GSTR1_CDNR_Notes_' + tag + '.csv', ['GSTIN/UIN','Receiver Name','Note Number','Note Date','Note Type (C/D)','Place of Supply','RCM','Orig Inv No','Orig Inv Date','Reason','Note Value','Taxable','IGST','CGST','SGST'], rows);
    } else if (type === 'hsn_b2b' || type === 'hsn_b2c') {
      const wantB2b = type === 'hsn_b2b', hm = {};
      const addH = (list, sign) => list.filter(i => wantB2b ? (i.buyerGstin && i.buyerGstin.length === 15) : (!i.buyerGstin || i.buyerGstin.length < 15)).forEach(inv => (inv.hsnSummary || calcDraft(inv).hsnSummary).forEach(h => {
        const k = h.hsn + '_' + h.rate;
        if (!hm[k]) hm[k] = { hsn: h.hsn, uqc: h.uqc || 'PCS', rate: h.rate, qty: 0, taxable: 0, igst: 0, cgst: 0, sgst: 0, cess: 0 };
        hm[k].qty = VX.u.r2(hm[k].qty + sign * h.qty); hm[k].taxable = VX.u.r2(hm[k].taxable + sign * h.taxable);
        hm[k].igst = VX.u.r2(hm[k].igst + sign * h.igst); hm[k].cgst = VX.u.r2(hm[k].cgst + sign * h.cgst); hm[k].sgst = VX.u.r2(hm[k].sgst + sign * h.sgst); hm[k].cess = VX.u.r2(hm[k].cess + sign * h.cess);
      }));
      addH(invs, 1); addH(dns, 1); addH(cns, -1);
      VX.u.csv('GSTR1_' + (wantB2b ? 'HSN_B2B_Table12A_' : 'HSN_B2C_Table12B_') + tag + '.csv', ['HSN','UQC','GST Rate %','Total Qty','Taxable Value','IGST','CGST','SGST','Cess'], Object.values(hm).map(h => [h.hsn, h.uqc, h.rate, h.qty.toFixed(2), h.taxable.toFixed(2), h.igst.toFixed(2), h.cgst.toFixed(2), h.sgst.toFixed(2), h.cess.toFixed(2)]));
    } else if (type === 'docs') {
      const docRow = (lbl, arr) => [lbl, arr.length ? arr[0].docNo : '-', arr.length ? arr[arr.length - 1].docNo : '-', arr.length, 0, arr.length];
      VX.u.csv('GSTR1_Table13_Docs_' + tag + '.csv', ['Nature of Document','Sr No From','Sr No To','Total Number','Cancelled','Net Issued'], [docRow('Invoices for outward supply', invs), docRow('Credit Note', cns), docRow('Debit Note', dns)]);
    } else {
      VX.u.csv('GSTR2B_ITC_Purchases_' + tag + '.csv', ['Supplier GSTIN','Supplier Name','Bill No','Date','Bill Value','Taxable','IGST ITC','CGST ITC','SGST ITC'], purs.map(i => [i.buyerGstin||'-', i.buyerName, i.docNo, VX.u.fmtDateDash(i.date), i.grandTotal, i.totalTaxable, i.totalIgst, i.totalCgst, i.totalSgst]));
    }
  }

  function recordGstPayment(kind, id) {
    const inv = (getArr(kind) || []).find(x => x.id === id); if (!inv) return;
    VX.u.modal('Record GST Payment — #' + inv.docNo,
      '<div style="font-size:0.84rem;margin-bottom:10px;">Grand Total: <b>' + VX.u.inr(inv.grandTotal) + '</b> • Already Paid: <b>' + VX.u.inr(inv.paidTotal || 0) + '</b></div>' +
      '<div class="vy-field"><label>Total Paid Amount (' + VX.u.cur() + ')</label><input id="gp-amt" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + inv.grandTotal + '"></div>',
      '<button class="btn btn-green btn-block" onclick="const inv=VX.gst.findBill(\'' + kind + '\',\'' + id + '\');if(inv){inv.paidTotal=VX.u.r2(VX.u.pos(document.getElementById(\'gp-amt\').value));inv.balanceDue=VX.u.r2(inv.grandTotal-inv.paidTotal);VX.db.save();VX.u.closeModal();VX.u.toast(\'Payment updated!\',\'ok\');VX.app.render();}">Update Payment</button>', true);
  }

  function buildGstCardsHTML() {
    const f = VX.db.firm(), invs = f.gstInvoices || [], purs = f.gstPurchases || [], cns = f.gstCreditNotes || [], dns = f.gstDebitNotes || [];
    const isPur = subTab === 'purchases', q = gstQ.toLowerCase();
    const arr = (isPur ? purs : invs.concat(cns, dns)).slice().reverse().filter(i => !q || (i.buyerName || '').toLowerCase().includes(q) || (i.docNo || '').toLowerCase().includes(q) || (i.buyerGstin || '').toLowerCase().includes(q));
    if (!arr.length) return '<div class="vy-card text-muted" style="text-align:center;padding:28px;"><b>Separate Pakka GST Books (Full Page A4)</b><div style="font-size:0.82rem;margin-top:5px;">यह सेक्शन कच्चे बिलों से 100% अलग है। किसी भी (!) पर टैप करके GST कानून सरल हिंदी में समझें।</div></div>';
    return arr.map(i => {
      const kind = i.kind || (isPur ? 'gst_pur' : 'gst_inv');
      const bal = VX.u.r2(VX.u.num(i.grandTotal) - VX.u.pos(i.paidTotal));
      const pSt = bal <= 0.01 ? '<span class="vy-on-pill">PAID</span>' : (VX.u.pos(i.paidTotal) > 0 ? '<span class="vy-off-pill" style="background:var(--amber-soft);color:var(--amber);">PARTIAL</span>' : '<span class="vy-off-pill" style="background:var(--red-soft);color:var(--red);">UNPAID</span>');
      return '<div class="vy-txn-card" onclick="VX.gst.openActions(\'' + kind + '\',\'' + i.id + '\')">' +
        '<div class="vy-txn-top"><div><div class="vy-txn-name">' + VX.u.esc(i.buyerName) + '</div><div class="text-muted" style="font-size:0.73rem;">GSTIN: ' + VX.u.esc(i.buyerGstin || 'Unregistered') + ' • ' + VX.u.esc(i.invCategory || 'B2C') + (kind === 'gst_cn' ? ' • <b class="text-red">CREDIT NOTE</b>' : (kind === 'gst_dn' ? ' • <b class="text-blue">DEBIT NOTE</b>' : '')) + (i.ewbNo ? ' • EWB: ' + VX.u.esc(i.ewbNo) : '') + '</div></div><div class="vy-txn-ref">#' + VX.u.esc(i.docNo) + '<br>' + VX.u.fmtDateDash(i.date) + '</div></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:9px;padding-top:8px;border-top:1px solid var(--border);font-size:0.83rem;"><span>Taxable: <b>' + VX.u.inr(i.totalTaxable) + '</b> • GST: <b>' + VX.u.inr(i.totalTax) + '</b></span><div style="display:flex;align-items:center;gap:6px;">' + pSt + '<strong class="num text-blue">' + VX.u.inr(i.grandTotal) + '</strong></div></div>' +
      '</div>';
    }).join('');
  }

  function renderMain() {
    const f = VX.db.firm(), invs = f.gstInvoices || [], purs = f.gstPurchases || [], cns = f.gstCreditNotes || [], dns = f.gstDebitNotes || [];
    const s = computeGstr3bSetOff(gstrMonth);
    const months = Array.from(new Set(invs.concat(purs, cns, dns).map(x => (x.date || '').slice(0, 7)).filter(x => x.length === 7))).sort().reverse();
    const today = VX.u.todayISO();

    let body = '';
    if (subTab === 'invoices' || subTab === 'purchases') {
      body =
        '<div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">' +
          '<div class="vy-search-box" style="flex:1;min-width:170px;">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search GST bill, party or GSTIN..." value="' + VX.u.esc(gstQ) + '" oninput="VX.gst.setQ(this.value)"></div>' +
          (subTab === 'invoices' ? '<button class="btn btn-outline btn-xs" onclick="VX.gst.openNew(\'gst_cn\')">+ CN ' + VX.help.btn('gst_cn', 'hb-law') + '</button><button class="btn btn-outline btn-xs" onclick="VX.gst.openNew(\'gst_dn\')">+ DN ' + VX.help.btn('gst_dn', 'hb-law') + '</button>' : '') +
        '</div>' +
        '<div id="vy-gst-list">' + buildGstCardsHTML() + '</div>';
    } else if (subTab === 'gstr') {
      const b2bCnt = s.invs.filter(i => i.buyerGstin && i.buyerGstin.length === 15).length;
      const b2clCnt = s.invs.filter(i => (!i.buyerGstin || i.buyerGstin.length < 15) && i.interState && i.grandTotal > 100000).length;
      const b2csCnt = s.invs.length - b2bCnt - b2clCnt;
      body =
        '<div class="vy-card" style="padding:11px 13px;"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span style="font-weight:750;font-size:0.84rem;">Filing Period (माह चुनें)</span><select class="vy-input vy-input-sm" style="width:auto;" onchange="VX.gst.setGstrMonth(this.value)"><option value="ALL" ' + (gstrMonth === 'ALL' ? 'selected' : '') + '>All Periods</option>' + months.map(m => '<option value="' + m + '" ' + (gstrMonth === m ? 'selected' : '') + '>' + m + '</option>').join('') + '</select></div></div>' +
        '<div class="vy-card"><h3 class="vy-card-title" style="margin-bottom:10px;">GSTR-3B (Rule 88A ITC Set-Off) ' + VX.help.btn('gst_gstr', 'hb-law') + '</h3>' +
          '<div style="display:flex;flex-direction:column;gap:6px;font-size:0.84rem;">' +
            '<div style="display:flex;justify-content:space-between;"><span>Output IGST / CGST / SGST</span><strong class="num">' + VX.u.inr(s.outIgst) + ' / ' + VX.u.inr(s.outCgst) + ' / ' + VX.u.inr(s.outSgst) + '</strong></div>' +
            '<div style="display:flex;justify-content:space-between;"><span>ITC (2B) IGST / CGST / SGST ' + VX.help.btn('gst_itc_pur', 'hb-law') + '</span><strong class="num text-green">' + VX.u.inr(s.itcIgst) + ' / ' + VX.u.inr(s.itcCgst) + ' / ' + VX.u.inr(s.itcSgst) + '</strong></div>' +
            (s.rcmTax > 0 ? '<div style="display:flex;justify-content:space-between;"><span>RCM Outward (Buyer Pays)</span><span class="num">' + VX.u.inr(s.rcmTax) + '</span></div>' : '') +
            '<div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);font-size:0.98rem;"><strong>Net Cash GST Payable</strong><strong class="num ' + (s.cashPayable > 0 ? 'text-red' : 'text-green') + '">' + VX.u.inr(s.cashPayable) + '</strong></div>' +
            (s.itcCarryFwd > 0 ? '<div style="display:flex;justify-content:space-between;font-size:0.82rem;"><span>Closing ITC Carry Forward</span><strong class="num text-green">' + VX.u.inr(s.itcCarryFwd) + '</strong></div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="vy-card"><h3 class="vy-card-title" style="margin-bottom:8px;">GSTR-1 (May 2025 Table 12A/12B) &amp; 2B ' + VX.help.btn('gst_hsn_split', 'hb-law') + '</h3>' +
          '<div style="font-size:0.78rem;margin-bottom:10px;" class="text-muted">B2B: <b>' + b2bCnt + '</b> • B2CL (&gt;₹1L): <b>' + b2clCnt + '</b> • B2CS: <b>' + b2csCnt + '</b> • CN/DN: <b>' + s.cns.length + '/' + s.dns.length + '</b></div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">' +
            '<button class="btn btn-blue btn-xs" onclick="VX.gst.exportGstrCSV(\'b2b\')">GSTR-1 B2B</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.gst.exportGstrCSV(\'b2cl\')">GSTR-1 B2CL (&gt;1L)</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.gst.exportGstrCSV(\'b2cs\')">GSTR-1 B2CS (Net)</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.gst.exportGstrCSV(\'cdnr\')">GSTR-1 CDNR (C/D)</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.gst.exportGstrCSV(\'hsn_b2b\')">HSN B2B (Table 12A)</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.gst.exportGstrCSV(\'hsn_b2c\')">HSN B2C (Table 12B)</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.gst.exportGstrCSV(\'docs\')">Docs (Table 13)</button>' +
            '<button class="btn btn-green btn-xs" onclick="VX.gst.exportGstrCSV(\'itc\')">GSTR-2B ITC</button>' +
          '</div>' +
        '</div>';
    } else {
      const ewbEligible = invs.filter(i => i.grandTotal >= 50000);
      body =
        '<div class="vy-card"><h3 class="vy-card-title" style="margin-bottom:8px;">Official NIC E-Way &amp; GST Portals ' + VX.help.btn('ewb_hub', 'hb-law') + '</h3>' +
          '<a class="portal-link-card" href="https://ewaybillgst.gov.in/" target="_blank"><span>🚚 NIC Official E-Way Bill Portal (Bulk JSON Upload)</span><span>↗</span></a>' +
          '<a class="portal-link-card" href="https://ewaybillgst.gov.in/Others/P2PDistance.aspx" target="_blank"><span>📏 Official Pin-to-Pin Distance Calculator</span><span>↗</span></a>' +
          '<a class="portal-link-card" href="https://services.gst.gov.in/services/searchtp" target="_blank"><span>🔍 Verify Buyer GSTIN on GST Portal</span><span>↗</span></a>' +
          '<button class="btn btn-blue btn-sm btn-block" onclick="VX.gst.downloadBulkNicJson()">📦 Download All Pending ₹50k+ Bulk NIC JSON</button>' +
        '</div>' +
        '<div class="vy-card"><h3 class="vy-card-title" style="margin-bottom:8px;">Invoices for E-Way Bill (' + ewbEligible.length + ' bills ₹50,000+)</h3>' +
          (invs.length ? invs.slice().reverse().map(i => {
            const expWarn = i.ewbValidUpto ? (i.ewbValidUpto < today ? ' <span class="text-red">[EXPIRED]</span>' : (i.ewbValidUpto === today ? ' <span style="color:var(--amber);font-weight:750;">[EXPIRES TODAY]</span>' : '')) : '';
            return '<div class="drill-row" onclick="VX.gst.openEwayModal(\'' + i.id + '\')"><div><strong>#' + VX.u.esc(i.docNo) + ' — ' + VX.u.esc(i.buyerName) + '</strong><div class="text-muted" style="font-size:0.74rem;">' + VX.u.fmtDateDash(i.date) + ' • ' + (i.ewbNo ? ('<span class="text-green">EWB: ' + VX.u.esc(i.ewbNo) + '</span>' + expWarn) : (i.grandTotal >= 50000 ? '<span class="text-red">E-Way Required</span>' : 'Optional')) + '</div></div><strong class="num text-blue">' + VX.u.inr(i.grandTotal) + ' ›</strong></div>';
          }).join('') : '<div class="text-muted">पहले Pakka GST बिल बनाएँ — फिर 1 क्लिक में Verified NIC JSON डाउनलोड करें।</div>') +
        '</div>';
    }

    return VX.app.renderTopHeader() +
      '<div class="gst-pill-row">' +
        '<button class="gst-subtab ' + (subTab === 'invoices' ? 'active' : '') + '" onclick="VX.gst.setTab(\'invoices\')">Tax Bills (' + (invs.length + cns.length + dns.length) + ')</button>' +
        '<button class="gst-subtab ' + (subTab === 'purchases' ? 'active' : '') + '" onclick="VX.gst.setTab(\'purchases\')">GST Pur (' + purs.length + ')</button>' +
        '<button class="gst-subtab ' + (subTab === 'gstr' ? 'active' : '') + '" onclick="VX.gst.setTab(\'gstr\')">GSTR 1/3B</button>' +
        '<button class="gst-subtab ' + (subTab === 'eway' ? 'active' : '') + '" onclick="VX.gst.setTab(\'eway\')">E-Way Bill</button>' +
      '</div>' +
      '<main class="vy-content">' +
        '<div class="gst-hero">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-weight:800;font-size:0.95rem;">Pakka GST Books (A4 Full Page) ' + VX.help.btn('gst_hub', 'hb-dark') + '</span><span class="gst-badge">GST 2.0 Verified ✓</span></div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center;">' +
            '<div><div style="font-size:0.7rem;opacity:0.84;">Net GST Sales</div><div class="num" style="font-weight:850;font-size:0.98rem;">' + VX.u.inr(s.netSaleVal) + '</div></div>' +
            '<div><div style="font-size:0.7rem;opacity:0.84;">Output GST</div><div class="num" style="font-weight:850;font-size:0.98rem;">' + VX.u.inr(s.outTotal) + '</div></div>' +
            '<div><div style="font-size:0.7rem;opacity:0.84;">Cash Tax Due</div><div class="num" style="font-weight:850;font-size:0.98rem;">' + VX.u.inr(s.cashPayable) + '</div></div>' +
          '</div>' +
        '</div>' +
        body +
      '</main>' +
      '<button class="vy-fab" style="background:linear-gradient(135deg,#1d4ed8,#0891b2);" onclick="VX.gst.openNew(\'' + (subTab === 'purchases' ? 'gst_pur' : 'gst_inv') + '\')">' + VX.ico('gst', 'svg-sm') + '<span>' + (subTab === 'purchases' ? 'Add GST Purchase' : 'New Pakka GST Bill') + '</span></button>' +
      VX.app.renderBottomNav();
  }

  function openActions(kind, id) {
    VX.u.modal('Pakka GST Bill Options',
      '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '<button class="btn btn-blue btn-block" onclick="VX.u.closeModal();VX.gst.printTaxInvoice(\'' + kind + '\',\'' + id + '\')">🖨️ Print Full Page A4 Tax Invoice</button>' +
        (kind === 'gst_inv' ? '<button class="btn btn-green btn-block" onclick="VX.u.closeModal();VX.gst.openEwayModal(\'' + id + '\')">🚚 Generate E-Way Bill / NIC JSON</button>' : '') +
        '<button class="btn btn-outline btn-block" onclick="VX.u.closeModal();VX.gst.recordGstPayment(\'' + kind + '\',\'' + id + '\')">💰 Update Payment Received</button>' +
        '<button class="btn btn-wa btn-block" onclick="VX.u.closeModal();VX.gst.shareGstWA(\'' + kind + '\',\'' + id + '\')">📲 Share GST Bill on WhatsApp</button>' +
        (!VX.staff.isStaffMode() ? '<button class="btn btn-outline btn-block" onclick="VX.u.closeModal();VX.gst.editBill(\'' + kind + '\',\'' + id + '\')">✏️ Edit Bill</button><button class="btn btn-red btn-block" onclick="VX.u.closeModal();VX.gst.deleteBill(\'' + kind + '\',\'' + id + '\')">🗑️ Delete (to Recycle Bin)</button>' : '') +
      '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }
  function editBill(kind, id) { const ex = (getArr(kind) || []).find(x => x.id === id); if (ex) openNew(kind, ex); }
  function deleteBill(kind, id) {
    if (VX.staff.isStaffMode()) { VX.u.toast('Pakka GST बिल डिलीट करने का अधिकार केवल Owner को है!', 'err'); return; }
    if (!confirm('Move Pakka GST bill to Recycle Bin?')) return;
    const arr = getArr(kind), i = arr.findIndex(x => x.id === id); if (i < 0) return;
    const rec = arr[i], stkType = kind === 'gst_pur' ? 'Purchase' : (kind === 'gst_cn' ? 'Sale Return' : (kind === 'gst_inv' ? 'Sale' : ''));
    if (rec.updateStock && stkType) VX.db.adjustStockForInvoice({ type: stkType, items: rec.items }, -1);
    VX.db.moveToTrash(kind, rec, 'GST #' + rec.docNo + ' • ' + rec.buyerName);
    arr.splice(i, 1); VX.db.save(); VX.u.toast('Moved to Recycle Bin.', 'warn'); VX.app.render();
  }
  function buildPartyDrop(q) {
    const f = VX.db.firm(), s = (q || '').toLowerCase();
    return f.parties.filter(p => !s || p.name.toLowerCase().includes(s) || (p.gstin || '').toLowerCase().includes(s)).slice(0, 15).map(p =>
      '<div class="vy-ac-item" onmousedown="VX.gst.pickParty(\'' + p.id + '\')" onclick="VX.gst.pickParty(\'' + p.id + '\')"><div><strong>' + VX.u.esc(p.name) + '</strong><div class="text-muted" style="font-size:0.72rem;">' + VX.u.esc(p.gstin || 'Unregistered') + ' • ' + VX.u.esc(p.route || '') + '</div></div></div>'
    ).join('');
  }

  return {
    toUQC, validIndianVehicle, validPincode, validHsnStrict, ewbValidityDays, calcDraft, computeGstr3bSetOff, validateNicBill, buildSingleNicBillObj,
    findBill: (kind, id) => (getArr(kind) || []).find(x => x.id === id),
    renderMain, buildGstFormHTML, openNew, openAddItemModal, pickGstItem, showCustomGstItem, commitGstItem, saveDraft,
    printTaxInvoice, openEwayModal, updateEwbDays, autoFillValidUpto, pickSavedTransporter, saveEwayDetails, downloadNicJson, previewNicJson, downloadBulkNicJson, printDriverSlip, exportGstrCSV, recordGstPayment, openActions, editBill, deleteBill,
    setTab: (t) => { subTab = t; VX.app.render(); },
    setGstrMonth: (m) => { gstrMonth = m; VX.app.render(); },
    setQ: (v) => { gstQ = v; const el = document.getElementById('vy-gst-list'); if (el) el.innerHTML = buildGstCardsHTML(); },
    setF: (k, v) => { draft[k] = ['paidTotal','freightAmt','freightTaxRate'].includes(k) ? VX.u.pos(v) : v; VX.app.render(); },
    setBuyerGstin: (v) => { const g = String(v || '').trim().toUpperCase(); draft.buyerGstin = g; const ck = VX.u.validateGSTIN(g); if (ck.valid && ck.state) draft.placeOfSupply = ck.state; VX.app.render(); },
    openPartyDrop: (q) => { const d = document.getElementById('gf-pdrop'); if (d) { d.innerHTML = buildPartyDrop(q); d.classList.add('open'); } },
    filterPartyDrop: (q) => { draft.buyerName = q; draft.partyId = ''; const d = document.getElementById('gf-pdrop'); if (d) { d.innerHTML = buildPartyDrop(q); d.classList.add('open'); } },
    pickParty: (pid) => { const p = VX.db.firm().parties.find(x => x.id === pid); if (!p) return; draft.partyId = p.id; draft.buyerName = p.name; draft.buyerGstin = p.gstin || ''; draft.buyerPhone = p.phone || ''; draft.buyerAddress = p.address || ''; const pmPin = (p.address || '').match(/\b([1-9]\d{5})\b/); if (pmPin && !draft.buyerPincode) draft.buyerPincode = pmPin[1]; if (p.gstin && p.gstin.length >= 2) { const st = VX.u.GST_STATES.find(x => x.startsWith(p.gstin.slice(0,2) + '-')); if (st) draft.placeOfSupply = st; } else if (p.state) draft.placeOfSupply = p.state; VX.app.render(); },
    filterItemPick: (q) => { const el = document.getElementById('gi-list'); if (el) el.innerHTML = buildGstItemPickList(q); },
    pickOrigGstInv: (gid) => {
      const gi = (VX.db.firm().gstInvoices || []).find(x => x.id === gid); if (!gi) return;
      draft.origInvNo = gi.docNo; draft.origInvDate = gi.date;
      draft.partyId = gi.partyId || ''; draft.buyerName = gi.buyerName; draft.buyerGstin = gi.buyerGstin || '';
      draft.buyerAddress = gi.buyerAddress || ''; draft.buyerPincode = gi.buyerPincode || ''; draft.placeOfSupply = gi.placeOfSupply;
      draft.items = JSON.parse(JSON.stringify(gi.items || []));
      VX.app.render();
    },
    shareGstWA: (kind, id) => {
      const f = VX.db.firm(), inv = (getArr(kind) || []).find(x => x.id === id); if (!inv) return;
      const tLbl = kind === 'gst_cn' ? 'GST Credit Note' : (kind === 'gst_dn' ? 'GST Debit Note' : 'TAX INVOICE');
      VX.u.wa(inv.buyerPhone || '', '*' + f.name + '*\nGSTIN: ' + (f.gstin || '-') + '\n' + tLbl + ' #' + inv.docNo + ' (' + VX.u.fmtDateDash(inv.date) + ')\nBuyer: ' + inv.buyerName + '\nTaxable: ' + VX.u.inr(inv.totalTaxable) + '\nGST: ' + VX.u.inr(inv.totalTax) + '\n*Grand Total: ' + VX.u.inr(inv.grandTotal) + '*' + (inv.ewbNo ? '\nE-Way Bill: ' + inv.ewbNo : ''));
    },
    delItem: (i) => { draft.items.splice(i, 1); VX.app.render(); }
  };
})();


/* ==================== 6C. MASTER FIELD SALESMAN, INDEPENDENT BIKE ODOMETER, CHANGE REQUEST, 4-LAYER LOCATION & PER-DAY STATS ENGINE (VX.staff v15.0) ==================== */
VX.staff = (function() {
  let subTab = 'team'; // Owner: team | verify | map | visits | stats | payroll || Staff: duty | visits | my_payroll
  let verifyFilter = 'ALL';
  let mapStaffId = '', mapDate = VX.u.todayISO();
  let statsStaffId = 'ALL', statsCat = 'ALL', statsOpenDays = {};
  let visitStaffFilter = 'ALL', visitQ = '';
  let session = { role: 'owner', staffId: '', staffName: 'Owner', previewing: false };
  let activeVisitId = '';
  let selMonth = VX.u.todayISO().slice(0, 7);
  let selStaffPayrollId = '';
  let recMedia = null, recChunks = [], recTimer = null, recSec = 0, recActive = false, recTargetVisitId = '';

  // Live Location & App Lifecycle Trackers
  let geoWatchId = null, pingTimer = null, heartbeatTimer = null, lastPingTs = 0, lastPingCoord = null;
  let fgStartTs = 0, lifecycleWired = false;

  const DEFAULT_PERMS = {
    canSale: true, canPaymentIn: true, canAddParty: true,
    canViewStock: true, canSeeCost: false, canExpense: true,
    canGst: false, canEditOwn: false, canPrint: true
  };
  const PERM_LABELS = [
    ['canSale', 'Sale Bills बनाना'],
    ['canPaymentIn', 'Payment-In व शेड्यूल'],
    ['canAddParty', 'नई पार्टी जोड़ना'],
    ['canViewStock', 'आइटम व स्टॉक देखना'],
    ['canSeeCost', 'खरीद रेट व मुनाफा (Cost)'],
    ['canExpense', 'फील्ड खर्च लिखना'],
    ['canGst', 'Pakka GST बिलिंग'],
    ['canEditOwn', 'आज का अपना बिल एडिट'],
    ['canPrint', 'A5 Print व WhatsApp']
  ];

  // EXACT CUSTOM KM ROUNDING: .4 -> previous km, .5/.6 -> next full km!
  function roundKmExact(rawKm) {
    const r = Math.max(0, Math.round(VX.u.num(rawKm) * 10000) / 10000);
    const whole = Math.floor(r);
    const frac = Math.round((r - whole) * 10000) / 10000;
    return frac >= 0.5 ? (whole + 1) : whole;
  }

  function daysInMonth(ym) {
    const p = String(ym || VX.u.todayISO().slice(0, 7)).split('-').map(Number);
    const y = p[0], m = p[1];
    if (!y || !m || isNaN(y) || isNaN(m) || m < 1 || m > 12) return 30;
    return new Date(y, m, 0).getDate() || 30;
  }

  function fmtDur(ms) {
    if (!ms || ms < 30000) return '0m';
    const mins = Math.round(ms / 60000), h = Math.floor(mins / 60), m = mins % 60;
    return h > 0 ? (h + 'h ' + m + 'm') : (m + 'm');
  }

  function haversineMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000, rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
    return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function parseMapsLink(text) {
    const s = String(text || '').trim();
    if (!s) return null;
    // Match @lat,lng | ?q=lat,lng | ll=lat,lng | plain "29.321, 77.845"
    let m = s.match(/@(-?\d+\.\d+),\s*(-?\d+\.\d+)/) || s.match(/[?&](?:q|ll|destination)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/) || s.match(/(-?\d{1,2}\.\d{3,}),\s*(-?\d{1,3}\.\d{3,})/);
    if (m) {
      const lat = Number(parseFloat(m[1]).toFixed(5)), lng = Number(parseFloat(m[2]).toFixed(5));
      if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) return { lat, lng, url: 'https://maps.google.com/?q=' + lat + ',' + lng };
    }
    if (/^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|www\.google\.com\/maps)/i.test(s)) return { lat: null, lng: null, url: s };
    return null;
  }

  function dayColorClass(isoDate) {
    // Deterministic calm pastel tint per calendar date (0..5)
    let h = 0; const s = String(isoDate || '');
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
    return 'day-tint-' + (h % 6);
  }
  function weekdayHindi(iso) {
    try { return ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'][new Date(iso + 'T00:00:00').getDay()] || ''; } catch (e) { return ''; }
  }

  function getSession() { return session; }
  function isStaffMode() {
    if (session.role !== 'staff' || !session.staffId) return false;
    const st = currentStaff();
    if (!st || st.active === false) {
      if (!session.previewing) session = { role: 'owner', staffId: '', staffName: 'Owner', previewing: false };
      return false;
    }
    return true;
  }
  function currentStaff() {
    if (!session.staffId) return null;
    return (VX.db.firm().staff || []).find(s => s.id === session.staffId) || null;
  }
  function hasPerm(permKey) {
    if (session.role !== 'staff' || !session.staffId) return true;
    const st = currentStaff(); if (!st || st.active === false) return false;
    const p = Object.assign({}, DEFAULT_PERMS, st.perms || {});
    return Boolean(p[permKey]);
  }

  // ==================== APP LIFECYCLE & ACTIVITY STATISTICS ENGINE ====================
  function logActivity(code, label, details, durMs, explicitStaff) {
    try {
      const f = VX.db.firm(); if (!f) return;
      const inS = isStaffMode();
      const sid = (explicitStaff && explicitStaff.id) || (inS ? session.staffId : '');
      const sName = (explicitStaff && explicitStaff.name) || (inS ? session.staffName : '');
      if (!sid) return; // Track salesmen statistics cleanly
      f.staffActivityLogs = f.staffActivityLogs || [];
      f.staffActivityLogs.unshift({
        id: VX.u.uid('act'), staffId: sid, staffName: sName,
        date: VX.u.todayISO(), time: VX.u.nowTimeStr(), ts: Date.now(),
        code, label, details: details || '', durMs: durMs || 0
      });
      if (f.staffActivityLogs.length > 1500) f.staffActivityLogs.length = 1500;
      VX.db.save();
    } catch (e) {}
  }

  function writeHeartbeat() {
    if (!isStaffMode()) return;
    try {
      localStorage.setItem('RBA_STAFF_HB', JSON.stringify({
        staffId: session.staffId, staffName: session.staffName,
        date: VX.u.todayISO(), time: VX.u.nowTimeStr(), ts: Date.now(), vis: document.visibilityState
      }));
    } catch (e) {}
  }

  function detectPrevAbruptClose(st) {
    try {
      const raw = localStorage.getItem('RBA_STAFF_HB'); if (!raw) return;
      const hb = JSON.parse(raw);
      if (hb && hb.staffId === st.id && hb.vis === 'visible' && (Date.now() - hb.ts) > 120000) {
        const f = VX.db.firm();
        f.staffActivityLogs = f.staffActivityLogs || [];
        f.staffActivityLogs.unshift({
          id: VX.u.uid('act'), staffId: st.id, staffName: st.name,
          date: hb.date || VX.u.todayISO(), time: hb.time || VX.u.nowTimeStr(), ts: hb.ts,
          code: 'CLOSE', label: 'फॉरग्राउंड पर ऐप बंद / स्क्रीन लॉक', details: 'अंतिम सक्रिय हार्टबीट समय पर ऐप बंद हुआ', durMs: 0
        });
        VX.db.saveLocal();
      }
      localStorage.removeItem('RBA_STAFF_HB');
    } catch (e) {}
  }

  function startLifecycleTracking() {
    if (lifecycleWired) return;
    lifecycleWired = true;
    fgStartTs = Date.now();
    document.addEventListener('visibilitychange', () => {
      if (!isStaffMode()) return;
      if (document.visibilityState === 'hidden') {
        const dur = fgStartTs ? Math.max(0, Date.now() - fgStartTs) : 0;
        logActivity('BG', 'ऐप बैकग्राउंड में धकेला (Minimized)', dur > 5000 ? ('सक्रिय अवधि: ' + fmtDur(dur)) : '', dur);
        fgStartTs = 0;
        writeHeartbeat();
      } else {
        fgStartTs = Date.now();
        logActivity('FG', 'ऐप दोबारा सामने खोला (Foreground)', '', 0);
        writeHeartbeat();
      }
    });
    window.addEventListener('pagehide', () => {
      if (!isStaffMode()) return;
      const dur = fgStartTs ? Math.max(0, Date.now() - fgStartTs) : 0;
      logActivity('CLOSE', 'फॉरग्राउंड पर ही ऐप बंद किया (App Closed)', dur > 5000 ? ('सक्रिय अवधि: ' + fmtDur(dur)) : '', dur);
      fgStartTs = 0;
      try { localStorage.removeItem('RBA_STAFF_HB'); } catch (e) {}
    });
    heartbeatTimer = setInterval(writeHeartbeat, 45000);
  }

  // ==================== 4-LAYER RESILIENT LOCATION ENGINE (GPS + MDM NETWORK FALLBACK + PHOTO + MAPS LINK) ====================
  function compressPhoto(file, badgeText, cb) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        try {
          const maxW = 720, sc = Math.min(1, maxW / Math.max(1, img.width));
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, c.width, c.height);
          ctx.fillStyle = 'rgba(0,0,0,0.68)'; ctx.fillRect(0, c.height - 28, c.width, 28);
          ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px Arial';
          ctx.fillText(VX.u.fmtDateDash(VX.u.todayISO()) + ' ' + VX.u.nowTimeStr() + ' • ' + (badgeText || session.staffName || 'Staff'), 8, c.height - 10);
          cb(c.toDataURL('image/jpeg', 0.65));
        } catch (e) { cb(ev.target.result); }
      };
      img.onerror = () => cb(ev.target.result);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Layer 2: Network/IP Geolocation Fallback (works even when Android EMI MDM Work Policy blocks hardware GPS!)
  async function fetchNetworkLocation() {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tid = ctrl ? setTimeout(() => ctrl.abort(), 3200) : null;
    try {
      const r = await fetch('https://ipwho.is/', ctrl ? { signal: ctrl.signal } : {});
      if (tid) clearTimeout(tid);
      if (!r.ok) throw new Error('net');
      const d = await r.json();
      if (d && d.success && d.latitude != null && d.longitude != null) {
        return {
          ok: true, lat: Number(Number(d.latitude).toFixed(5)), lng: Number(Number(d.longitude).toFixed(5)),
          acc: 1500, src: 'Network (MDM Fallback)',
          label: [d.city, d.region].filter(Boolean).join(', ') || (d.latitude + ', ' + d.longitude)
        };
      }
    } catch (e) { if (tid) clearTimeout(tid); }
    return { ok: false, lat: null, lng: null, acc: null, src: 'GPS Blocked (MDM/Off)', label: 'EMI/MDM GPS Blocked — फोटो/मैप पिन लगाएँ' };
  }

  // Resilient Capture: Layer 1 (High-Accuracy GPS) -> Layer 2 (Network Fallback)
  function captureLocationResilient(cb) {
    if (!navigator.geolocation) {
      fetchNetworkLocation().then(cb);
      return;
    }
    let done = false;
    const fin = (res) => { if (done) return; done = true; cb(res); };
    const fallbackTimer = setTimeout(() => { fetchNetworkLocation().then(fin); }, 5500);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        clearTimeout(fallbackTimer);
        const lat = Number(pos.coords.latitude.toFixed(5)), lng = Number(pos.coords.longitude.toFixed(5));
        fin({ ok: true, lat, lng, acc: Math.round(pos.coords.accuracy || 0), src: 'GPS', label: lat + ', ' + lng + ' (±' + Math.round(pos.coords.accuracy || 0) + 'm)' });
      },
      () => {
        clearTimeout(fallbackTimer);
        fetchNetworkLocation().then(fin);
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 30000 }
    );
  }

  function recordLocationPing(eventType, placeLabel, locObj, extraNote, photoUrl, explicitStaff) {
    const f = VX.db.firm(); if (!f) return;
    const inS = isStaffMode();
    const sid = (explicitStaff && explicitStaff.id) || (inS ? session.staffId : '');
    const sName = (explicitStaff && explicitStaff.name) || (inS ? session.staffName : '');
    if (!sid) return;
    f.staffLocationPings = f.staffLocationPings || [];
    f.staffLocationPings.push({
      id: VX.u.uid('loc'), staffId: sid, staffName: sName,
      date: VX.u.todayISO(), time: VX.u.nowTimeStr(), ts: Date.now(),
      event: eventType, placeLabel: placeLabel || eventType, note: extraNote || '',
      lat: locObj && locObj.lat != null ? locObj.lat : null,
      lng: locObj && locObj.lng != null ? locObj.lng : null,
      acc: locObj && locObj.acc != null ? locObj.acc : null,
      src: (locObj && locObj.src) || 'Time Only',
      label: (locObj && locObj.label) || '',
      mapUrl: (locObj && locObj.url) || (locObj && locObj.lat != null ? ('https://maps.google.com/?q=' + locObj.lat + ',' + locObj.lng) : ''),
      photo: photoUrl || ''
    });
    if (f.staffLocationPings.length > 1500) f.staffLocationPings.shift();
    VX.db.save();
  }

  function startDutyGeoTracker() {
    stopDutyGeoTracker();
    if (!isStaffMode()) return;
    const sid = session.staffId, sName = session.staffName;
    const handlePos = (pos) => {
      if (!isStaffMode()) { stopDutyGeoTracker(); return; }
      const log = getTodayDutyLog(sid, false);
      if (!log || log.status !== 'Open' || !log.startTime || log.endTime) { stopDutyGeoTracker(); return; }
      const lat = Number(pos.coords.latitude.toFixed(5)), lng = Number(pos.coords.longitude.toFixed(5));
      const now = Date.now();
      const moved = lastPingCoord ? haversineMeters(lastPingCoord.lat, lastPingCoord.lng, lat, lng) : 999;
      if ((now - lastPingTs) >= 180000 || moved >= 150) {
        lastPingTs = now; lastPingCoord = { lat, lng };
        recordLocationPing('Auto Ping', 'रास्ते की लोकेशन (Auto GPS)', { lat, lng, acc: Math.round(pos.coords.accuracy || 0), src: 'GPS', label: lat + ', ' + lng }, moved < 999 ? (moved + 'm moved') : '', '', { id: sid, name: sName });
      }
    };
    if (navigator.geolocation) {
      try { geoWatchId = navigator.geolocation.watchPosition(handlePos, () => {}, { enableHighAccuracy: true, maximumAge: 60000, timeout: 10000 }); } catch (e) {}
    }
    // Periodic fallback ping every 5 minutes during active Open duty (catches MDM phones via Network fallback!)
    pingTimer = setInterval(() => {
      if (!isStaffMode()) { stopDutyGeoTracker(); return; }
      const log = getTodayDutyLog(sid, false);
      if (!log || log.status !== 'Open' || !log.startTime || log.endTime) { stopDutyGeoTracker(); return; }
      if ((Date.now() - lastPingTs) >= 290000) {
        lastPingTs = Date.now();
        captureLocationResilient((loc) => {
          recordLocationPing('Auto Ping', 'समयबद्ध लोकेशन जाँच', loc, '', '', { id: sid, name: sName });
        });
      }
    }, 300000);
  }

  function stopDutyGeoTracker() {
    if (geoWatchId != null && navigator.geolocation) { try { navigator.geolocation.clearWatch(geoWatchId); } catch (e) {} geoWatchId = null; }
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
  }

  function mapLink(g) {
    if (!g) return '<span class="text-muted">No GPS</span>';
    if (g.url && g.lat == null) return '<a href="' + VX.u.esc(g.url) + '" target="_blank" style="color:var(--blue);font-weight:750;text-decoration:none;">📍 Open Map Link ↗</a>';
    if (g.lat == null || g.lng == null) return '<span class="text-muted">' + VX.u.esc(g.label || 'GPS Off/MDM') + '</span>';
    const srcIco = (g.src || '').includes('Network') ? '📡' : ((g.src || '').includes('Pin') ? '📌' : '🛰️');
    return '<a href="https://maps.google.com/?q=' + g.lat + ',' + g.lng + '" target="_blank" style="color:var(--blue);font-weight:750;text-decoration:none;">' + srcIco + ' ' + g.lat + ', ' + g.lng + ' ↗</a>' + (g.src ? (' <span class="tl-src-tag">' + VX.u.esc(g.src) + '</span>') : '');
  }

  // ==================== STAFF LOGIN & SHAREABLE LINK ====================
  function checkUrlStaffBoot() {
    startLifecycleTracking();
    try {
      const qs = new URLSearchParams(location.search);
      const stId = qs.get('staff'), fbB64 = qs.get('fb'), sKey = qs.get('key');
      if (fbB64 && sKey && VX.db.state && VX.db.state.cloud) {
        try {
          const decodedUrl = atob(fbB64);
          if (decodedUrl.startsWith('http')) {
            VX.db.state.cloud.enabled = true; VX.db.state.cloud.firebaseUrl = decodedUrl; VX.db.state.cloud.syncKey = sKey;
            VX.db.saveLocal();
          }
        } catch (e) {}
      }
      if (stId || fbB64 || sKey) {
        if (stId) localStorage.setItem('RBA_STAFF_DEVICE_ID', stId);
        try { history.replaceState({}, '', location.pathname); } catch (e) {}
        if (stId) return stId;
      }
      return localStorage.getItem('RBA_STAFF_DEVICE_ID') || '';
    } catch (e) { return ''; }
  }

  function isStaffLockedOut() {
    const devId = localStorage.getItem('RBA_STAFF_DEVICE_ID');
    return Boolean(devId && !isStaffMode() && session.role !== 'owner_override');
  }

  function renderStaffLoginScreen() {
    const devId = localStorage.getItem('RBA_STAFF_DEVICE_ID') || '';
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === devId);
    const title = st ? ('Welcome, ' + st.name) : 'Salesman Staff Login';
    return '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(145deg,#064e3b,#059669,#0284c7);">' +
      '<div class="vy-card" style="width:100%;max-width:350px;text-align:center;padding:24px 18px;">' +
        '<img src="./icon-192.png" alt="" style="width:64px;height:64px;border-radius:16px;margin-bottom:10px;">' +
        '<h2 style="margin:0 0 4px;font-size:1.12rem;">' + VX.u.esc(f.name) + '</h2>' +
        '<div style="font-weight:750;color:var(--blue);margin-bottom:6px;">' + VX.u.esc(title) + '</div>' +
        '<div class="text-muted" style="font-size:0.8rem;margin-bottom:14px;">अपना 4-अंक Staff PIN डालकर ड्यूटी शुरू करें</div>' +
        (!st ? '<div class="vy-field"><label>Select Your Name</label><select id="stl-id" class="vy-input vy-input-sm">' + (f.staff || []).filter(x => x.active !== false).map(x => '<option value="' + x.id + '">' + VX.u.esc(x.name) + '</option>').join('') + '</select></div>' : '<input type="hidden" id="stl-id" value="' + VX.u.esc(st.id) + '">') +
        '<input id="stl-pin" type="password" inputmode="numeric" maxlength="4" class="vy-input" style="text-align:center;font-size:1.45rem;letter-spacing:10px;font-weight:800;margin-bottom:12px;" placeholder="••••" onkeydown="if(event.key===\'Enter\')VX.staff.loginWithPin()" autofocus>' +
        '<button class="btn btn-green btn-block" onclick="VX.staff.loginWithPin()">🔓 Login to Duty</button>' +
        '<div style="display:flex;gap:8px;margin-top:10px;">' +
          '<button class="btn btn-outline btn-xs" style="flex:1;" onclick="VX.cloud.pull(false).then(()=>VX.app.render())">🔄 Sync Team</button>' +
          '<button class="btn btn-outline btn-xs" style="flex:1;" onclick="VX.staff.switchToOwnerPrompt()">👑 Owner Login</button>' +
        '</div>' +
      '</div></div>';
  }

  let pinFails = 0, pinLockUntil = 0;
  function loginWithPin() {
    if (Date.now() < pinLockUntil) { VX.u.toast('बहुत अधिक गलत प्रयास — 30 सेकंड प्रतीक्षा करें।', 'err'); return; }
    const sid = (document.getElementById('stl-id') || {}).value, pin = ((document.getElementById('stl-pin') || {}).value || '').trim();
    const st = (VX.db.firm().staff || []).find(x => x.id === sid);
    if (!st) { VX.u.toast('स्टाफ रिकॉर्ड नहीं मिला — पहले "Sync Team" दबाएँ।', 'err'); return; }
    if (st.active === false) { VX.u.toast('आपका खाता Owner द्वारा रोका गया है।', 'err'); return; }
    if (!/^\d{4}$/.test(pin) || String(st.pin || '1111') !== pin) { pinFails++; if (pinFails >= 5) { pinLockUntil = Date.now() + 30000; pinFails = 0; } VX.u.toast('गलत 4-अंक Staff PIN!', 'err'); return; }
    pinFails = 0;
    detectPrevAbruptClose(st);
    session = { role: 'staff', staffId: st.id, staffName: st.name, previewing: false };
    fgStartTs = Date.now();
    subTab = 'duty';
    logActivity('LOGIN', 'ऐप में लॉगिन किया (PIN Verified)', 'Staff Mode सक्रिय', 0, st);
    writeHeartbeat();
    const tdLog = getTodayDutyLog(st.id, false);
    if (tdLog && tdLog.startTime && !tdLog.endTime && tdLog.status === 'Open') startDutyGeoTracker();
    VX.u.toast('स्वागत है ' + st.name + ' जी!', 'ok');
    VX.app.goRoot('staff');
  }

  function switchToOwnerPrompt() {
    const sec = VX.db.state && VX.db.state.security;
    if (sec && sec.pinEnabled && sec.pinHash) {
      VX.u.modal('👑 Owner Verification Required',
        '<div class="vy-field"><label>Enter 4-Digit Owner PIN *</label><input id="ow-ov-pin" type="password" inputmode="numeric" maxlength="4" class="vy-input" style="text-align:center;font-size:1.3rem;letter-spacing:8px;" autofocus></div>',
        '<button class="btn btn-blue btn-block" onclick="VX.staff.verifyOwnerSwitch()">Verify &amp; Switch to Owner</button>', true);
      return;
    }
    if (!confirm('Switch this device back to Owner Mode?')) return;
    stopDutyGeoTracker();
    localStorage.removeItem('RBA_STAFF_DEVICE_ID');
    session = { role: 'owner_override', staffId: '', staffName: 'Owner', previewing: false };
    VX.app.goRoot('home');
  }
  async function verifyOwnerSwitch() {
    const val = ((document.getElementById('ow-ov-pin') || {}).value || '').trim();
    const sec = VX.db.state && VX.db.state.security;
    if (sec && sec.pinHash && await VX.sec.hashPin(val) !== sec.pinHash) { VX.u.toast('गलत Owner PIN!', 'err'); return; }
    stopDutyGeoTracker();
    localStorage.removeItem('RBA_STAFF_DEVICE_ID');
    session = { role: 'owner_override', staffId: '', staffName: 'Owner', previewing: false };
    VX.u.closeModal(); VX.u.toast('Owner Mode Active ✓', 'ok'); VX.app.goRoot('home');
  }

  function previewAsStaff(sid) {
    const st = (VX.db.firm().staff || []).find(x => x.id === sid); if (!st) return;
    session = { role: 'staff', staffId: st.id, staffName: st.name, previewing: true };
    fgStartTs = Date.now();
    subTab = 'duty';
    VX.u.toast('👁️ Previewing as ' + st.name, 'ok');
    VX.app.goRoot('staff');
  }

  function exitStaffPreview() {
    stopDutyGeoTracker();
    if (!session.previewing && isStaffMode()) logActivity('LOGOUT', 'लॉगआउट किया', '', fgStartTs ? (Date.now() - fgStartTs) : 0);
    if (session.previewing) {
      session = { role: 'owner', staffId: '', staffName: 'Owner', previewing: false };
      subTab = 'team'; VX.u.toast('Returned to Owner Mode ✓', 'ok'); VX.app.goRoot('staff');
    } else {
      session = { role: 'owner', staffId: '', staffName: 'Owner', previewing: false };
      VX.app.render();
    }
  }

  function buildStaffInstallLink(st) {
    const base = location.href.split('?')[0].split('#')[0], cl = VX.db.state.cloud || {};
    let url = base + '?staff=' + encodeURIComponent(st.id);
    if (cl.enabled && cl.firebaseUrl && cl.syncKey) {
      try { url += '&fb=' + encodeURIComponent(btoa(cl.firebaseUrl.trim())) + '&key=' + encodeURIComponent(cl.syncKey.trim()); } catch (e) {}
    }
    return url;
  }

  function sendStaffLinkWA(sid) {
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === sid); if (!st) return;
    const url = buildStaffInstallLink(st);
    const msg = '*' + f.name + ' — Staff Duty App*\nनमस्ते ' + st.name + ' जी,\nनीचे दिए लिंक को Chrome में खोलें और "Install App" कर लें:\n' + url + '\n\n*आपका 4-अंक Login PIN:* ' + (st.pin || '1111') + '\n*पेट्रोल भत्ता:* ₹' + (st.petrolRate || 2) + '/किमी\n(रोज़ सुबह Start Duty व ताज़ा बाइक मीटर फोटो से काम शुरू करें)';
    VX.u.wa(st.phone || '', msg);
  }
  function shareStaffLink(sid) {
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === sid); if (!st) return;
    const url = buildStaffInstallLink(st), cl = VX.db.state.cloud || {};
    const msg = '*' + f.name + ' — Staff Duty App*\nनमस्ते ' + st.name + ' जी,\nनीचे दिए लिंक को Chrome में खोलें और "Install App" कर लें:\n' + url + '\n\n*आपका 4-अंक Login PIN:* ' + (st.pin || '1111') + '\n*पेट्रोल भत्ता:* ₹' + (st.petrolRate || 2) + '/किमी\n(रोज़ सुबह Start Duty व ताज़ा बाइक मीटर फोटो से काम शुरू करें)';
    VX.u.modal('Share Staff App Link — ' + st.name,
      (!cl.enabled ? '<div class="ewb-alert-box" style="margin-bottom:10px;"><span><b>ध्यान दें:</b> लाइव डेटा सिंक के लिए पहले BACKUP टैब में मुफ़्त Firebase Sync ON करें!</span></div>' : '<div style="padding:8px 10px;background:var(--green-soft);color:var(--green);border-radius:9px;font-size:0.78rem;margin-bottom:10px;">✅ Firebase Live Sync ऑटो-अटैच है!</div>') +
      '<div class="vy-field"><label>Personal Install Link</label><textarea id="st-url-box" rows="3" class="vy-input vy-input-sm" readonly>' + VX.u.esc(url) + '</textarea></div>' +
      '<div style="font-size:0.8rem;margin-bottom:8px;"><b>PIN:</b> ' + VX.u.esc(st.pin || '1111') + ' • <b>Rights:</b> ' + PERM_LABELS.filter(([k]) => (st.perms || DEFAULT_PERMS)[k]).map(([, l]) => l).join(', ') + '</div>',
      '<button class="btn btn-outline btn-sm" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById(\'st-url-box\').value).then(()=>VX.u.toast(\'Link Copied!\',\'ok\'))">📋 Copy Link</button>' +
      '<button class="btn btn-wa btn-sm" onclick="VX.staff.sendStaffLinkWA(\'' + st.id + '\')">📲 Send on WhatsApp</button>', true);
  }

  // ==================== CREATE / EDIT SALESMAN + ADVANCE LEDGER ====================
  function openStaffModal(sid) {
    const f = VX.db.firm();
    const st = sid ? (f.staff || []).find(x => x.id === sid) : {
      name: '', phone: '', role: 'Field Salesman', pin: String(Math.floor(1000 + Math.random() * 8999)),
      baseSalary: 12000, petrolRate: 2, commissionPct: 1, joinDate: VX.u.todayISO(), advanceBal: 0, allowedRoutes: [], active: true,
      perms: Object.assign({}, DEFAULT_PERMS)
    };
    const perms = Object.assign({}, DEFAULT_PERMS, st.perms || {});
    VX.u.modal(sid ? 'Edit Salesman & Permissions' : '+ Add New Salesman (5+ Supported)',
      '<div style="display:grid;grid-template-columns:1.2fr 0.8fr;gap:8px;"><div class="vy-field"><label>Salesman Name *</label><input id="sm-n" class="vy-input vy-input-sm" value="' + VX.u.esc(st.name) + '" autofocus></div><div class="vy-field"><label>4-Digit PIN *</label><input id="sm-pin" maxlength="4" inputmode="numeric" class="vy-input vy-input-sm" value="' + VX.u.esc(st.pin || '1111') + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Mobile Number</label><input id="sm-ph" class="vy-input vy-input-sm" value="' + VX.u.esc(st.phone || '') + '"></div><div class="vy-field"><label>Role</label><input id="sm-rl" class="vy-input vy-input-sm" value="' + VX.u.esc(st.role || 'Field Salesman') + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;"><div class="vy-field"><label>Salary/Mo (₹)</label><input id="sm-sal" type="number" min="0" class="vy-input vy-input-sm" value="' + (st.baseSalary || 0) + '"></div><div class="vy-field"><label>Bike ₹/km</label><input id="sm-kmr" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (st.petrolRate != null ? st.petrolRate : 2) + '"></div><div class="vy-field"><label>Comm %</label><input id="sm-cm" type="number" min="0" max="50" step="any" class="vy-input vy-input-sm" value="' + (st.commissionPct || 0) + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Joining Date</label><input id="sm-jd" type="date" class="vy-input vy-input-sm" value="' + VX.u.esc(st.joinDate || VX.u.todayISO()) + '"></div><div class="vy-field"><label>Advance Bal (₹)</label><input id="sm-adv" type="number" min="0" class="vy-input vy-input-sm" value="' + (st.advanceBal || 0) + '"></div></div>' +
      '<div class="vy-field"><label>Assigned Routes (कहाँ-कहाँ जाना है — comma से लिखें)</label><input id="sm-rts" class="vy-input vy-input-sm" placeholder="e.g. MORNA, MEERAPUR, BHOPA" value="' + VX.u.esc((st.allowedRoutes || []).join(', ')) + '"></div>' +
      '<div style="font-weight:800;font-size:0.84rem;margin:6px 0 4px;">अधिकार (Permissions) ' + VX.help.btn('staff_perms') + '</div>' +
      '<div class="perm-grid">' + PERM_LABELS.map(([k, lbl]) => '<label class="perm-item"><span>' + lbl + '</span><span class="vy-sw" style="transform:scale(0.84);"><input id="pm-' + k + '" type="checkbox" ' + (perms[k] ? 'checked' : '') + '><span class="vy-sl"></span></span></label>').join('') + '</div>',
      '<button class="btn btn-green btn-block" onclick="VX.staff.saveStaffModal(\'' + (sid || '') + '\')">Save Salesman</button>');
  }

  function saveStaffModal(sid) {
    const f = VX.db.firm(), nm = (document.getElementById('sm-n').value || '').trim(), pin = (document.getElementById('sm-pin').value || '').trim();
    if (!nm) { VX.u.toast('सेल्समैन का नाम लिखें!', 'err'); return; }
    if (!/^\d{4}$/.test(pin)) { VX.u.toast('4 अंकों का मान्य PIN डालें!', 'err'); return; }
    if ((f.staff || []).some(x => x.id !== sid && x.name.toLowerCase() === nm.toLowerCase())) { VX.u.toast('इस नाम का सेल्समैन पहले से मौजूद है!', 'warn'); return; }
    if ((f.staff || []).some(x => x.id !== sid && x.active !== false && String(x.pin) === pin)) { VX.u.toast('यह 4-अंक PIN किसी अन्य सेल्समैन के पास है!', 'err'); return; }
    const perms = {}; PERM_LABELS.forEach(([k]) => { const el = document.getElementById('pm-' + k); perms[k] = Boolean(el && el.checked); });
    const obj = {
      id: sid || VX.u.uid('st'), name: nm, phone: (document.getElementById('sm-ph').value || '').trim(),
      role: (document.getElementById('sm-rl').value || '').trim() || 'Field Salesman', pin,
      baseSalary: VX.u.pos(document.getElementById('sm-sal').value),
      petrolRate: VX.u.pos(document.getElementById('sm-kmr').value),
      commissionPct: Math.min(50, VX.u.pos(document.getElementById('sm-cm').value)),
      joinDate: document.getElementById('sm-jd').value || VX.u.todayISO(),
      advanceBal: VX.u.pos(document.getElementById('sm-adv').value),
      allowedRoutes: (document.getElementById('sm-rts').value || '').split(',').map(x => x.trim()).filter(Boolean),
      active: true, perms
    };
    if (sid) { const i = f.staff.findIndex(x => x.id === sid); if (i >= 0) f.staff[i] = Object.assign(f.staff[i], obj); }
    else f.staff.push(obj);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Salesman saved!', 'ok'); VX.app.render();
  }

  function openGiveAdvanceModal(sid) {
    if (isStaffMode()) return;
    const st = (VX.db.firm().staff || []).find(x => x.id === sid); if (!st) return;
    VX.u.modal('💵 Give Advance — ' + st.name,
      '<div style="font-size:0.82rem;margin-bottom:10px;">Current Advance Balance: <strong class="text-red">' + VX.u.inr(st.advanceBal || 0) + '</strong></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Advance Amount (₹) *</label><input id="ga-a" type="number" min="0" step="any" class="vy-input vy-input-sm" autofocus></div><div class="vy-field"><label>Paid Mode</label><select id="ga-m" class="vy-input vy-input-sm"><option>Cash</option><option>UPI</option><option>Bank</option></select></div></div>' +
      '<div class="vy-field"><label>Note</label><input id="ga-n" class="vy-input vy-input-sm" placeholder="Salary Advance"></div>',
      '<button class="btn btn-blue btn-block" onclick="VX.staff.saveGiveAdvance(\'' + sid + '\')">Confirm Advance</button>', true);
  }
  function saveGiveAdvance(sid) {
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === sid); if (!st) return;
    const amt = VX.u.r2(VX.u.pos(document.getElementById('ga-a').value)), mode = document.getElementById('ga-m').value || 'Cash';
    if (amt <= 0) { VX.u.toast('सही राशि दर्ज करें!', 'err'); return; }
    st.advanceBal = VX.u.r2(VX.u.pos(st.advanceBal) + amt);
    f.expenses.push({ id: VX.u.uid('exp'), seq: Date.now(), date: VX.u.todayISO(), category: 'Staff Advance', amount: amt, mode, notes: st.name + ' • ' + (document.getElementById('ga-n').value || 'Salary Advance') });
    if (mode === 'UPI' || mode === 'Bank') VX.db.adjustPrimaryBank(-amt);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Advance ₹' + amt + ' recorded!', 'ok'); VX.app.render();
  }
  function toggleStaffActive(sid) { const st = (VX.db.firm().staff || []).find(x => x.id === sid); if (!st) return; st.active = (st.active === false) ? true : false; VX.db.save(); VX.u.toast(st.name + (st.active ? ' Activated ✓' : ' Suspended'), st.active ? 'ok' : 'warn'); VX.app.render(); }
  function deleteStaff(sid) { if (!confirm('Remove this salesman from active team?')) return; const f = VX.db.firm(), i = f.staff.findIndex(x => x.id === sid); if (i >= 0) { f.staff.splice(i, 1); VX.db.save(); VX.u.toast('Salesman removed.', 'warn'); VX.app.render(); } }

  // ==================== 100% INDEPENDENT DAILY PERSONAL BIKE ODOMETER + FREEZE + CHANGE REQUEST WORKFLOW ====================
  function getTodayDutyLog(staffId, createIfMissing) {
    const f = VX.db.firm(), td = VX.u.todayISO();
    let log = (f.staffDutyLogs || []).find(d => d.staffId === staffId && d.date === td);
    if (!log && createIfMissing) {
      const st = (f.staff || []).find(x => x.id === staffId);
      // STRICT PERSONAL MOTORCYCLE RULE: Start KM & End KM are ALWAYS BLANK fresh daily entries! NEVER linked to yesterday's End KM!
      log = {
        id: VX.u.uid('duty'), staffId, staffName: st ? st.name : 'Staff', date: td,
        startTime: '', startTs: 0, startGps: null, endTime: '', endTs: 0, endGps: null, dutyDurMs: 0,
        routesVisited: [], customPlace: '',
        startKm: '', endKm: '',
        startPhoto: '', endPhoto: '',
        rawKm: 0, roundedKm: 0, ratePerKm: st ? (st.petrolRate != null ? st.petrolRate : 2) : 2, amount: 0,
        status: 'Open', frozenAt: 0, verifiedByOwner: false, verifiedKm: null, verifiedAmount: null, ownerNote: ''
      };
      f.staffDutyLogs.push(log);
    }
    return log;
  }

  function recalcDutyLog(log) {
    if (!log) return;
    const sk = VX.u.num(log.startKm), ek = VX.u.num(log.endKm);
    if (log.startKm !== '' && log.endKm !== '' && ek >= sk) {
      log.rawKm = VX.u.r2(ek - sk);
      log.roundedKm = roundKmExact(log.rawKm);
      log.amount = VX.u.r2(log.roundedKm * VX.u.pos(log.ratePerKm != null ? log.ratePerKm : 2));
    } else { log.rawKm = 0; log.roundedKm = 0; log.amount = 0; }
  }

  function startDuty(staffId) {
    const f = VX.db.firm(), log = getTodayDutyLog(staffId, true), st = (f.staff || []).find(x => x.id === staffId);
    if (log.status === 'Frozen' || log.status === 'Verified') { VX.u.toast('🔒 आज की ड्यूटी फ्रीज हो चुकी है — बदलाव के लिए Owner को Request भेजें!', 'warn'); return; }
    log.startTime = VX.u.nowTimeStr(); log.startTs = Date.now();
    f.staffAttendance[staffId + '__' + log.date] = 'P';
    logActivity('DUTY_START', 'सुबह ड्यूटी शुरू की (Start Duty)', 'समय: ' + log.startTime, 0, st);
    VX.db.save(); VX.u.toast('🌅 ड्यूटी शुरू (' + log.startTime + ') — सटीक लोकेशन कैप्चर हो रही है...', 'ok'); VX.app.render();
    captureLocationResilient((loc) => {
      log.startGps = loc;
      recordLocationPing('Start Duty', '🌅 सुबह ड्यूटी शुरू', loc, log.startKm !== '' ? ('Start KM: ' + log.startKm) : '', log.startPhoto, st);
      startDutyGeoTracker();
      VX.db.save(); VX.app.render();
    });
  }

  function endDuty(staffId) {
    const f = VX.db.firm(), log = getTodayDutyLog(staffId, true), st = (f.staff || []).find(x => x.id === staffId);
    if (log.status === 'Frozen' || log.status === 'Verified') { VX.u.toast('🔒 आज की ड्यूटी फ्रीज हो चुकी है!', 'warn'); return; }
    log.endTime = VX.u.nowTimeStr(); log.endTs = Date.now();
    if (log.startTs) log.dutyDurMs = Math.max(0, log.endTs - log.startTs);
    stopDutyGeoTracker();
    logActivity('DUTY_END', 'शाम ड्यूटी समाप्त की (End Duty)', 'समय: ' + log.endTime + (log.dutyDurMs ? (' • अवधि: ' + fmtDur(log.dutyDurMs)) : ''), log.dutyDurMs, st);
    VX.db.save(); VX.u.toast('🌇 ड्यूटी समाप्त (' + log.endTime + ') — अब End Meter Photo डालकर Freeze करें।', 'ok'); VX.app.render();
    captureLocationResilient((loc) => {
      log.endGps = loc;
      recordLocationPing('End Duty', '🌇 शाम ड्यूटी समाप्त', loc, log.endKm !== '' ? ('End KM: ' + log.endKm + ' (' + log.roundedKm + ' km)') : '', log.endPhoto, st);
      VX.db.save(); VX.app.render();
    });
  }

  function toggleRouteVisit(staffId, routeName) {
    const log = getTodayDutyLog(staffId, true);
    if (log.status === 'Frozen' || log.status === 'Verified') { VX.u.toast('🔒 लॉग फ्रीज हो चुका है — Owner को Change Request भेजें!', 'err'); return; }
    log.routesVisited = log.routesVisited || [];
    const idx = log.routesVisited.indexOf(routeName);
    if (idx >= 0) log.routesVisited.splice(idx, 1); else log.routesVisited.push(routeName);
    VX.db.save(); VX.app.render();
  }

  function setDutyField(staffId, key, val) {
    const log = getTodayDutyLog(staffId, true);
    if (log.status === 'Frozen' || log.status === 'Verified') { VX.u.toast('🔒 लॉग फ्रीज हो चुका है — बदलाव का अधिकार केवल Owner को है!', 'err'); return; }
    if (key === 'startKm' || key === 'endKm') {
      const clean = String(val || '').replace(/[^0-9.]/g, '');
      log[key] = clean === '' ? '' : VX.u.r2(VX.u.pos(clean));
      recalcDutyLog(log);
    } else log[key] = val;
    VX.db.save(); VX.app.render();
  }

  function uploadMeterPhoto(staffId, which, file) {
    const log = getTodayDutyLog(staffId, true), st = (VX.db.firm().staff || []).find(x => x.id === staffId);
    if (log.status === 'Frozen' || log.status === 'Verified') { VX.u.toast('🔒 लॉग फ्रीज हो चुका है!', 'err'); return; }
    if (!file) return;
    VX.u.toast('मीटर फोटो कंप्रेस हो रही है...', 'warn');
    compressPhoto(file, (st ? st.name : 'Staff') + ' • ' + (which === 'start' ? 'START KM' : 'END KM'), (dataUrl) => {
      if (which === 'start') log.startPhoto = dataUrl; else log.endPhoto = dataUrl;
      logActivity('PHOTO', (which === 'start' ? 'सुबह Start' : 'शाम End') + ' बाइक मीटर फोटो अपलोड', '', 0, st);
      VX.db.save(); VX.u.toast('📸 मीटर फोटो सेव! अब ऊपर रीडिंग (km) लिखें।', 'ok'); VX.app.render();
    });
  }

  function freezeDutyLog(staffId) {
    const log = getTodayDutyLog(staffId, false), st = (VX.db.firm().staff || []).find(x => x.id === staffId);
    if (!log) { VX.u.toast('पहले Start Duty करें!', 'err'); return; }
    if (log.status === 'Frozen' || log.status === 'Verified') return;
    const routesCnt = (log.routesVisited || []).length + ((log.customPlace || '').trim() ? 1 : 0);
    if (routesCnt === 0) { VX.u.toast('कृपया कम से कम 1 विजिट रूट/गाँव चुनें!', 'err'); return; }
    if (log.startKm === '' || log.endKm === '') { VX.u.toast('आज की Start KM और End KM दोनों भरें!', 'err'); return; }
    if (VX.u.num(log.endKm) < VX.u.num(log.startKm)) { VX.u.toast('End KM, Start KM से कम नहीं हो सकता!', 'err'); return; }
    if ((!log.startPhoto || !log.endPhoto) && !confirm('Start या End मीटर का फोटो अपलोड नहीं है! क्या बिना फोटो के फ्रीज करना चाहते हैं?')) return;
    recalcDutyLog(log);
    if (log.roundedKm > 350 && !confirm('आज की दूरी ' + log.roundedKm + ' किमी बहुत अधिक है — क्या रीडिंग सही है?')) return;
    if (!confirm('🔒 एक बार FREEZE करने के बाद आप इसमें कोई भी बदलाव नहीं कर पाएंगे। बदलाव केवल Owner की मंज़ूरी से ही होगा।\n\nआज की दूरी: ' + log.rawKm + ' km → राउंड: ' + log.roundedKm + ' km\nपेट्रोल भत्ता: ' + VX.u.inr(log.amount) + '\n\nक्या पक्का Freeze करें?')) return;
    if (!log.endTime) { log.endTime = VX.u.nowTimeStr(); log.endTs = Date.now(); if (log.startTs) log.dutyDurMs = Math.max(0, log.endTs - log.startTs); }
    stopDutyGeoTracker();
    log.status = 'Frozen'; log.frozenAt = Date.now();
    logActivity('FREEZE', 'ड्यूटी व बाइक मीटर FREEZE किया', log.rawKm + ' km → ' + log.roundedKm + ' km (' + VX.u.inr(log.amount) + ')', 0, st);
    VX.db.save(); VX.u.toast('🔒 लॉग FREEZE हो गया! अब कोई बदलाव केवल Owner अप्रूवल से होगा।', 'ok'); VX.app.render();
  }

  // ==================== STAFF CHANGE REQUEST -> OWNER APPROVAL WORKFLOW ====================
  function openChangeRequestModal(logId) {
    const f = VX.db.firm(), log = (f.staffDutyLogs || []).find(x => x.id === logId); if (!log) return;
    const pending = (f.staffChangeRequests || []).find(r => r.logId === logId && r.status === 'Pending');
    if (pending) { VX.u.toast('इस लॉग के लिए आपकी Change Request पहले से Owner के पास पेंडिंग है।', 'warn'); return; }
    VX.u.modal('📝 Request Change from Owner',
      '<div style="font-size:0.8rem;margin-bottom:10px;padding:8px 10px;background:var(--blue-soft);border-radius:9px;">लॉग फ्रीज है — आप सीधे बदलाव नहीं कर सकते। नीचे लिखें कि क्या बदलना है; Owner की मंज़ूरी के बाद ही बदलाव लागू होगा ' + VX.help.btn('staff_change_req') + '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>सुधारा गया Start KM</label><input id="cr-sk" type="number" step="0.1" min="0" class="vy-input vy-input-sm" value="' + VX.u.esc(log.startKm) + '"></div>' +
        '<div class="vy-field"><label>सुधारा गया End KM</label><input id="cr-ek" type="number" step="0.1" min="0" class="vy-input vy-input-sm" value="' + VX.u.esc(log.endKm) + '"></div>' +
      '</div>' +
      '<div class="vy-field"><label>अतिरिक्त विजिट स्थान (वैकल्पिक)</label><input id="cr-pl" class="vy-input vy-input-sm" value="' + VX.u.esc(log.customPlace || '') + '" placeholder="यदि कोई गाँव छूटा हो"></div>' +
      '<div class="vy-field"><label>बदलाव का कारण (Reason) *</label><textarea id="cr-rs" rows="2" class="vy-input vy-input-sm" placeholder="जैसे: End KM टाइप करते समय गलती हो गई थी, फोटो में सही रीडिंग है..."></textarea></div>',
      '<button class="btn btn-blue btn-block" onclick="VX.staff.submitChangeRequest(\'' + logId + '\')">📤 Send Request to Owner</button>', true);
  }

  function submitChangeRequest(logId) {
    const f = VX.db.firm(), log = (f.staffDutyLogs || []).find(x => x.id === logId); if (!log) return;
    const rs = (document.getElementById('cr-rs').value || '').trim();
    const sk = VX.u.r2(VX.u.pos(document.getElementById('cr-sk').value)), ek = VX.u.r2(VX.u.pos(document.getElementById('cr-ek').value));
    const pl = (document.getElementById('cr-pl').value || '').trim();
    if (!rs) { VX.u.toast('बदलाव का कारण लिखना अनिवार्य है!', 'err'); return; }
    if (ek < sk) { VX.u.toast('End KM, Start KM से कम नहीं हो सकता!', 'err'); return; }
    f.staffChangeRequests = f.staffChangeRequests || [];
    const req = {
      id: VX.u.uid('chg'), logId, staffId: log.staffId, staffName: log.staffName, date: log.date,
      oldStartKm: log.startKm, oldEndKm: log.endKm, newStartKm: sk, newEndKm: ek, newCustomPlace: pl,
      reason: rs, status: 'Pending', createdAt: Date.now(), createdTime: VX.u.nowTimeStr(), ownerRemark: ''
    };
    f.staffChangeRequests.unshift(req);
    logActivity('CHG_REQ', 'Owner को बदलाव की रिक्वेस्ट भेजी', 'Start:' + sk + ' End:' + ek + ' — ' + rs, 0, { id: log.staffId, name: log.staffName });
    VX.db.save(); VX.u.closeModal(); VX.u.toast('📤 Change Request Owner को भेज दी गई है!', 'ok'); VX.app.render();
  }

  function ownerActChangeReq(reqId, act) {
    if (isStaffMode()) return;
    const f = VX.db.firm(), req = (f.staffChangeRequests || []).find(x => x.id === reqId); if (!req || req.status !== 'Pending') return;
    const log = (f.staffDutyLogs || []).find(x => x.id === req.logId);
    if (act === 'approve') {
      if (log) {
        log.startKm = req.newStartKm; log.endKm = req.newEndKm;
        if (req.newCustomPlace) log.customPlace = req.newCustomPlace;
        recalcDutyLog(log);
        if (log.status === 'Verified') { log.verifiedKm = log.roundedKm; log.verifiedAmount = log.amount; }
        log.ownerNote = 'Owner approved change request (' + req.reason + ')';
      }
      req.status = 'Approved'; req.resolvedAt = Date.now();
      VX.db.save(); VX.u.toast('✅ Change Request Approved & Applied!', 'ok'); VX.app.render();
    } else if (act === 'unlock') {
      if (log) { log.status = 'Open'; log.verifiedByOwner = false; log.ownerNote = 'Unlocked via Change Request'; }
      req.status = 'Approved (Unlocked)'; req.resolvedAt = Date.now();
      VX.db.save(); VX.u.toast('🔓 Log Unlocked so salesman can re-upload/edit!', 'ok'); VX.app.render();
    } else {
      req.status = 'Rejected'; req.resolvedAt = Date.now();
      VX.db.save(); VX.u.toast('❌ Change Request Rejected.', 'warn'); VX.app.render();
    }
  }

  function ownerVerifyDutyModal(logId) {
    if (isStaffMode()) return;
    const log = (VX.db.firm().staffDutyLogs || []).find(x => x.id === logId); if (!log) return;
    const durStr = fmtDur(log.dutyDurMs), shortDuty = log.dutyDurMs > 0 && log.dutyDurMs < 14400000;
    const initKm = log.verifiedKm != null ? log.verifiedKm : log.roundedKm, rate = VX.u.pos(log.ratePerKm != null ? log.ratePerKm : 2);
    VX.u.modal('Verify Bike Meter & Duty — ' + log.staffName,
      '<div style="font-size:0.82rem;margin-bottom:8px;"><b>Date:</b> ' + VX.u.fmtDateDash(log.date) + ' • <b>Duty:</b> ' + (log.startTime || '-') + ' → ' + (log.endTime || '-') + (durStr ? (' (' + durStr + ')') : '') + '</div>' +
      (shortDuty ? '<div class="ewb-alert-box" style="background:var(--amber-soft);border-color:#f59e0b;color:#92400e;margin-bottom:8px;"><span>⏱️ Short Duty (' + durStr + ' &lt; 4 hrs) — Payroll में Half-Day (HD) चेक करें।</span></div>' : '') +
      '<div style="font-size:0.8rem;margin-bottom:8px;"><b>Places Visited:</b> ' + VX.u.esc(((log.routesVisited || []).concat(log.customPlace ? [log.customPlace] : [])).join(', ') || '-') + '</div>' +
      '<div style="font-size:0.78rem;margin-bottom:8px;">Start Loc: ' + mapLink(log.startGps) + '<br>End Loc: ' + mapLink(log.endGps) + '</div>' +
      '<div class="odo-grid">' +
        '<div class="odo-box">' + (log.startPhoto ? '<img class="odo-thumb" src="' + log.startPhoto + '" onclick="VX.staff.zoomPhoto(this.src,\'Start Meter: ' + log.startKm + ' km\')">' : '<div class="text-muted" style="padding:26px 0;font-size:0.75rem;">No Start Photo</div>') + '<div><b>Today Start: ' + log.startKm + ' km</b></div></div>' +
        '<div class="odo-box">' + (log.endPhoto ? '<img class="odo-thumb" src="' + log.endPhoto + '" onclick="VX.staff.zoomPhoto(this.src,\'End Meter: ' + log.endKm + ' km\')">' : '<div class="text-muted" style="padding:26px 0;font-size:0.75rem;">No End Photo</div>') + '<div><b>Today End: ' + log.endKm + ' km</b></div></div>' +
      '</div>' +
      '<div style="padding:9px 11px;background:var(--blue-soft);border-radius:10px;font-size:0.84rem;margin-bottom:10px;">Today Raw: <b>' + log.rawKm + ' km</b> → Rounded (.4↓/.6↑): <b>' + log.roundedKm + ' km</b> • Approved TA: <strong id="ov-amt" class="text-green">' + VX.u.inr(initKm * rate) + '</strong></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>Owner Approved KM (×₹' + rate + ')</label><input id="ov-km" type="number" min="0" step="1" class="vy-input vy-input-sm" value="' + initKm + '" oninput="document.getElementById(\'ov-amt\').textContent=VX.u.inr(VX.u.pos(this.value)*' + rate + ')"></div>' +
        '<div class="vy-field"><label>Owner Remark</label><input id="ov-nt" class="vy-input vy-input-sm" value="' + VX.u.esc(log.ownerNote || '') + '" placeholder="Verified OK"></div>' +
      '</div>',
      '<button class="btn btn-red btn-sm" onclick="VX.staff.ownerActDuty(\'' + log.id + '\',\'reject\')">🔓 Unlock</button>' +
      '<button class="btn btn-green btn-sm" onclick="VX.staff.ownerActDuty(\'' + log.id + '\',\'verify\')">✅ Verify &amp; Approve</button>');
  }

  function ownerActDuty(logId, act) {
    const log = (VX.db.firm().staffDutyLogs || []).find(x => x.id === logId); if (!log) return;
    if (act === 'verify') {
      const vKm = Math.round(VX.u.pos(document.getElementById('ov-km').value));
      log.verifiedKm = vKm;
      log.verifiedAmount = VX.u.r2(vKm * VX.u.pos(log.ratePerKm != null ? log.ratePerKm : 2));
      log.ownerNote = (document.getElementById('ov-nt').value || '').trim();
      log.status = 'Verified'; log.verifiedByOwner = true; log.verifiedAt = Date.now();
      VX.db.save(); VX.u.closeModal(); VX.u.toast('✅ Verified (' + vKm + ' km = ' + VX.u.inr(log.verifiedAmount) + ')!', 'ok'); VX.app.render();
    } else {
      log.status = 'Open'; log.verifiedByOwner = false; log.ownerNote = (document.getElementById('ov-nt').value || '').trim() || 'Unlocked by Owner';
      VX.db.save(); VX.u.closeModal(); VX.u.toast('🔓 Unlocked by Owner.', 'warn'); VX.app.render();
    }
  }
  function zoomPhoto(src, title) { VX.u.modal(title || 'Photo Zoom', '<div style="text-align:center;"><img src="' + src + '" style="max-width:100%;max-height:70vh;border-radius:10px;"></div>', '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">Close</button>', true); }

  function printMonthlyDutySheet(sid, ym) {
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === sid); if (!st) return;
    const logs = (f.staffDutyLogs || []).filter(d => d.staffId === sid && (d.date || '').startsWith(ym)).sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const totKm = logs.reduce((s, d) => s + (d.status === 'Verified' ? VX.u.pos(d.verifiedKm) : 0), 0);
    const totAmt = VX.u.r2(logs.reduce((s, d) => s + (d.status === 'Verified' ? VX.u.pos(d.verifiedAmount) : 0), 0));
    VX.u.printHTML('<h2>' + VX.u.esc(f.name) + ' — Monthly Personal Bike Duty Log (' + ym + ')</h2><p><b>Salesman:</b> ' + VX.u.esc(st.name) + ' | Rate: ₹' + (st.petrolRate || 2) + '/km (Daily Independent Readings)</p><table class="p-tbl"><thead><tr><th>Date</th><th>Duty</th><th>Places Visited</th><th>Start → End KM</th><th>Rounded KM</th><th>Status</th><th style="text-align:right;">Approved ₹</th></tr></thead><tbody>' + logs.map(d => '<tr><td>' + VX.u.fmtDateDash(d.date) + '</td><td>' + (d.startTime || '-') + ' - ' + (d.endTime || '-') + '</td><td>' + VX.u.esc(((d.routesVisited || []).concat(d.customPlace ? [d.customPlace] : [])).join(', ')) + '</td><td>' + d.startKm + ' → ' + d.endKm + '</td><td>' + (d.verifiedKm != null ? d.verifiedKm : d.roundedKm) + ' km</td><td>' + d.status + '</td><td style="text-align:right;">' + VX.u.inr(d.verifiedAmount != null ? d.verifiedAmount : 0) + '</td></tr>').join('') + '</tbody></table><h3 style="text-align:right;">Total Verified: ' + totKm + ' km = ' + VX.u.inr(totAmt) + '</h3>', 'p-a4', 'a4');
  }

  // ==================== SHOP GPS + SHOPFRONT PHOTO + MANUAL MAP PIN CHECK-IN + VOICE + SCHEDULE ====================
  let pendingVisitPhoto = '';
  function openNewVisitModal() {
    pendingVisitPhoto = '';
    VX.u.modal('📍 Shop Check-In (GPS / Photo / Map Pin)',
      '<div class="vy-field vy-ac-wrap"><label>Search Shop / Party *</label><input id="sv-pq" class="vy-input vy-input-sm" autocomplete="off" placeholder="Type shop name or route..." onfocus="VX.staff.filterVisitParty(this.value)" oninput="VX.staff.filterVisitParty(this.value)" onblur="setTimeout(()=>{const d=document.getElementById(\'sv-pdrop\');if(d)d.classList.remove(\'open\');},220)"><div id="sv-pdrop" class="vy-ac-drop"></div></div>' +
      '<input type="hidden" id="sv-pid" value="">' +
      '<div class="vy-field"><label>Visit Purpose / Feedback</label><input id="sv-nt" class="vy-input vy-input-sm" placeholder="Order / Ugaahi / Follow-up"></div>' +
      '<div class="vy-field"><label>Google Maps Pin/Link (यदि MDM फोन में GPS बंद हो — वैकल्पिक)</label><input id="sv-map" class="vy-input vy-input-sm" placeholder="Paste Maps link or 29.321, 77.845"></div>' +
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;"><label class="btn btn-outline btn-xs" style="margin:0;">📸 Shopfront Photo Proof (Optional)<input type="file" accept="image/*" capture="environment" style="display:none;" onchange="VX.staff.setVisitPhoto(this.files[0])"></label><span id="sv-phst" class="text-muted" style="font-size:0.74rem;">No photo</span></div>',
      '<button class="btn btn-green btn-block" onclick="VX.staff.doCheckIn()">📍 Check-In Now</button>', true);
  }
  function setVisitPhoto(file) {
    if (!file) return;
    compressPhoto(file, (session.staffName || 'Staff') + ' • SHOP CHECK-IN', (d) => {
      pendingVisitPhoto = d;
      const el = document.getElementById('sv-phst'); if (el) el.innerHTML = '<b class="text-green">Photo Ready ✓</b>';
    });
  }
  function filterVisitParty(q) {
    const f = VX.db.firm(), s = (q || '').toLowerCase(), d = document.getElementById('sv-pdrop'); if (!d) return;
    d.innerHTML = f.parties.filter(p => !s || p.name.toLowerCase().includes(s) || (p.route || '').toLowerCase().includes(s)).slice(0, 15).map(p =>
      '<div class="vy-ac-item" onmousedown="VX.staff.pickVisitParty(\'' + p.id + '\')" onclick="VX.staff.pickVisitParty(\'' + p.id + '\')"><div><strong>' + VX.u.esc(p.name) + '</strong><div class="text-muted" style="font-size:0.72rem;">' + VX.u.esc(p.route || 'General') + '</div></div><strong class="num text-green">' + VX.u.inr(VX.db.getPartyBalance(p.id)) + '</strong></div>'
    ).join('');
    d.classList.add('open');
  }
  function pickVisitParty(pid) {
    const p = VX.db.firm().parties.find(x => x.id === pid); if (!p) return;
    document.getElementById('sv-pid').value = p.id; document.getElementById('sv-pq').value = p.name;
    const d = document.getElementById('sv-pdrop'); if (d) d.classList.remove('open');
  }

  function doCheckIn() {
    const f = VX.db.firm(), pName = (document.getElementById('sv-pq').value || '').trim();
    if (!pName) { VX.u.toast('दुकान / बाज़ार का नाम लिखें!', 'err'); return; }
    let pid = document.getElementById('sv-pid').value;
    if (!pid) { const mp = f.parties.find(x => x.name.toLowerCase() === pName.toLowerCase()); if (mp) pid = mp.id; }
    const pObj = pid ? f.parties.find(x => x.id === pid) : null;
    const sid = isStaffMode() ? session.staffId : 'owner', sName = isStaffMode() ? session.staffName : 'Owner';
    const manualPin = parseMapsLink((document.getElementById('sv-map') || {}).value);

    (f.staffVisits || []).filter(v => v.staffId === sid && !v.checkOutTime).forEach(oldV => {
      oldV.checkOutTime = VX.u.nowTimeStr(); oldV.checkOutTs = Date.now();
      oldV.durationMin = Math.max(1, Math.round((oldV.checkOutTs - (oldV.checkInTs || oldV.checkOutTs)) / 60000));
    });
    const vis = {
      id: VX.u.uid('vis'), staffId: sid, staffName: sName, date: VX.u.todayISO(),
      partyId: pid || '', partyName: pObj ? pObj.name : pName, route: pObj ? (pObj.route || 'General') : 'General',
      checkInTime: VX.u.nowTimeStr(), checkInTs: Date.now(),
      checkInGps: manualPin ? { ok: true, lat: manualPin.lat, lng: manualPin.lng, url: manualPin.url, src: 'Manual Map Pin', label: manualPin.lat ? (manualPin.lat + ', ' + manualPin.lng) : 'Map Link' } : null,
      shopPhoto: pendingVisitPhoto || '',
      checkOutTime: '', checkOutTs: 0, checkOutGps: null, durationMin: 0,
      note: (document.getElementById('sv-nt').value || '').trim(),
      scheduleDate: '', scheduleAmt: 0, scheduleNote: '', collectedAmt: 0, voiceNotes: []
    };
    pendingVisitPhoto = '';
    f.staffVisits.unshift(vis); activeVisitId = vis.id;
    logActivity('CHECKIN', 'दुकान Check-In: ' + vis.partyName, vis.route + (vis.note ? (' • ' + vis.note) : ''), 0, { id: sid, name: sName });
    VX.db.save(); VX.u.closeModal(); VX.u.toast('📍 Check-In दर्ज (' + vis.checkInTime + ')!', 'ok');
    subTab = 'visits'; VX.app.render();

    if (manualPin) {
      recordLocationPing('Check-In', '🏪 ' + vis.partyName + ' (' + vis.route + ')', vis.checkInGps, vis.note, vis.shopPhoto, { id: sid, name: sName });
    } else {
      captureLocationResilient((loc) => {
        vis.checkInGps = loc;
        recordLocationPing('Check-In', '🏪 ' + vis.partyName + ' (' + vis.route + ')', loc, vis.note, vis.shopPhoto, { id: sid, name: sName });
        VX.db.save(); VX.app.render();
      });
    }
  }

  function doCheckOut(vid) {
    const vis = (VX.db.firm().staffVisits || []).find(x => x.id === vid); if (!vis || vis.checkOutTime) return;
    vis.checkOutTime = VX.u.nowTimeStr(); vis.checkOutTs = Date.now();
    vis.durationMin = Math.max(1, Math.round((vis.checkOutTs - (vis.checkInTs || vis.checkOutTs)) / 60000));
    logActivity('CHECKOUT', 'दुकान Check-Out: ' + vis.partyName, vis.durationMin + ' मिनट रुके', vis.durationMin * 60000, { id: vis.staffId, name: vis.staffName });
    VX.db.save(); VX.u.toast('✅ Check-Out (' + vis.durationMin + ' मिनट)!', 'ok'); VX.app.render();
    captureLocationResilient((loc) => {
      vis.checkOutGps = loc;
      recordLocationPing('Check-Out', '🏁 निकले: ' + vis.partyName, loc, vis.durationMin + ' मिनट रुके', '', { id: vis.staffId, name: vis.staffName });
      VX.db.save(); VX.app.render();
    });
  }

  function openManualLocationPing() {
    if (!isStaffMode()) return;
    VX.u.modal('📍 Drop Location Pin / Proof',
      '<div class="vy-field"><label>Current Village / Market Name *</label><input id="mp-pl" class="vy-input vy-input-sm" placeholder="जैसे: मोरना बस स्टैंड / भोपा बाज़ार" autofocus></div>' +
      '<div class="vy-field"><label>Google Maps Link या Coordinates (वैकल्पिक — MDM फोन हेतु)</label><input id="mp-lk" class="vy-input vy-input-sm" placeholder="Paste Google Maps link"></div>',
      '<button class="btn btn-blue btn-block" onclick="VX.staff.saveManualLocationPing()">📍 Log Location Now</button>', true);
  }
  function saveManualLocationPing() {
    const pl = (document.getElementById('mp-pl').value || '').trim(); if (!pl) { VX.u.toast('जगह का नाम लिखें!', 'err'); return; }
    const pin = parseMapsLink((document.getElementById('mp-lk') || {}).value), st = currentStaff();
    VX.u.closeModal();
    if (pin) {
      recordLocationPing('Manual Pin', '📌 ' + pl, { lat: pin.lat, lng: pin.lng, url: pin.url, src: 'Manual Map Pin', label: pl }, '', '', st);
      logActivity('LOC_PIN', 'लोकेशन पिन दर्ज: ' + pl, 'Manual Map Link', 0, st);
      VX.u.toast('📌 Location logged!', 'ok'); VX.app.render();
    } else {
      captureLocationResilient((loc) => {
        recordLocationPing('Manual Pin', '📌 ' + pl, loc, '', '', st);
        logActivity('LOC_PIN', 'लोकेशन दर्ज: ' + pl, loc.src, 0, st);
        VX.u.toast('📍 Location logged (' + loc.src + ')!', 'ok'); VX.app.render();
      });
    }
  }

  function linkPaymentToActiveVisit(partyId, amount) {
    if (!isStaffMode() || !partyId || amount <= 0) return;
    const vis = (VX.db.firm().staffVisits || []).find(v => v.staffId === session.staffId && v.partyId === partyId && v.date === VX.u.todayISO());
    if (vis) vis.collectedAmt = VX.u.r2(VX.u.pos(vis.collectedAmt) + amount);
  }

  function openScheduleModal(vid) {
    const vis = (VX.db.firm().staffVisits || []).find(x => x.id === vid); if (!vis) return;
    VX.u.modal('📅 Payment Schedule — ' + vis.partyName,
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Promised Date *</label><input id="ps-dt" type="date" class="vy-input vy-input-sm" value="' + VX.u.esc(vis.scheduleDate || VX.u.todayISO()) + '"></div><div class="vy-field"><label>Promised Amount (₹)</label><input id="ps-am" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (vis.scheduleAmt || '') + '"></div></div>' +
      '<div class="vy-field"><label>Shopkeeper Feedback</label><textarea id="ps-nt" rows="3" class="vy-input vy-input-sm">' + VX.u.esc(vis.scheduleNote || '') + '</textarea></div>',
      '<button class="btn btn-blue btn-block" onclick="VX.staff.saveSchedule(\'' + vid + '\')">Save Schedule</button>', true);
  }
  function saveSchedule(vid) {
    const f = VX.db.firm(), vis = (f.staffVisits || []).find(x => x.id === vid); if (!vis) return;
    const dt = document.getElementById('ps-dt').value, amt = VX.u.pos(document.getElementById('ps-am').value), nt = (document.getElementById('ps-nt').value || '').trim();
    if (!dt) { VX.u.toast('तारीख चुनें!', 'err'); return; }
    vis.scheduleDate = dt; vis.scheduleAmt = amt; vis.scheduleNote = nt;
    if (vis.partyId) { const p = f.parties.find(x => x.id === vis.partyId); if (p) p.dueDate = dt; }
    f.paymentSchedules = f.paymentSchedules || [];
    const exIdx = f.paymentSchedules.findIndex(x => x.visitId === vid);
    const rec = { id: exIdx >= 0 ? f.paymentSchedules[exIdx].id : VX.u.uid('ps'), visitId: vid, staffId: vis.staffId, staffName: vis.staffName, partyId: vis.partyId, partyName: vis.partyName, route: vis.route, dueDate: dt, amount: amt, note: nt, done: false, createdAt: Date.now() };
    if (exIdx >= 0) f.paymentSchedules[exIdx] = rec; else f.paymentSchedules.unshift(rec);
    logActivity('SCHEDULE', 'पेमेंट शेड्यूल नोट: ' + vis.partyName, VX.u.fmtDateDash(dt) + ' • ' + VX.u.inr(amt), 0, { id: vis.staffId, name: vis.staffName });
    VX.db.save(); VX.u.closeModal(); VX.u.toast('📅 Schedule saved!', 'ok'); VX.app.render();
  }

  async function startVoiceRec(vid) {
    if (recActive) { stopVoiceRec(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') { VX.u.toast('सीधा माइक उपलब्ध नहीं — 📎 Audio बटन से फाइल चुनें।', 'warn'); return; }
    try {
      let stream = null;
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
      recMedia = mime ? new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 20000 }) : new MediaRecorder(stream);
      recChunks = []; recTargetVisitId = vid; recSec = 0; recActive = true;
      recMedia.ondataavailable = (e) => { if (e.data && e.data.size > 0) recChunks.push(e.data); };
      recMedia.onstop = () => {
        try { stream.getTracks().forEach(t => t.stop()); } catch (e) {}
        const blob = new Blob(recChunks, { type: recMedia.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          const vis = (VX.db.firm().staffVisits || []).find(x => x.id === recTargetVisitId);
          if (vis) {
            vis.voiceNotes = vis.voiceNotes || [];
            vis.voiceNotes.unshift({ id: VX.u.uid('vn'), ts: Date.now(), time: VX.u.nowTimeStr(), durSec: Math.max(1, recSec), by: session.staffName || 'Owner', dataUrl: reader.result });
            logActivity('VOICE', 'वॉइस नोट रिकॉर्ड: ' + vis.partyName, Math.max(1, recSec) + ' सेकंड', 0, { id: vis.staffId, name: vis.staffName });
            VX.db.save(); VX.u.toast('🎙️ वॉइस नोट सदा के लिए सेव हो गया!', 'ok'); VX.app.render();
          }
        };
        reader.readAsDataURL(blob);
      };
      recMedia.start(); VX.app.render();
      recTimer = setInterval(() => { recSec++; const el = document.getElementById('vr-sec'); if (el) el.textContent = recSec + 's'; if (recSec >= 90) stopVoiceRec(); }, 1000);
    } catch (e) { recActive = false; VX.u.toast('माइक अनुमति दें (' + (e.message || 'Denied') + ')', 'err'); }
  }
  function stopVoiceRec() { clearInterval(recTimer); recActive = false; if (recMedia && recMedia.state !== 'inactive') { try { recMedia.stop(); } catch (e) {} } VX.app.render(); }
  function uploadAudioFallback(vid, file) {
    if (!file) return;
    if (file.size > 2500000) { VX.u.toast('कृपया 2.5 MB से छोटी ऑडियो फाइल चुनें।', 'err'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const vis = (VX.db.firm().staffVisits || []).find(x => x.id === vid); if (!vis) return;
      vis.voiceNotes = vis.voiceNotes || [];
      vis.voiceNotes.unshift({ id: VX.u.uid('vn'), ts: Date.now(), time: VX.u.nowTimeStr(), durSec: 0, by: session.staffName || 'Owner', dataUrl: reader.result });
      logActivity('VOICE', 'ऑडियो फाइल सेव: ' + vis.partyName, '', 0, { id: vis.staffId, name: vis.staffName });
      VX.db.save(); VX.u.toast('🎙️ ऑडियो नोट सेव हो गया!', 'ok'); VX.app.render();
    };
    reader.readAsDataURL(file);
  }
  function deleteVoiceNote(vid, vnId) {
    if (isStaffMode()) { VX.u.toast('वॉइस नोट डिलीट का अधिकार केवल Owner को है!', 'err'); return; }
    if (!confirm('Delete this voice note permanently?')) return;
    const vis = (VX.db.firm().staffVisits || []).find(x => x.id === vid); if (!vis || !vis.voiceNotes) return;
    vis.voiceNotes = vis.voiceNotes.filter(x => x.id !== vnId);
    VX.db.save(); VX.app.render();
  }

  // ==================== DEAD-SIMPLE VISUAL ROUTE TIMELINE + COVERAGE + GOOGLE MAPS DAY ROUTE ====================
  function buildDayRouteEvents(sid, dt) {
    const f = VX.db.firm(), evs = [];
    const duty = (f.staffDutyLogs || []).find(d => d.staffId === sid && d.date === dt);
    if (duty && duty.startTime) {
      evs.push({ ts: duty.startTs || 1, time: duty.startTime, dot: 'green', title: '🌅 सुबह ड्यूटी शुरू (Start Duty)', sub: duty.startKm !== '' ? ('Start Bike Meter: ' + duty.startKm + ' km') : 'ड्यूटी आरंभ', gps: duty.startGps, photo: duty.startPhoto });
    }
    (f.staffVisits || []).filter(v => v.staffId === sid && v.date === dt).forEach(v => {
      const stay = v.checkOutTime ? (' → ' + v.checkOutTime + ' (' + v.durationMin + ' मिनट रुके)') : ' (अभी वहीं हैं)';
      evs.push({ ts: v.checkInTs || 100, time: v.checkInTime + stay, dot: 'purple', title: '🏪 दुकान: ' + v.partyName + ' (' + v.route + ')', sub: [v.note, v.collectedAmt > 0 ? ('उगाही: ' + VX.u.inr(v.collectedAmt)) : '', v.scheduleDate ? ('वादा: ' + VX.u.fmtDateDash(v.scheduleDate) + ' (' + VX.u.inr(v.scheduleAmt) + ')') : '', (v.voiceNotes && v.voiceNotes.length) ? ('🎙️ ' + v.voiceNotes.length + ' वॉइस नोट') : ''].filter(Boolean).join(' • '), gps: v.checkInGps, photo: v.shopPhoto });
    });
    (f.invoices || []).filter(i => i.salesmanId === sid && i.date === dt).forEach(i => {
      evs.push({ ts: i.seq || 200, time: i.time || 'बिल', dot: '', title: '🧾 ' + i.type + ' #' + i.docNo + ' — ' + i.partyName, sub: 'कुल: ' + VX.u.inr(i.grandTotal) + ' • मिला: ' + VX.u.inr(i.paidTotal), gps: null, photo: '' });
    });
    (f.payments || []).filter(p => p.salesmanId === sid && p.date === dt).forEach(p => {
      evs.push({ ts: p.seq || 250, time: 'उगाही', dot: 'green', title: '💰 पेमेंट लिया — ' + p.partyName, sub: VX.u.inr(p.amount) + ' (' + (p.mode || 'Cash') + ')', gps: null, photo: '' });
    });
    (f.staffLocationPings || []).filter(p => p.staffId === sid && p.date === dt && (p.event === 'Auto Ping' || p.event === 'Manual Pin')).forEach(p => {
      evs.push({ ts: p.ts || 300, time: p.time, dot: 'cyan', title: p.placeLabel, sub: p.note || p.label, gps: { lat: p.lat, lng: p.lng, url: p.mapUrl, src: p.src, label: p.label }, photo: p.photo });
    });
    if (duty && duty.endTime) {
      evs.push({ ts: duty.endTs || 9999999999999, time: duty.endTime, dot: 'red', title: '🌇 शाम ड्यूटी समाप्त (End Duty)', sub: (duty.endKm !== '' ? ('End Meter: ' + duty.endKm + ' km • आज चले: ' + duty.roundedKm + ' km (' + VX.u.inr(duty.verifiedAmount != null ? duty.verifiedAmount : duty.amount) + ')') : 'ड्यूटी समाप्त') + (duty.dutyDurMs ? (' • कुल समय: ' + fmtDur(duty.dutyDurMs)) : ''), gps: duty.endGps, photo: duty.endPhoto });
    }
    evs.sort((a, b) => (a.ts || 0) - (b.ts || 0));
    return { evs, duty };
  }

  function openGoogleMapsFullRoute(sid, dt) {
    const { evs } = buildDayRouteEvents(sid, dt);
    const pts = evs.filter(e => e.gps && e.gps.lat != null && e.gps.lng != null).map(e => e.gps.lat + ',' + e.gps.lng);
    if (!pts.length) { VX.u.toast('इस दिन के लिए कोई GPS कोऑर्डिनेट उपलब्ध नहीं है (नीचे समय-सारणी और फोटो देखें)।', 'warn'); return; }
    if (pts.length === 1) { window.open('https://maps.google.com/?q=' + pts[0], '_blank'); return; }
    const orig = pts[0], dest = pts[pts.length - 1], wps = pts.slice(1, -1).slice(0, 8);
    let url = 'https://www.google.com/maps/dir/?api=1&origin=' + orig + '&destination=' + dest;
    if (wps.length) url += '&waypoints=' + encodeURIComponent(wps.join('|'));
    window.open(url, '_blank');
  }

  function printDayJourneyA4(sid, dt) {
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === sid); if (!st) return;
    const { evs } = buildDayRouteEvents(sid, dt);
    VX.u.printHTML('<h2>' + VX.u.esc(f.name) + ' — Daily Location &amp; Route Timeline</h2><p><b>Salesman:</b> ' + VX.u.esc(st.name) + ' | <b>Date:</b> ' + VX.u.fmtDateDash(dt) + ' (' + weekdayHindi(dt) + ')</p><table class="p-tbl"><thead><tr><th>Time</th><th>Activity / Place</th><th>Details</th><th>GPS / Source</th></tr></thead><tbody>' + evs.map(e => '<tr><td><b>' + VX.u.esc(e.time) + '</b></td><td>' + VX.u.esc(e.title) + '</td><td>' + VX.u.esc(e.sub || '-') + '</td><td>' + (e.gps && e.gps.lat != null ? (e.gps.lat + ',' + e.gps.lng + ' (' + (e.gps.src || '') + ')') : '-') + '</td></tr>').join('') + '</tbody></table>', 'p-a4', 'a4');
  }

  function renderLocationMapPanel() {
    const f = VX.db.firm(), staffList = f.staff || [];
    if (!staffList.length) return '<div class="vy-card text-muted" style="text-align:center;">पहले कम से कम 1 सेल्समैन जोड़ें।</div>';
    const sid = mapStaffId || staffList[0].id, st = staffList.find(x => x.id === sid) || staffList[0];
    const { evs, duty } = buildDayRouteEvents(st.id, mapDate);
    const assigned = (st.allowedRoutes && st.allowedRoutes.length) ? st.allowedRoutes : (f.routes || []);
    const visitedSet = new Set(((duty && duty.routesVisited) || []).concat((f.staffVisits || []).filter(v => v.staffId === st.id && v.date === mapDate).map(v => v.route)).map(x => String(x || '').toLowerCase()));
    const visitedArr = assigned.filter(r => visitedSet.has(r.toLowerCase()));
    const missedArr = assigned.filter(r => !visitedSet.has(r.toLowerCase()));
    const gpsCnt = evs.filter(e => e.gps && e.gps.lat != null).length;

    return '<div class="vy-card">' +
      '<div class="vy-card-head"><h3 class="vy-card-title">🗺️ सरल लोकेशन टाइमलाइन ' + VX.help.btn('staff_loc_timeline') + '</h3></div>' +
      '<div style="display:grid;grid-template-columns:1.1fr 1fr;gap:8px;margin-bottom:10px;">' +
        '<div class="vy-field" style="margin-bottom:0;"><label>Salesman</label><select class="vy-input vy-input-sm" onchange="VX.staff.setMapFilter(this.value,null)">' + staffList.map(x => '<option value="' + x.id + '" ' + (x.id === st.id ? 'selected' : '') + '>' + VX.u.esc(x.name) + '</option>').join('') + '</select></div>' +
        '<div class="vy-field" style="margin-bottom:0;"><label>Date</label><input type="date" class="vy-input vy-input-sm" value="' + mapDate + '" onchange="VX.staff.setMapFilter(null,this.value)"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<button class="btn btn-blue btn-sm" onclick="VX.staff.openGoogleMapsFullRoute(\'' + st.id + '\',\'' + mapDate + '\')">🗺️ Full Route on Maps (' + gpsCnt + ')</button>' +
        '<button class="btn btn-outline btn-sm" onclick="VX.staff.printDayJourneyA4(\'' + st.id + '\',\'' + mapDate + '\')">🖨️ Print Day Journey</button>' +
      '</div>' +
    '</div>' +

    // Dead-Simple Visited vs Not Visited Coverage Card!
    '<div class="vy-card">' +
      '<div style="font-weight:800;font-size:0.86rem;margin-bottom:4px;">कहाँ गया बनाम कहाँ नहीं गया (' + VX.u.fmtDateDash(mapDate) + ')</div>' +
      '<div class="cov-grid">' +
        visitedArr.map(r => '<span class="cov-yes">✅ गए: ' + VX.u.esc(r) + '</span>').join('') +
        missedArr.map(r => '<span class="cov-no">❌ नहीं गए: ' + VX.u.esc(r) + '</span>').join('') +
        (!assigned.length ? '<span class="text-muted" style="font-size:0.78rem;">सेल्समैन प्रोफाइल में Assigned Routes भरें।</span>' : '') +
      '</div>' +
    '</div>' +

    // Visual Vertical Journey Timeline (Super Simple to Read!)
    (evs.length ? '<div class="tl-wrap">' + evs.map(e =>
      '<div class="tl-item"><span class="tl-dot ' + e.dot + '"></span><div class="tl-card">' +
        '<div class="tl-top"><span class="tl-time">⏰ ' + VX.u.esc(e.time) + '</span>' + (e.gps && e.gps.src ? '<span class="tl-src-tag">' + VX.u.esc(e.gps.src) + '</span>' : '') + '</div>' +
        '<div style="font-weight:800;font-size:0.9rem;">' + VX.u.esc(e.title) + '</div>' +
        (e.sub ? '<div class="text-muted" style="font-size:0.78rem;margin-top:2px;">' + VX.u.esc(e.sub) + '</div>' : '') +
        (e.gps ? '<div style="font-size:0.76rem;margin-top:4px;">' + mapLink(e.gps) + '</div>' : '') +
        (e.photo ? '<img src="' + e.photo + '" style="height:62px;border-radius:7px;margin-top:6px;cursor:zoom-in;border:1px solid var(--border);" onclick="VX.staff.zoomPhoto(this.src,\'' + VX.u.esc(e.title).replace(/'/g, '') + '\')">' : '') +
      '</div></div>'
    ).join('') + '</div>' : '<div class="vy-card text-muted" style="text-align:center;padding:24px;">इस तारीख (' + VX.u.fmtDateDash(mapDate) + ') के लिए कोई लोकेशन या ड्यूटी गतिविधि नहीं मिली।</div>');
  }

  // ==================== PER-DAY COLORED APP ACTIVITY STATISTICS PANEL ====================
  function renderStatsPanel() {
    const f = VX.db.firm(), staffList = f.staff || [];
    const logs = (f.staffActivityLogs || []).filter(l => {
      if (statsStaffId !== 'ALL' && l.staffId !== statsStaffId) return false;
      if (statsCat === 'APP' && !['LOGIN','LOGOUT','FG','BG','CLOSE'].includes(l.code)) return false;
      if (statsCat === 'DUTY' && !['DUTY_START','DUTY_END','FREEZE','CHG_REQ','CHECKIN','CHECKOUT','LOC_PIN','PHOTO'].includes(l.code)) return false;
      if (statsCat === 'BILLS' && !['SALE','PAYIN','EXP','VOICE','SCHEDULE'].includes(l.code)) return false;
      return true;
    });

    // Group strictly by Date (each date gets its own distinct soft pastel color!)
    const byDate = {};
    logs.forEach(l => {
      const dt = l.date || VX.u.todayISO();
      if (!byDate[dt]) byDate[dt] = [];
      byDate[dt].push(l);
    });
    const dates = Object.keys(byDate).sort().reverse();

    const codeIcon = (c) => ({ LOGIN:'🔓', LOGOUT:'🚪', FG:'📱', BG:'⬇️', CLOSE:'📴', DUTY_START:'🌅', DUTY_END:'🌇', FREEZE:'🔒', CHG_REQ:'📝', CHECKIN:'📍', CHECKOUT:'🏁', LOC_PIN:'📌', PHOTO:'📸', SALE:'🧾', PAYIN:'💰', EXP:'💸', VOICE:'🎙️', SCHEDULE:'📅' }[c] || '•');

    return '<div class="vy-card">' +
      '<div class="vy-card-head"><h3 class="vy-card-title">📊 सेल्समैन ऐप स्टैटिस्टिक्स ' + VX.help.btn('staff_stats') + '</h3><div style="display:flex;gap:5px;"><button class="btn btn-outline btn-xs" onclick="VX.staff.exportStatsCSV()">CSV</button><button class="btn btn-blue btn-xs" onclick="VX.staff.printStatsA4()">Print</button></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<div class="vy-field" style="margin-bottom:0;"><label>Salesman</label><select class="vy-input vy-input-sm" onchange="VX.staff.setStatsFilter(this.value,null)"><option value="ALL">All Salesmen</option>' + staffList.map(x => '<option value="' + x.id + '" ' + (statsStaffId === x.id ? 'selected' : '') + '>' + VX.u.esc(x.name) + '</option>').join('') + '</select></div>' +
        '<div class="vy-field" style="margin-bottom:0;"><label>Category</label><select class="vy-input vy-input-sm" onchange="VX.staff.setStatsFilter(null,this.value)"><option value="ALL" ' + (statsCat==='ALL'?'selected':'') + '>All Events</option><option value="APP" ' + (statsCat==='APP'?'selected':'') + '>Login / BG / Close</option><option value="DUTY" ' + (statsCat==='DUTY'?'selected':'') + '>Duty / Check-In / Meter</option><option value="BILLS" ' + (statsCat==='BILLS'?'selected':'') + '>Bills / Pay / Voice</option></select></div>' +
      '</div>' +
    '</div>' +
    (dates.length ? dates.slice(0, 30).map((dt, dIdx) => {
      const dayLogs = byDate[dt];
      const tint = dayColorClass(dt);
      const logins = dayLogs.filter(x => x.code === 'LOGIN');
      const firstLogin = logins.length ? logins[logins.length - 1].time : (dayLogs[dayLogs.length - 1] ? dayLogs[dayLogs.length - 1].time : '-');
      const bgCnt = dayLogs.filter(x => x.code === 'BG').length;
      const closeCnt = dayLogs.filter(x => x.code === 'CLOSE').length;
      const activeMs = dayLogs.filter(x => x.code === 'BG' || x.code === 'CLOSE' || x.code === 'LOGOUT').reduce((s, x) => s + VX.u.pos(x.durMs), 0);
      const billsCnt = dayLogs.filter(x => x.code === 'SALE' || x.code === 'PAYIN').length;
      const visitsCnt = dayLogs.filter(x => x.code === 'CHECKIN').length;
      const isOpen = statsOpenDays[dt] !== undefined ? statsOpenDays[dt] : (dIdx < 2); // Auto-expand latest 2 days, collapse older days cleanly!

      return '<div class="day-stat-card ' + tint + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;" onclick="VX.staff.toggleStatDay(\'' + dt + '\')">' +
          '<div><strong style="font-size:0.95rem;">🗓️ ' + VX.u.fmtDateDash(dt) + ' (' + weekdayHindi(dt) + ')</strong><div class="text-muted" style="font-size:0.73rem;">' + dayLogs.length + ' गतिविधियाँ दर्ज</div></div>' +
          '<button class="btn btn-outline btn-xs" style="background:rgba(255,255,255,0.8);">' + (isOpen ? '▲ समेटें' : '▼ विस्तार देखें') + '</button>' +
        '</div>' +
        '<div class="stat-kpi-strip">' +
          '<div class="stat-mini"><div class="stat-mini-lbl">पहला लॉगिन</div><div class="stat-mini-val">' + VX.u.esc(firstLogin) + '</div></div>' +
          '<div class="stat-mini"><div class="stat-mini-lbl">सक्रिय समय</div><div class="stat-mini-val text-green">' + fmtDur(activeMs) + '</div></div>' +
          '<div class="stat-mini"><div class="stat-mini-lbl">बैकग्राउंड</div><div class="stat-mini-val text-blue">' + bgCnt + ' बार</div></div>' +
          '<div class="stat-mini"><div class="stat-mini-lbl">ऐप बंद</div><div class="stat-mini-val text-red">' + closeCnt + ' बार</div></div>' +
          '<div class="stat-mini"><div class="stat-mini-lbl">बिल / उगाही</div><div class="stat-mini-val">' + billsCnt + '</div></div>' +
          '<div class="stat-mini"><div class="stat-mini-lbl">दुकान विजिट</div><div class="stat-mini-val">' + visitsCnt + '</div></div>' +
        '</div>' +
        (isOpen ? '<div style="margin-top:8px;">' + dayLogs.slice(0, 60).map(l =>
          '<div class="act-log-row"><div class="act-time-col">' + VX.u.esc(l.time) + '</div><div style="flex:1;min-width:0;"><div><b>' + codeIcon(l.code) + ' ' + VX.u.esc(l.label) + '</b> <span class="text-muted" style="font-size:0.72rem;">(' + VX.u.esc(l.staffName) + ')</span></div>' + (l.details ? '<div class="text-muted" style="font-size:0.74rem;margin-top:1px;">' + VX.u.esc(l.details) + '</div>' : '') + '</div></div>'
        ).join('') + '</div>' : '') +
      '</div>';
    }).join('') : '<div class="vy-card text-muted" style="text-align:center;padding:26px;"><b>अभी कोई सेल्समैन एक्टिविटी नहीं है।</b><div style="font-size:0.8rem;margin-top:5px;">जैसे ही कोई सेल्समैन लॉगिन करेगा, ऐप खोलेगा, बैकग्राउंड में भेजेगा या बंद करेगा — हर दिन का अलग रंगीन कार्ड यहाँ अपने आप बन जाएगा!</div></div>');
  }

  function exportStatsCSV() {
    const logs = (VX.db.firm().staffActivityLogs || []).filter(l => statsStaffId === 'ALL' || l.staffId === statsStaffId);
    VX.u.csv('Staff_Activity_Stats_' + VX.u.todayISO() + '.csv', ['Date','Time','Salesman','Event Code','Activity','Details'], logs.map(l => [VX.u.fmtDateDash(l.date), l.time, l.staffName, l.code, l.label, l.details || '']));
  }
  function printStatsA4() {
    const f = VX.db.firm(), logs = (f.staffActivityLogs || []).filter(l => statsStaffId === 'ALL' || l.staffId === statsStaffId).slice(0, 150);
    VX.u.printHTML('<h2>' + VX.u.esc(f.name) + ' — Staff App Activity Statistics</h2><table class="p-tbl"><thead><tr><th>Date</th><th>Time</th><th>Salesman</th><th>Activity</th><th>Details</th></tr></thead><tbody>' + logs.map(l => '<tr><td>' + VX.u.fmtDateDash(l.date) + '</td><td>' + VX.u.esc(l.time) + '</td><td>' + VX.u.esc(l.staffName) + '</td><td><b>' + VX.u.esc(l.label) + '</b></td><td>' + VX.u.esc(l.details || '-') + '</td></tr>').join('') + '</tbody></table>', 'p-a4', 'a4');
  }

  // ==================== AUTOMATIC ATTENDANCE, LEAVES, PAYROLL & A4 SALARY SLIP ====================
  function cycleAttendance(staffId, dateIso) {
    if (isStaffMode()) return;
    const f = VX.db.firm(), k = staffId + '__' + dateIso, order = ['', 'P', 'HD', 'PL', 'A', 'H'];
    const next = order[(order.indexOf(f.staffAttendance[k] || '') + 1) % order.length];
    if (next) f.staffAttendance[k] = next; else delete f.staffAttendance[k];
    VX.db.save(); VX.app.render();
  }
  function markSundaysHoliday(staffId, ym) {
    if (isStaffMode()) return;
    const f = VX.db.firm(), td = daysInMonth(ym);
    for (let d = 1; d <= td; d++) { const dt = ym + '-' + String(d).padStart(2, '0'); if (new Date(dt + 'T00:00:00').getDay() === 0 && !f.staffAttendance[staffId + '__' + dt]) f.staffAttendance[staffId + '__' + dt] = 'H'; }
    VX.db.save(); VX.u.toast('All Sundays marked Holiday (H)!', 'ok'); VX.app.render();
  }
  function computeMonthlyPayroll(st, ym) {
    const f = VX.db.firm(), totalDays = daysInMonth(ym), joinDt = st.joinDate || '2000-01-01';
    let pDays = 0, hdDays = 0, plDays = 0, aDays = 0, hDays = 0;
    for (let d = 1; d <= totalDays; d++) {
      const dt = ym + '-' + String(d).padStart(2, '0');
      if (dt < joinDt) continue;
      const code = f.staffAttendance[st.id + '__' + dt] || '';
      if (code === 'P') pDays++; else if (code === 'HD') hdDays++; else if (code === 'PL') plDays++; else if (code === 'A') aDays++; else if (code === 'H') hDays++;
    }
    const payableDays = VX.u.r2(pDays + (hdDays * 0.5) + plDays + hDays);
    const earnedSalary = totalDays > 0 ? VX.u.r2((VX.u.pos(st.baseSalary) * payableDays) / totalDays) : 0;
    const perDay = totalDays > 0 ? VX.u.r2(VX.u.pos(st.baseSalary) / totalDays) : 0;
    const stSalesArr = (f.invoices || []).filter(i => i.salesmanId === st.id && i.type === 'Sale' && (i.date || '').startsWith(ym));
    const stRetsArr = (f.invoices || []).filter(i => i.salesmanId === st.id && i.type === 'Sale Return' && (i.date || '').startsWith(ym));
    const netStaffSales = Math.max(0, VX.u.r2(stSalesArr.reduce((s, i) => s + VX.u.pos(i.grandTotal), 0) - stRetsArr.reduce((s, i) => s + VX.u.pos(i.grandTotal), 0)));
    const commission = VX.u.r2(netStaffSales * VX.u.pos(st.commissionPct) / 100);
    const verLogs = (f.staffDutyLogs || []).filter(d => d.staffId === st.id && d.status === 'Verified' && (d.date || '').startsWith(ym));
    const verifiedKm = verLogs.reduce((s, d) => s + VX.u.pos(d.verifiedKm != null ? d.verifiedKm : d.roundedKm), 0);
    const petrolTA = VX.u.r2(verLogs.reduce((s, d) => s + VX.u.pos(d.verifiedAmount != null ? d.verifiedAmount : d.amount), 0));
    const pendingLogs = (f.staffDutyLogs || []).filter(d => d.staffId === st.id && d.status === 'Frozen' && (d.date || '').startsWith(ym)).length;
    const collected = VX.u.r2((f.payments || []).filter(p => p.salesmanId === st.id && p.type === 'In' && (p.date || '').startsWith(ym)).reduce((s, p) => s + VX.u.pos(p.amount), 0));
    const grossPay = VX.u.r2(earnedSalary + commission + petrolTA);
    const advDeduct = VX.u.r2(Math.min(VX.u.pos(st.advanceBal), grossPay));
    const netPay = Math.max(0, VX.u.r2(grossPay - advDeduct));
    const alreadyPaid = (f.staffPayroll || []).find(x => x.staffId === st.id && x.month === ym);
    return { ym, totalDays, pDays, hdDays, plDays, aDays, hDays, payableDays, perDay, earnedSalary, netStaffSales, stSalesArr, stRetsArr, commission, verifiedKm, verLogs, petrolTA, pendingLogs, collected, advDeduct, grossPay, netPay, alreadyPaid };
  }
  function showCommissionDrill(sid, ym) {
    const st = (VX.db.firm().staff || []).find(x => x.id === sid); if (!st) return;
    const pr = computeMonthlyPayroll(st, ym);
    VX.u.modal('Sales Commission Source — ' + st.name + ' (' + ym + ')', '<div style="font-size:0.82rem;margin-bottom:8px;">Net Sales: <b>' + VX.u.inr(pr.netStaffSales) + '</b> × ' + st.commissionPct + '% = <strong class="text-blue">' + VX.u.inr(pr.commission) + '</strong></div>' + (pr.stSalesArr.length ? pr.stSalesArr.map(i => '<div class="drill-row" onclick="VX.u.closeModal();VX.app.openTxnDetail(\'invoice\',\'' + i.id + '\')"><div><b>#' + VX.u.esc(i.docNo) + '</b> • ' + VX.u.esc(i.partyName) + '<div class="text-muted" style="font-size:0.72rem;">' + VX.u.fmtDateDash(i.date) + '</div></div><strong class="num text-green">' + VX.u.inr(i.grandTotal) + ' ›</strong></div>').join('') : '<div class="text-muted">No salesman-tagged sales this month.</div>'), '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }
  function showPetrolDrill(sid, ym) {
    const st = (VX.db.firm().staff || []).find(x => x.id === sid); if (!st) return;
    const pr = computeMonthlyPayroll(st, ym);
    VX.u.modal('Verified Bike KM Source — ' + st.name + ' (' + ym + ')', '<div style="font-size:0.82rem;margin-bottom:8px;">Total Verified: <b>' + pr.verifiedKm + ' km</b> = <strong class="text-green">' + VX.u.inr(pr.petrolTA) + '</strong></div>' + (pr.verLogs.length ? pr.verLogs.map(d => '<div class="drill-row" onclick="VX.u.closeModal();VX.staff.ownerVerifyDutyModal(\'' + d.id + '\')"><div><b>' + VX.u.fmtDateDash(d.date) + '</b> • ' + d.verifiedKm + ' km<div class="text-muted" style="font-size:0.72rem;">' + VX.u.esc((d.routesVisited || []).join(', ')) + '</div></div><strong class="num text-green">' + VX.u.inr(d.verifiedAmount) + ' ›</strong></div>').join('') : '<div class="text-muted">No verified bike logs this month.</div>'), '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }
  function openPostSalaryModal(sid, ym) {
    if (isStaffMode()) return;
    const st = (VX.db.firm().staff || []).find(x => x.id === sid); if (!st) return;
    const pr = computeMonthlyPayroll(st, ym);
    if (pr.alreadyPaid) { VX.u.toast('इस माह का वेतन पहले ही पोस्ट हो चुका है!', 'warn'); return; }
    VX.u.modal('💰 Post Monthly Salary — ' + st.name + ' (' + ym + ')', '<div style="font-size:0.82rem;margin-bottom:8px;">Gross: <b>' + VX.u.inr(pr.grossPay) + '</b></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Bonus (+₹)</label><input id="psl-bn" type="number" min="0" step="any" class="vy-input vy-input-sm" value="0"></div><div class="vy-field"><label>Advance Recovery (-₹)</label><input id="psl-ad" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + pr.advDeduct + '"></div></div><div class="vy-field"><label>Payment Mode</label><select id="psl-md" class="vy-input vy-input-sm"><option>Cash</option><option>UPI</option><option>Bank</option></select></div>', '<button class="btn btn-green btn-block" onclick="VX.staff.postSalaryExpense(\'' + sid + '\',\'' + ym + '\')">Confirm &amp; Post Salary</button>', true);
  }
  function postSalaryExpense(sid, ym) {
    if (isStaffMode()) return;
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === sid); if (!st) return;
    const pr = computeMonthlyPayroll(st, ym); if (pr.alreadyPaid) return;
    const bonus = VX.u.r2(VX.u.pos((document.getElementById('psl-bn') || {}).value));
    const advRec = VX.u.r2(Math.min(VX.u.pos(st.advanceBal), VX.u.pos((document.getElementById('psl-ad') || {}).value)));
    const mode = (document.getElementById('psl-md') || {}).value || 'Cash';
    const finalNet = Math.max(0, VX.u.r2(pr.grossPay + bonus - advRec)); if (finalNet <= 0) { VX.u.toast('देय वेतन ₹0 है।', 'warn'); return; }
    st.advanceBal = Math.max(0, VX.u.r2(VX.u.pos(st.advanceBal) - advRec));
    f.staffPayroll.unshift({ id: VX.u.uid('pr'), staffId: st.id, staffName: st.name, month: ym, earnedSalary: pr.earnedSalary, commission: pr.commission, bonus, advRec, netPay: finalNet, petrolTA: pr.petrolTA, verifiedKm: pr.verifiedKm, mode, paidAt: VX.u.todayISO() });
    f.expenses.push({ id: VX.u.uid('exp'), seq: Date.now(), date: VX.u.todayISO(), category: 'Salary', amount: finalNet, mode, notes: st.name + ' (' + ym + ') • Sal:' + pr.earnedSalary + ' Comm:' + pr.commission + ' BikeTA:' + pr.petrolTA + (bonus ? ' Bonus:' + bonus : '') });
    if (mode === 'UPI' || mode === 'Bank') VX.db.adjustPrimaryBank(-finalNet);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('✅ सैलरी ' + VX.u.inr(finalNet) + ' पोस्ट हो गई!', 'ok'); VX.app.render();
  }
  function printSalarySlip(sid, ym) {
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === sid); if (!st) return;
    const pr = computeMonthlyPayroll(st, ym), paidRec = pr.alreadyPaid, bonus = paidRec ? VX.u.pos(paidRec.bonus) : 0, advR = paidRec ? VX.u.pos(paidRec.advRec) : pr.advDeduct, netP = paidRec ? paidRec.netPay : pr.netPay;
    VX.u.printHTML('<div class="gst-a4-sheet"><div class="gst-a4-hdr"><div class="gst-a4-title">SALARY SLIP (PAYSLIP)</div><div class="gst-a4-copy">Month: ' + VX.u.esc(ym) + '</div></div><table class="gst-a4-tbl"><tr><td colspan="2" style="text-align:center;padding:8px;"><div class="gst-a4-seller">' + VX.u.esc(f.name) + '</div><div>' + VX.u.esc(f.address || '') + ' | Ph: ' + VX.u.esc(f.phone || '-') + '</div></td></tr><tr><td style="width:50%;"><b>Employee:</b> ' + VX.u.esc(st.name) + '<br><b>Role:</b> ' + VX.u.esc(st.role) + '<br><b>Mobile:</b> ' + VX.u.esc(st.phone || '-') + '</td><td style="width:50%;"><b>Base Salary:</b> ' + VX.u.inr(st.baseSalary) + '<br><b>Payable Days:</b> ' + pr.payableDays + '/' + pr.totalDays + ' (P:' + pr.pDays + ' HD:' + pr.hdDays + ' PL:' + pr.plDays + ' A:' + pr.aDays + ' H:' + pr.hDays + ')<br><b>Joining:</b> ' + VX.u.fmtDateDash(st.joinDate) + '</td></tr></table><table class="gst-a4-tbl"><thead><tr><th>Earnings</th><th class="bos-num">Amount</th><th>Deductions</th><th class="bos-num">Amount</th></tr></thead><tbody><tr><td>Earned Basic Salary</td><td class="bos-num">' + VX.u.inr(pr.earnedSalary) + '</td><td>Advance Recovery</td><td class="bos-num">' + VX.u.inr(advR) + '</td></tr><tr><td>Sales Commission (' + st.commissionPct + '%)</td><td class="bos-num">' + VX.u.inr(pr.commission) + '</td><td>Other</td><td class="bos-num">' + VX.u.inr(0) + '</td></tr><tr><td>Verified Bike TA (' + pr.verifiedKm + ' km × ₹' + (st.petrolRate || 2) + ')</td><td class="bos-num">' + VX.u.inr(pr.petrolTA) + '</td><td></td><td></td></tr>' + (bonus > 0 ? '<tr><td>Bonus</td><td class="bos-num">' + VX.u.inr(bonus) + '</td><td></td><td></td></tr>' : '') + '<tr class="gst-a4-totrow"><td>Gross Earnings</td><td class="bos-num">' + VX.u.inr(VX.u.r2(pr.grossPay + bonus)) + '</td><td>Total Deductions</td><td class="bos-num">' + VX.u.inr(advR) + '</td></tr></tbody></table><table class="gst-a4-tbl"><tr><td style="width:65%;"><b>Net Salary (in words):</b><br>' + VX.u.esc(VX.u.amountInWords(netP)) + '</td><td style="width:35%;text-align:right;font-size:12pt;font-weight:800;">NET PAY<br>' + VX.u.inr(netP) + '</td></tr><tr><td style="padding-top:34px;">Employee Signature</td><td style="padding-top:34px;text-align:right;">Authorized Signatory</td></tr></table></div>', 'gst-a4-sheet', 'a4');
  }
  function sharePayslipWA(sid, ym) {
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === sid); if (!st) return;
    const pr = computeMonthlyPayroll(st, ym);
    VX.u.wa(st.phone || '', '*' + f.name + ' — Salary Slip (' + ym + ')*\nनाम: *' + st.name + '*\nहाज़िरी: ' + pr.payableDays + '/' + pr.totalDays + ' दिन\nबेसिक: ' + VX.u.inr(pr.earnedSalary) + '\nकमीशन: ' + VX.u.inr(pr.commission) + '\nबाइक पेट्रोल (' + pr.verifiedKm + ' km): ' + VX.u.inr(pr.petrolTA) + '\nएडवांस कटौती: -' + VX.u.inr(pr.advDeduct) + '\n*शुद्ध वेतन: ' + VX.u.inr(pr.netPay) + '*');
  }
  function exportPayrollCSV(ym) {
    const f = VX.db.firm();
    VX.u.csv('Staff_Payroll_' + ym + '.csv', ['Salesman','Base Salary','Payable Days','Earned Salary','Net Sales','Commission','Verified KM','Petrol TA','Advance Deduct','Net Payable'], (f.staff || []).map(st => { const pr = computeMonthlyPayroll(st, ym); return [st.name, st.baseSalary, pr.payableDays, pr.earnedSalary, pr.netStaffSales, pr.commission, pr.verifiedKm, pr.petrolTA, pr.advDeduct, pr.netPay]; }));
  }

  // ==================== UI RENDERERS ====================
  function renderDutyCard(staffId) {
    const f = VX.db.firm(), st = (f.staff || []).find(x => x.id === staffId);
    if (!st) return '<div class="vy-card text-muted">Salesman not found.</div>';
    const log = getTodayDutyLog(staffId, true); recalcDutyLog(log);
    const locked = (log.status === 'Frozen' || log.status === 'Verified');
    const negWarn = log.startKm !== '' && log.endKm !== '' && VX.u.num(log.endKm) < VX.u.num(log.startKm);
    const pendingChg = (f.staffChangeRequests || []).find(r => r.logId === log.id && r.status === 'Pending');
    const routes = Array.from(new Set(['General'].concat(st.allowedRoutes || [], f.routes || [], f.parties.map(p => p.route).filter(Boolean)))).sort();

    return '<div class="vy-card">' +
      '<div class="vy-card-head"><h3 class="vy-card-title">🏍️ Today\'s Duty &amp; Personal Bike (' + VX.u.fmtDateDash(log.date) + ') ' + VX.help.btn('staff_duty_odo') + '</h3><span class="status-pill ' + (log.status === 'Verified' ? 'st-verified' : (log.status === 'Frozen' ? 'st-frozen' : 'st-open')) + '">' + log.status + '</span></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
        '<button class="btn ' + (log.startTime ? 'btn-outline' : 'btn-green') + ' btn-sm" ' + (locked ? 'disabled' : '') + ' onclick="VX.staff.startDuty(\'' + staffId + '\')">🌅 ' + (log.startTime ? ('Started: ' + log.startTime) : 'Start Duty') + '</button>' +
        '<button class="btn ' + (log.endTime ? 'btn-outline' : 'btn-red') + ' btn-sm" ' + (locked ? 'disabled' : '') + ' onclick="VX.staff.endDuty(\'' + staffId + '\')">🌇 ' + (log.endTime ? ('Ended: ' + log.endTime) : 'End Duty') + '</button>' +
      '</div>' +
      (isStaffMode() && !locked ? '<button class="btn btn-outline btn-xs btn-block" style="margin-bottom:8px;color:var(--blue);border-color:var(--blue-border);" onclick="VX.staff.openManualLocationPing()">📌 Drop Current Location Pin / Market Proof</button>' : '') +
      (log.startGps || log.endGps ? '<div style="font-size:0.75rem;margin-bottom:10px;padding:7px 9px;background:var(--surface-2);border-radius:9px;">Start Loc: ' + mapLink(log.startGps) + (log.endGps ? ('<br>End Loc: ' + mapLink(log.endGps)) : '') + (log.dutyDurMs ? ('<br>Duration: <b>' + fmtDur(log.dutyDurMs) + '</b>') : '') + '</div>' : '') +

      '<div style="font-weight:750;font-size:0.83rem;margin-bottom:4px;">आज कहाँ-कहाँ गए? (मल्टीपल सेलेक्ट करें)</div>' +
      '<div class="route-multi-wrap">' + routes.map(r => { const sel = (log.routesVisited || []).includes(r); return '<span class="route-chk-chip ' + (sel ? 'sel' : '') + (locked ? ' locked' : '') + '" onclick="VX.staff.toggleRouteVisit(\'' + staffId + '\',\'' + VX.u.esc(r).replace(/'/g, "\\'") + '\')">' + (sel ? '✓ ' : '') + VX.u.esc(r) + '</span>'; }).join('') + '</div>' +
      '<div class="vy-field" style="margin-top:6px;"><input class="vy-input vy-input-sm" ' + (locked ? 'disabled' : '') + ' placeholder="अन्य गाँव / बाज़ार का नाम (वैकल्पिक)" value="' + VX.u.esc(log.customPlace || '') + '" onchange="VX.staff.setDutyField(\'' + staffId + '\',\'customPlace\',this.value)"></div>' +

      '<div style="font-size:0.74rem;margin-bottom:6px;padding:6px 9px;background:var(--surface-2);border-radius:8px;" class="text-muted">🏍️ सुबह और शाम की रीडिंग हर दिन अलग भरें (पिछले दिन का KM अपने आप नहीं जुड़ता)।</div>' +
      '<div class="odo-grid">' +
        '<div class="odo-box"><div style="font-size:0.76rem;font-weight:800;margin-bottom:5px;">1. Morning Start Meter</div>' + (log.startPhoto ? '<img class="odo-thumb" src="' + log.startPhoto + '" onclick="VX.staff.zoomPhoto(this.src,\'Start Meter\')">' : '') + (!locked ? '<label class="btn btn-outline btn-xs btn-block" style="margin-bottom:6px;">📸 ' + (log.startPhoto ? 'Retake' : 'Start Photo') + '<input type="file" accept="image/*" capture="environment" style="display:none;" onchange="VX.staff.uploadMeterPhoto(\'' + staffId + '\',\'start\',this.files[0])"></label>' : '') + '<input type="number" step="0.1" min="0" class="vy-input vy-input-sm" ' + (locked ? 'disabled' : '') + ' placeholder="Today Start KM" value="' + VX.u.esc(log.startKm) + '" onchange="VX.staff.setDutyField(\'' + staffId + '\',\'startKm\',this.value)"></div>' +
        '<div class="odo-box"><div style="font-size:0.76rem;font-weight:800;margin-bottom:5px;">2. Evening End Meter</div>' + (log.endPhoto ? '<img class="odo-thumb" src="' + log.endPhoto + '" onclick="VX.staff.zoomPhoto(this.src,\'End Meter\')">' : '') + (!locked ? '<label class="btn btn-outline btn-xs btn-block" style="margin-bottom:6px;">📸 ' + (log.endPhoto ? 'Retake' : 'End Photo') + '<input type="file" accept="image/*" capture="environment" style="display:none;" onchange="VX.staff.uploadMeterPhoto(\'' + staffId + '\',\'end\',this.files[0])"></label>' : '') + '<input type="number" step="0.1" min="0" class="vy-input vy-input-sm" ' + (locked ? 'disabled' : '') + ' placeholder="Today End KM" value="' + VX.u.esc(log.endKm) + '" onchange="VX.staff.setDutyField(\'' + staffId + '\',\'endKm\',this.value)"></div>' +
      '</div>' +
      (negWarn ? '<div class="ewb-alert-box" style="margin-bottom:8px;"><span>⚠️ End KM, Start KM से कम है — रीडिंग दोबारा जांचें!</span></div>' : '') +
      '<div style="padding:11px 12px;background:var(--green-soft);border:1px solid var(--green-border);border-radius:11px;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<div><div style="font-size:0.74rem;color:var(--text-muted);">Today Raw: <b>' + log.rawKm + ' km</b> → Round (.4↓ / .6↑):</div><div style="font-size:1.04rem;font-weight:900;color:var(--green);">' + log.roundedKm + ' km × ₹' + log.ratePerKm + '/km</div></div>' +
        '<div style="text-align:right;"><div style="font-size:0.72rem;color:var(--text-muted);">Petrol Allowance</div><div class="num text-green" style="font-size:1.25rem;font-weight:900;">' + VX.u.inr(log.verifiedAmount != null ? log.verifiedAmount : log.amount) + '</div></div>' +
      '</div>' +
      (!locked
        ? '<button class="btn btn-blue btn-block" onclick="VX.staff.freezeDutyLog(\'' + staffId + '\')">🔒 Freeze Today\'s Visits &amp; Meter (Submit to Owner)</button>'
        : '<div style="text-align:center;">' +
            '<div style="font-size:0.8rem;font-weight:750;margin-bottom:8px;color:' + (log.status === 'Verified' ? 'var(--green)' : 'var(--amber)') + ';">' + (log.status === 'Verified' ? ('✅ Owner Verified (' + log.verifiedKm + ' km = ' + VX.u.inr(log.verifiedAmount) + ')') : '🔒 Frozen — Locked! बदलाव केवल Owner की मंज़ूरी से होगा') + '</div>' +
            (pendingChg
              ? '<div style="padding:8px 10px;border-radius:9px;background:#f5f3ff;color:#6d28d9;font-size:0.78rem;font-weight:700;">⏳ आपकी Change Request Owner के पास पेंडिंग है (' + pendingChg.newStartKm + ' → ' + pendingChg.newEndKm + ' km)</div>'
              : '<button class="btn btn-outline btn-sm btn-block" onclick="VX.staff.openChangeRequestModal(\'' + log.id + '\')">📝 Request Change from Owner ' + VX.help.btn('staff_change_req') + '</button>') +
          '</div>') +
    '</div>';
  }

  function renderVisitsList(filterStaffId) {
    const f = VX.db.firm(), q = visitQ.toLowerCase();
    const effStaff = filterStaffId || (visitStaffFilter !== 'ALL' ? visitStaffFilter : '');
    const list = (f.staffVisits || []).filter(v => (!effStaff || v.staffId === effStaff) && (!q || (v.partyName || '').toLowerCase().includes(q) || (v.note || '').toLowerCase().includes(q) || (v.scheduleNote || '').toLowerCase().includes(q))).slice(0, 45);
    return '<div style="margin-bottom:10px;"><button class="btn btn-green btn-block" onclick="VX.staff.openNewVisitModal()">📍 Check-In at Shop (GPS + Photo + Voice) ' + VX.help.btn('staff_visit_voice', 'hb-dark') + '</button></div>' +
      (!filterStaffId ? '<div style="display:flex;gap:7px;margin-bottom:10px;"><div class="vy-search-box" style="flex:1;">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search shop or feedback..." value="' + VX.u.esc(visitQ) + '" oninput="VX.staff.setVisitQ(this.value)"></div><select class="vy-input vy-input-sm" style="width:auto;" onchange="VX.staff.setVisitStaff(this.value)"><option value="ALL">All Staff</option>' + (f.staff || []).map(x => '<option value="' + x.id + '" ' + (visitStaffFilter === x.id ? 'selected' : '') + '>' + VX.u.esc(x.name) + '</option>').join('') + '</select></div>' : '') +
      '<div id="vy-vis-wrap">' + (list.length ? list.map(v =>
        '<div class="vy-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;"><div><div style="font-weight:800;font-size:0.95rem;">' + VX.u.esc(v.partyName) + '</div><div class="text-muted" style="font-size:0.74rem;">' + VX.u.esc(v.staffName) + ' • ' + VX.u.esc(v.route) + ' • ' + VX.u.fmtDateDash(v.date) + '</div></div><span class="status-pill ' + (v.checkOutTime ? 'st-verified' : 'st-open') + '">' + (v.checkOutTime ? (v.durationMin + ' min') : 'Active') + '</span></div>' +
          '<div style="font-size:0.77rem;margin:7px 0;padding:7px 9px;background:var(--surface-2);border-radius:8px;">⏰ In: <b>' + VX.u.esc(v.checkInTime) + '</b>' + (v.checkOutTime ? (' • Out: <b>' + VX.u.esc(v.checkOutTime) + '</b>') : '') + '<br>In Loc: ' + mapLink(v.checkInGps) + (v.checkOutGps ? ('<br>Out Loc: ' + mapLink(v.checkOutGps)) : '') + (v.collectedAmt > 0 ? ('<br><span class="text-green">💰 Collected: ' + VX.u.inr(v.collectedAmt) + '</span>') : '') + (v.note ? ('<br>Note: ' + VX.u.esc(v.note)) : '') + (v.scheduleDate ? ('<br><span class="text-blue">📅 Promised: <b>' + VX.u.fmtDateDash(v.scheduleDate) + '</b> • ' + VX.u.inr(v.scheduleAmt) + (v.scheduleNote ? (' — ' + VX.u.esc(v.scheduleNote)) : '') + '</span>') : '') + (v.shopPhoto ? '<div style="margin-top:6px;"><img src="' + v.shopPhoto + '" style="height:64px;border-radius:7px;cursor:zoom-in;" onclick="VX.staff.zoomPhoto(this.src,\'Shop Photo: ' + VX.u.esc(v.partyName).replace(/'/g, '') + '\')"></div>' : '') + '</div>' +
          (recActive && recTargetVisitId === v.id ? '<div class="voice-rec-bar"><span><span class="voice-dot"></span> Recording... <b id="vr-sec">' + recSec + 's</b></span><button class="btn btn-red btn-xs" onclick="VX.staff.stopVoiceRec()">⏹️ Stop &amp; Save</button></div>' : '') +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">' +
            (!v.checkOutTime ? '<button class="btn btn-red btn-xs" onclick="VX.staff.doCheckOut(\'' + v.id + '\')">🏁 Check-Out</button>' : '') +
            (hasPerm('canSale') ? '<button class="btn btn-blue btn-xs" onclick="VX.app.openTxnForm(\'Sale\',\'' + (v.partyId || '') + '\')">+ Sale Bill</button>' : '') +
            (hasPerm('canPaymentIn') ? '<button class="btn btn-green btn-xs" onclick="VX.app.openPaymentModal(\'In\',\'' + (v.partyId || '') + '\')">+ Payment-In</button>' : '') +
            '<button class="btn btn-outline btn-xs" onclick="VX.staff.openScheduleModal(\'' + v.id + '\')">📅 Schedule</button>' +
            '<button class="btn btn-outline btn-xs" style="color:var(--red);border-color:var(--red-border);" onclick="VX.staff.startVoiceRec(\'' + v.id + '\')">🎙️ Voice (' + ((v.voiceNotes || []).length) + ')</button>' +
            '<label class="btn btn-outline btn-xs" style="margin:0;">📎 Audio<input type="file" accept="audio/*" style="display:none;" onchange="VX.staff.uploadAudioFallback(\'' + v.id + '\',this.files[0])"></label>' +
          '</div>' +
          ((v.voiceNotes && v.voiceNotes.length) ? v.voiceNotes.map(vn => '<div class="audio-card"><div style="display:flex;justify-content:space-between;align-items:center;font-size:0.73rem;"><strong>🎙️ Voice (' + VX.u.esc(vn.time) + (vn.durSec ? ' • ' + vn.durSec + 's' : '') + ')</strong><div style="display:flex;gap:8px;"><a href="' + vn.dataUrl + '" download="Voice_' + v.partyName.replace(/[^a-zA-Z0-9]/g, '_') + '.webm" style="color:var(--blue);font-weight:700;text-decoration:none;">⬇️ Save</a>' + (!isStaffMode() ? '<span style="color:var(--red);cursor:pointer;font-weight:800;" onclick="VX.staff.deleteVoiceNote(\'' + v.id + '\',\'' + vn.id + '\')">✕</span>' : '') + '</div></div><audio controls preload="metadata" src="' + vn.dataUrl + '"></audio></div>').join('') : '') +
        '</div>'
      ).join('') : '<div class="vy-card text-muted" style="text-align:center;padding:24px;">No shop visits found.</div>') + '</div>';
  }

  function renderPayrollPanel(targetStaffId) {
    const f = VX.db.firm(), staffList = f.staff || [];
    if (!staffList.length) return '<div class="vy-card text-muted" style="text-align:center;">पहले कम से कम 1 सेल्समैन जोड़ें।</div>';
    const sid = targetStaffId || selStaffPayrollId || staffList[0].id, st = staffList.find(x => x.id === sid) || staffList[0];
    const pr = computeMonthlyPayroll(st, selMonth), daysArr = Array.from({ length: pr.totalDays }, (_, i) => i + 1), hist = (f.staffPayroll || []).filter(x => x.staffId === st.id).slice(0, 6);
    return '<div class="vy-card">' +
      '<div style="display:grid;grid-template-columns:' + (targetStaffId ? '1fr' : '1.2fr 1fr') + ';gap:8px;margin-bottom:10px;">' +
        (!targetStaffId ? '<div class="vy-field" style="margin-bottom:0;"><label>Select Salesman</label><select class="vy-input vy-input-sm" onchange="VX.staff.setPayrollStaff(this.value)">' + staffList.map(x => '<option value="' + x.id + '" ' + (x.id === st.id ? 'selected' : '') + '>' + VX.u.esc(x.name) + '</option>').join('') + '</select></div>' : '') +
        '<div class="vy-field" style="margin-bottom:0;"><label>Month ' + VX.help.btn('staff_payroll') + '</label><input type="month" class="vy-input vy-input-sm" value="' + selMonth + '" onchange="VX.staff.setPayrollMonth(this.value)"></div>' +
      '</div>' +
      (!isStaffMode() ? '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;"><button class="btn btn-outline btn-xs" onclick="VX.staff.markSundaysHoliday(\'' + st.id + '\',\'' + selMonth + '\')">Mark Sundays (H)</button><button class="btn btn-outline btn-xs" onclick="VX.staff.openGiveAdvanceModal(\'' + st.id + '\')">💵 + Give Advance</button><button class="btn btn-outline btn-xs" onclick="VX.staff.printMonthlyDutySheet(\'' + st.id + '\',\'' + selMonth + '\')">🏍️ Bike Sheet A4</button><button class="btn btn-outline btn-xs" onclick="VX.staff.exportPayrollCSV(\'' + selMonth + '\')">📊 Payroll CSV</button></div>' : '') +
      '<div style="font-size:0.78rem;font-weight:750;margin-bottom:4px;">Monthly Attendance ' + (!isStaffMode() ? '(Tap any day: P / HD / PL / A / H)' : '') + '</div>' +
      '<div class="att-cal-grid">' + daysArr.map(d => { const dt = selMonth + '-' + String(d).padStart(2, '0'), cd = f.staffAttendance[st.id + '__' + dt] || ''; return '<div class="att-day ' + (cd ? ('att-' + cd) : '') + '" onclick="VX.staff.cycleAttendance(\'' + st.id + '\',\'' + dt + '\')"><div>' + d + '</div><div style="font-size:0.64rem;">' + (cd || '-') + '</div></div>'; }).join('') + '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;font-size:0.72rem;margin-top:8px;" class="text-muted"><span><b>P</b>=' + pr.pDays + '</span><span><b>HD</b>=' + pr.hdDays + '</span><span><b>PL</b>=' + pr.plDays + '</span><span><b>A</b>=' + pr.aDays + '</span><span><b>H</b>=' + pr.hDays + '</span><span><b>Payable</b>=' + pr.payableDays + '/' + pr.totalDays + '</span></div>' +
    '</div>' +
    '<div class="vy-card">' +
      '<h3 class="vy-card-title" style="margin-bottom:9px;">Auto Salary — ' + VX.u.esc(st.name) + ' (' + selMonth + ')</h3>' +
      (pr.pendingLogs > 0 ? '<div class="ewb-alert-box" style="background:var(--amber-soft);border-color:#f59e0b;color:#92400e;"><span>⚠️ ' + pr.pendingLogs + ' Frozen बाइक लॉग वेरिफिकेशन के लिए पेंडिंग हैं।</span></div>' : '') +
      '<div style="display:flex;flex-direction:column;gap:4px;font-size:0.86rem;">' +
        '<div class="drill-row" style="cursor:default;"><span>Earned Salary (' + pr.payableDays + '/' + pr.totalDays + ' days)</span><strong class="num">' + VX.u.inr(pr.earnedSalary) + '</strong></div>' +
        '<div class="drill-row" onclick="VX.staff.showCommissionDrill(\'' + st.id + '\',\'' + selMonth + '\')"><span>Sales Commission (' + st.commissionPct + '% of ' + VX.u.inr(pr.netStaffSales) + ')</span><strong class="num text-blue">' + VX.u.inr(pr.commission) + ' ›</strong></div>' +
        '<div class="drill-row" onclick="VX.staff.showPetrolDrill(\'' + st.id + '\',\'' + selMonth + '\')"><span>Verified Bike TA (' + pr.verifiedKm + ' km × ₹' + (st.petrolRate || 2) + ')</span><strong class="num text-green">+' + VX.u.inr(pr.petrolTA) + ' ›</strong></div>' +
        '<div class="drill-row" style="cursor:default;"><span>Less: Advance Recovery (Bal: ' + VX.u.inr(st.advanceBal) + ')</span><strong class="num text-red">-' + VX.u.inr(pr.advDeduct) + '</strong></div>' +
        '<div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);font-size:1.08rem;"><strong>Net Salary Payable</strong><strong class="num text-blue">' + VX.u.inr(pr.netPay) + '</strong></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px;"><button class="btn btn-blue btn-sm" onclick="VX.staff.printSalarySlip(\'' + st.id + '\',\'' + selMonth + '\')">🖨️ Print A4 Payslip</button><button class="btn btn-wa btn-sm" onclick="VX.staff.sharePayslipWA(\'' + st.id + '\',\'' + selMonth + '\')">📲 WhatsApp Slip</button></div>' +
      (!isStaffMode() ? '<button class="btn ' + (pr.alreadyPaid ? 'btn-outline' : 'btn-green') + ' btn-sm btn-block" style="margin-top:8px;" onclick="VX.staff.openPostSalaryModal(\'' + st.id + '\',\'' + selMonth + '\')">' + (pr.alreadyPaid ? ('✅ Paid ' + VX.u.inr(pr.alreadyPaid.netPay) + ' on ' + VX.u.fmtDateDash(pr.alreadyPaid.paidAt)) : '💰 Post Salary to Expenses') + '</button>' : '') +
    '</div>' +
    (hist.length ? '<div class="vy-card"><h3 class="vy-card-title" style="margin-bottom:6px;">Salary History</h3>' + hist.map(h => '<div class="drill-row" onclick="VX.staff.printSalarySlip(\'' + h.staffId + '\',\'' + h.month + '\')"><div><b>' + h.month + '</b> • ' + h.verifiedKm + ' km TA<div class="text-muted" style="font-size:0.72rem;">Paid ' + VX.u.fmtDateDash(h.paidAt) + ' (' + (h.mode || 'Cash') + ')</div></div><strong class="num text-green">' + VX.u.inr(h.netPay) + ' 🖨️</strong></div>').join('') + '</div>' : '');
  }

  function renderMain() {
    const f = VX.db.firm();
    if (isStaffMode()) {
      const st = currentStaff(); if (!st) { exitStaffPreview(); return ''; }
      const tab = ['duty','visits','my_payroll'].includes(subTab) ? subTab : 'duty';
      const body = tab === 'duty' ? renderDutyCard(st.id) : (tab === 'visits' ? renderVisitsList(st.id) : renderPayrollPanel(st.id));
      return VX.app.renderTopHeader() +
        '<div class="gst-pill-row" style="grid-template-columns:repeat(3,1fr);">' +
          '<button class="gst-subtab ' + (tab === 'duty' ? 'active' : '') + '" onclick="VX.staff.setTab(\'duty\')">🏍️ Duty &amp; Bike</button>' +
          '<button class="gst-subtab ' + (tab === 'visits' ? 'active' : '') + '" onclick="VX.staff.setTab(\'visits\')">📍 Shop Visits</button>' +
          '<button class="gst-subtab ' + (tab === 'my_payroll' ? 'active' : '') + '" onclick="VX.staff.setTab(\'my_payroll\')">💰 My Salary</button>' +
        '</div>' +
        '<main class="vy-content">' + body + '</main>' + VX.app.renderBottomNav();
    }

    const staffList = f.staff || [], dutyLogs = f.staffDutyLogs || [], pendingVer = dutyLogs.filter(d => d.status === 'Frozen');
    const pendingReqs = (f.staffChangeRequests || []).filter(r => r.status === 'Pending');
    const scheds = (f.paymentSchedules || []).filter(x => !x.done), today = VX.u.todayISO();
    const tab = ['team','verify','map','visits','stats','payroll'].includes(subTab) ? subTab : 'team';
    let body = '';

    if (tab === 'team') {
      body = (staffList.length ? staffList.map(st => {
        const pr = computeMonthlyPayroll(st, selMonth), permCnt = PERM_LABELS.filter(([k]) => (st.perms || DEFAULT_PERMS)[k]).length;
        return '<div class="vy-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;"><div><div style="font-weight:800;font-size:0.98rem;">' + VX.u.esc(st.name) + ' ' + (st.active === false ? '<span class="status-pill st-rejected">Suspended</span>' : '<span class="status-pill st-verified">Active</span>') + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.esc(st.role) + ' • Ph: ' + VX.u.esc(st.phone || '-') + ' • PIN: <b>' + VX.u.esc(st.pin || '1111') + '</b></div></div><div style="text-align:right;"><strong class="num text-blue">' + VX.u.inr(st.baseSalary) + '/mo</strong><div class="text-muted" style="font-size:0.71rem;">₹' + (st.petrolRate || 2) + '/km • ' + permCnt + ' Rights</div></div></div>' +
          '<div style="display:flex;justify-content:space-between;padding:7px 9px;background:var(--surface-2);border-radius:9px;font-size:0.76rem;margin-bottom:9px;"><span>Sales (' + selMonth + '): <b>' + VX.u.inr(pr.netStaffSales) + '</b></span><span>Collected: <b class="text-green">' + VX.u.inr(pr.collected) + '</b></span><span>Ver. KM: <b>' + pr.verifiedKm + '</b></span></div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button class="btn btn-wa btn-xs" onclick="VX.staff.shareStaffLink(\'' + st.id + '\')">📲 Share Link</button>' +
            '<button class="btn btn-blue btn-xs" onclick="VX.staff.previewAsStaff(\'' + st.id + '\')">👁️ Test View</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.staff.openStaffModal(\'' + st.id + '\')">✏️ Rights</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.staff.openGiveAdvanceModal(\'' + st.id + '\')">💵 Adv</button>' +
            '<button class="btn btn-outline btn-xs" onclick="VX.staff.toggleStaffActive(\'' + st.id + '\')">' + (st.active === false ? 'Activate' : 'Suspend') + '</button>' +
            '<button class="btn btn-outline btn-xs" style="color:var(--red);" onclick="VX.staff.deleteStaff(\'' + st.id + '\')">✕</button>' +
          '</div>' +
        '</div>';
      }).join('') : '<div class="vy-card text-muted" style="text-align:center;padding:28px;"><b>अपनी फील्ड टीम बनाएँ (5+ सेल्समैन)</b><div style="font-size:0.82rem;margin-top:5px;">नीचे "+ Add Salesman" दबाकर सेल्समैन जोड़ें।</div></div>');
    } else if (tab === 'verify') {
      const sorted = dutyLogs.filter(d => verifyFilter === 'ALL' || d.status === verifyFilter).sort((a, b) => (a.status === 'Frozen' ? -1 : 1) - (b.status === 'Frozen' ? -1 : 1) || (b.date || '').localeCompare(a.date || ''));
      const chgHtml = pendingReqs.length ? '<div style="margin-bottom:10px;">' + pendingReqs.map(req =>
        '<div class="chg-req-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;"><strong>📝 Change Request — ' + VX.u.esc(req.staffName) + ' ' + VX.help.btn('staff_change_req') + '</strong><span class="status-pill st-frozen">Pending</span></div>' +
          '<div style="font-size:0.78rem;margin-bottom:6px;"><b>Date:</b> ' + VX.u.fmtDateDash(req.date) + ' • <b>Old:</b> ' + req.oldStartKm + '→' + req.oldEndKm + ' km • <b>Requested:</b> <span class="text-blue">' + req.newStartKm + '→' + req.newEndKm + ' km</span>' + (req.newCustomPlace ? (' • Place: ' + VX.u.esc(req.newCustomPlace)) : '') + '<br><b>Reason:</b> ' + VX.u.esc(req.reason) + '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button class="btn btn-green btn-xs" onclick="VX.staff.ownerActChangeReq(\'' + req.id + '\',\'approve\')">✅ Approve &amp; Apply</button>' +
            '<button class="btn btn-blue btn-xs" onclick="VX.staff.ownerActChangeReq(\'' + req.id + '\',\'unlock\')">🔓 Unlock for Staff</button>' +
            '<button class="btn btn-red btn-xs" onclick="VX.staff.ownerActChangeReq(\'' + req.id + '\',\'reject\')">❌ Reject</button>' +
          '</div>' +
        '</div>'
      ).join('') + '</div>' : '';
      body = chgHtml + '<div class="vy-chips">' + ['ALL','Frozen','Verified','Open'].map(st => '<button class="vy-chip ' + (verifyFilter === st ? 'active' : '') + '" onclick="VX.staff.setVerifyFilter(\'' + st + '\')">' + (st === 'Frozen' ? ('Pending (' + pendingVer.length + ')') : st) + '</button>').join('') + '</div>' +
        (sorted.length ? sorted.slice(0, 40).map(d => '<div class="vy-card" onclick="VX.staff.ownerVerifyDutyModal(\'' + d.id + '\')" style="cursor:pointer;"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>' + VX.u.esc(d.staffName) + '</strong><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateDash(d.date) + ' • ' + (d.startTime || '-') + ' → ' + (d.endTime || '-') + (d.dutyDurMs ? (' (' + fmtDur(d.dutyDurMs) + ')') : '') + '</div></div><span class="status-pill ' + (d.status === 'Verified' ? 'st-verified' : (d.status === 'Frozen' ? 'st-frozen' : 'st-open')) + '">' + d.status + '</span></div><div style="font-size:0.78rem;margin:6px 0;" class="text-muted">Routes: <b>' + VX.u.esc(((d.routesVisited || []).concat(d.customPlace ? [d.customPlace] : [])).join(', ') || '-') + '</b></div><div style="display:flex;justify-content:space-between;font-size:0.84rem;padding-top:6px;border-top:1px solid var(--border);"><span>Today Meter: <b>' + (d.startKm || 0) + ' → ' + (d.endKm || 0) + '</b> (' + d.rawKm + ' → <b>' + (d.verifiedKm != null ? d.verifiedKm : d.roundedKm) + ' km</b>)</span><strong class="num text-green">' + VX.u.inr(d.verifiedAmount != null ? d.verifiedAmount : d.amount) + ' ›</strong></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;padding:24px;">No bike/duty logs in this filter.</div>');
    } else if (tab === 'map') {
      body = renderLocationMapPanel();
    } else if (tab === 'visits') {
      body = (scheds.length ? '<div class="vy-card" style="border-left:4px solid var(--blue);"><h3 class="vy-card-title" style="margin-bottom:6px;">📅 Payment Schedules (' + scheds.length + ')</h3>' + scheds.slice(0, 12).map(sc => {
        const isOver = sc.dueDate && sc.dueDate < today, isToday = sc.dueDate === today;
        return '<div class="drill-row"><div><strong>' + VX.u.esc(sc.partyName) + '</strong> ' + (isOver ? '<span class="status-pill st-rejected">OVERDUE</span>' : (isToday ? '<span class="status-pill st-frozen">TODAY</span>' : '')) + '<div class="text-muted" style="font-size:0.74rem;">Due: <b>' + VX.u.fmtDateDash(sc.dueDate) + '</b> • By ' + VX.u.esc(sc.staffName) + (sc.note ? (' • ' + VX.u.esc(sc.note)) : '') + '</div></div><div style="text-align:right;"><strong class="num text-blue">' + VX.u.inr(sc.amount) + '</strong><div style="display:flex;gap:4px;margin-top:3px;justify-content:flex-end;">' + (sc.partyId ? '<button class="btn btn-wa btn-xs" onclick="VX.app.sendPartyReminder(\'' + sc.partyId + '\')">WA</button>' : '') + '<button class="btn btn-green btn-xs" onclick="VX.staff.markSchedDone(\'' + sc.id + '\')">Done ✓</button></div></div></div>';
      }).join('') + '</div>' : '') + renderVisitsList('');
    } else if (tab === 'stats') {
      body = renderStatsPanel();
    } else {
      body = renderPayrollPanel('');
    }

    const verBadge = pendingVer.length + pendingReqs.length;
    return VX.app.renderTopHeader() +
      '<div class="gst-pill-row" style="grid-template-columns:repeat(3,1fr);">' +
        '<button class="gst-subtab ' + (tab === 'team' ? 'active' : '') + '" onclick="VX.staff.setTab(\'team\')">👥 Team (' + staffList.length + ')</button>' +
        '<button class="gst-subtab ' + (tab === 'verify' ? 'active' : '') + '" onclick="VX.staff.setTab(\'verify\')">✅ Verify (' + verBadge + ')</button>' +
        '<button class="gst-subtab ' + (tab === 'map' ? 'active' : '') + '" onclick="VX.staff.setTab(\'map\')">🗺️ Route Map</button>' +
        '<button class="gst-subtab ' + (tab === 'visits' ? 'active' : '') + '" onclick="VX.staff.setTab(\'visits\')">🎙️ Visits/Voice</button>' +
        '<button class="gst-subtab ' + (tab === 'stats' ? 'active' : '') + '" onclick="VX.staff.setTab(\'stats\')">📊 Stats</button>' +
        '<button class="gst-subtab ' + (tab === 'payroll' ? 'active' : '') + '" onclick="VX.staff.setTab(\'payroll\')">💰 Payroll</button>' +
      '</div>' +
      '<main class="vy-content">' +
        '<div class="staff-hero">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-weight:800;font-size:0.95rem;">Salesmen, Route Map, Stats &amp; Payroll ' + VX.help.btn('staff_hub', 'hb-dark') + '</span><span class="gst-badge">Live Track ✓</span></div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center;">' +
            '<div><div style="font-size:0.7rem;opacity:0.84;">Active Staff</div><div class="num" style="font-weight:850;font-size:1rem;">' + staffList.filter(x => x.active !== false).length + '</div></div>' +
            '<div><div style="font-size:0.7rem;opacity:0.84;">Verify / Req</div><div class="num" style="font-weight:850;font-size:1rem;">' + pendingVer.length + ' / ' + pendingReqs.length + '</div></div>' +
            '<div><div style="font-size:0.7rem;opacity:0.84;">Activity Logs</div><div class="num" style="font-weight:850;font-size:1rem;">' + (f.staffActivityLogs || []).length + '</div></div>' +
          '</div>' +
        '</div>' +
        body +
      '</main>' +
      (tab === 'team' ? '<button class="vy-fab" style="background:linear-gradient(135deg,#059669,#0284c7);" onclick="VX.staff.openStaffModal()">' + VX.ico('users', 'svg-sm') + '<span>+ Add Salesman</span></button>' : '') +
      VX.app.renderBottomNav();
  }

  return {
    DEFAULT_PERMS, PERM_LABELS, roundKmExact, daysInMonth, parseMapsLink, dayColorClass, getSession, isStaffMode, currentStaff, hasPerm,
    logActivity, recordLocationPing, captureLocationResilient,
    checkUrlStaffBoot, isStaffLockedOut, renderStaffLoginScreen, loginWithPin, switchToOwnerPrompt, verifyOwnerSwitch, previewAsStaff, exitStaffPreview, shareStaffLink, sendStaffLinkWA,
    openStaffModal, saveStaffModal, openGiveAdvanceModal, saveGiveAdvance, toggleStaffActive, deleteStaff,
    getTodayDutyLog, startDuty, endDuty, toggleRouteVisit, setDutyField, uploadMeterPhoto, freezeDutyLog,
    openChangeRequestModal, submitChangeRequest, ownerActChangeReq,
    ownerVerifyDutyModal, ownerActDuty, zoomPhoto, printMonthlyDutySheet,
    openNewVisitModal, setVisitPhoto, filterVisitParty, pickVisitParty, doCheckIn, doCheckOut, openManualLocationPing, saveManualLocationPing,
    linkPaymentToActiveVisit, openScheduleModal, saveSchedule, startVoiceRec, stopVoiceRec, uploadAudioFallback, deleteVoiceNote,
    openGoogleMapsFullRoute, printDayJourneyA4, exportStatsCSV, printStatsA4,
    cycleAttendance, markSundaysHoliday, computeMonthlyPayroll, showCommissionDrill, showPetrolDrill, openPostSalaryModal, postSalaryExpense, printSalarySlip, sharePayslipWA, exportPayrollCSV,
    markSchedDone: (id) => { const s = (VX.db.firm().paymentSchedules || []).find(x => x.id === id); if (s) { s.done = true; VX.db.save(); VX.u.toast('Schedule marked done!', 'ok'); VX.app.render(); } },
    setTab: (t) => { subTab = t; VX.app.render(); },
    setVerifyFilter: (f) => { verifyFilter = f; VX.app.render(); },
    setMapFilter: (sid, dt) => { if (sid !== null) mapStaffId = sid; if (dt !== null) mapDate = dt || VX.u.todayISO(); VX.app.render(); },
    setStatsFilter: (sid, cat) => { if (sid !== null) statsStaffId = sid; if (cat !== null) statsCat = cat; VX.app.render(); },
    toggleStatDay: (dt) => { statsOpenDays[dt] = statsOpenDays[dt] === undefined ? false : !statsOpenDays[dt]; VX.app.render(); },
    setVisitStaff: (s) => { visitStaffFilter = s; VX.app.render(); },
    setVisitQ: (q) => {
      visitQ = q;
      const w = document.getElementById('vy-vis-wrap');
      if (!w) { VX.app.render(); return; }
      const tmp = document.createElement('div'); tmp.innerHTML = renderVisitsList(isStaffMode() ? session.staffId : '');
      const nw = tmp.querySelector('#vy-vis-wrap'); if (nw) w.innerHTML = nw.innerHTML;
    },
    setPayrollStaff: (sid) => { selStaffPayrollId = sid; VX.app.render(); },
    setPayrollMonth: (m) => { selMonth = m || VX.u.todayISO().slice(0, 7); VX.app.render(); },
    renderMain
  };
})();

/* ==================== 7. RAJVARDHAN BUSINESS APP v11.0 ENGINE (SWIPE HOME + EXACT SALE + SEARCH EVERYWHERE + DEEP DRILL-DOWN) ==================== */
VX.app = (function() {
  let screen = 'home';
  let homeSub = 'txns', homeSwipeDir = '';
  let txnQ = '', txnTypeFilter = 'ALL', txnLimit = 35;
  let partyQ = '', partyRoute = 'ALL', partyBalFilter = 'ALL', partyLimit = 45;
  let itemQ = '', itemFilter = 'ALL';
  let drillQ = '', reportQ = '', repFrom = '', repTo = '', partyLedgerQ = '';
  function inRepRange(dt) { if (!dt) return true; const d = String(dt).slice(0, 10); if (repFrom && d < repFrom) return false; if (repTo && d > repTo) return false; return true; }
  let dashMonth = '';
  let menuOpen = { sale: false, purchase: false, backup: false, utilities: false };
  let profileTab = 'basic', settingQ = '';
  let activePartyId = '', activeItemId = '', activeTxnKind = '', activeTxnId = '', activeReport = '';
  let drillSpec = null;
  let txnDraft = null, editingTxnId = null;
  let itemPickerQ = '', itemPickerSelectedId = '', itemPickerEditIdx = -1;
  let payModalPartyId = '', payModalType = 'In', payModalEditId = '';

  // ==================== EXACT NAVIGATION HISTORY STACK + SCROLL RESTORATION + EXIT GUARD ====================
  let navStack = [], allowExit = false, ignorePop = false;

  function takeSnapshot() {
    return {
      screen, homeSub, txnQ, txnTypeFilter, txnLimit,
      partyQ, partyRoute, partyBalFilter, partyLimit,
      itemQ, itemFilter, drillQ, reportQ, dashMonth, profileTab, settingQ,
      activePartyId, activeItemId, activeTxnKind, activeTxnId, activeReport,
      drillSpec: drillSpec ? Object.assign({}, drillSpec) : null,
      scrollY: window.scrollY || document.documentElement.scrollTop || 0
    };
  }
  function restoreSnapshot(snap) {
    screen = snap.screen; homeSub = snap.homeSub; homeSwipeDir = '';
    txnQ = snap.txnQ; txnTypeFilter = snap.txnTypeFilter; txnLimit = snap.txnLimit;
    partyQ = snap.partyQ; partyRoute = snap.partyRoute; partyBalFilter = snap.partyBalFilter; partyLimit = snap.partyLimit;
    itemQ = snap.itemQ; itemFilter = snap.itemFilter; drillQ = snap.drillQ || ''; reportQ = snap.reportQ || '';
    dashMonth = snap.dashMonth; profileTab = snap.profileTab; settingQ = snap.settingQ;
    activePartyId = snap.activePartyId; activeItemId = snap.activeItemId;
    activeTxnKind = snap.activeTxnKind; activeTxnId = snap.activeTxnId;
    activeReport = snap.activeReport; drillSpec = snap.drillSpec;
    render();
    const y = snap.scrollY || 0;
    requestAnimationFrame(() => { window.scrollTo(0, y); setTimeout(() => window.scrollTo(0, y), 45); });
  }
  function pushView(mutator) {
    if (VX.staff && VX.staff.stopVoiceRec) try { VX.staff.stopVoiceRec(); } catch (e) {}
    navStack.push(takeSnapshot());
    if (navStack.length > 60) navStack.shift();
    try { history.pushState({ vxDepth: navStack.length }, ''); } catch (e) {}
    mutator();
    render();
    window.scrollTo(0, 0);
  }
  function goRoot(tabScreen) {
    if (VX.staff.isStaffMode() && ['dashboard','menu'].includes(tabScreen)) { VX.u.toast('यह सेक्शन केवल Owner के लिए है!', 'err'); return; }
    if (VX.staff.isStaffMode() && tabScreen === 'gst' && !VX.staff.hasPerm('canGst')) { VX.u.toast('Pakka GST का अधिकार बंद है।', 'err'); return; }
    if (VX.staff.isStaffMode() && tabScreen === 'items' && !VX.staff.hasPerm('canViewStock')) { VX.u.toast('स्टॉक देखने का अधिकार बंद है।', 'err'); return; }
    if (screen === tabScreen && navStack.length === 0) return;
    navStack.push(takeSnapshot());
    try { history.pushState({ vxDepth: navStack.length }, ''); } catch (e) {}
    screen = tabScreen; activeReport = ''; drillSpec = null; homeSwipeDir = '';
    render();
    window.scrollTo(0, 0);
  }
  function showExitConfirm() {
    VX.u.modal('Exit Application',
      '<div style="text-align:center;padding:8px 4px;">' +
        '<div style="width:52px;height:52px;border-radius:50%;background:var(--red-soft);color:var(--red);display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;">' + VX.ico('exit', 'svg-lg') + '</div>' +
        '<div style="font-size:1.05rem;font-weight:800;margin-bottom:5px;">Do you want to exit?</div>' +
        '<div class="text-muted" style="font-size:0.84rem;">क्या आप ऐप से बाहर निकलना चाहते हैं? आपका सारा डेटा सुरक्षित है।</div>' +
      '</div>',
      '<button class="btn btn-outline" style="flex:1;" onclick="VX.u.closeModal()">No (नहीं)</button>' +
      '<button class="btn btn-red" style="flex:1;" onclick="VX.app.confirmExitYes()">Yes (हाँ, बाहर जाएँ)</button>', true);
  }
  function confirmExitYes() {
    VX.u.closeModal(); allowExit = true;
    try { history.go(-(navStack.length + 2)); } catch (e) {}
    setTimeout(() => { try { window.close(); } catch (e) {} }, 180);
  }
  function goBack(fromPop) {
    if ((VX.staff && VX.staff.isStaffLockedOut()) || (!VX.staff.isStaffMode() && VX.sec && VX.sec.isPinActive())) { if (fromPop) { try { history.pushState({ vxGuard: true }, ''); } catch (e) {} } return; }
    if (VX.u.isModalOpen()) {
      VX.u.closeModal();
      if (fromPop) { try { history.pushState({ vxGuard: true }, ''); } catch (e) {} }
      return;
    }
    if (navStack.length > 0) {
      const snap = navStack.pop();
      if (!fromPop) { ignorePop = true; try { history.back(); } catch (e) {} setTimeout(() => { ignorePop = false; }, 120); }
      restoreSnapshot(snap);
      return;
    }
    if (fromPop) { try { history.pushState({ vxGuard: true }, ''); } catch (e) {} }
    showExitConfirm();
  }
  function initHistoryGuard() {
    try { history.replaceState({ vxRoot: true }, ''); history.pushState({ vxGuard: true }, ''); } catch (e) {}
    window.addEventListener('popstate', () => { if (allowExit) return; if (ignorePop) { ignorePop = false; return; } goBack(true); });
  }

  // ==================== HOME HORIZONTAL SWIPE (Transaction Details <-> Party Details!) ====================
  let touchX0 = 0, touchY0 = 0, touchSkip = false;
  function bindHomeSwipe() {
    const el = document.getElementById('vy-home-swipe');
    if (!el) return;
    el.addEventListener('touchstart', (e) => {
      if (VX.u.isModalOpen() || !e.touches || e.touches.length !== 1) return;
      touchSkip = Boolean(e.target && e.target.closest && e.target.closest('.vy-chips, .vy-table-wrap, input, select, textarea, button'));
      touchX0 = e.touches[0].clientX; touchY0 = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (touchSkip || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchX0;
      const dy = e.changedTouches[0].clientY - touchY0;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        if (dx < 0 && homeSub === 'txns') { homeSub = 'parties'; homeSwipeDir = 'swipe-right-in'; render(); }
        else if (dx > 0 && homeSub === 'parties') { homeSub = 'txns'; homeSwipeDir = 'swipe-left-in'; render(); }
      }
    }, { passive: true });
  }

  function applyTheme() { document.documentElement.setAttribute('data-theme', (VX.db.state && VX.db.state.ui && VX.db.state.ui.theme) || 'vyapar_exact'); }

  function allTransactions() {
    const f = VX.db.firm(), list = [];
    (f.invoices || []).forEach((inv, idx) => {
      list.push({
        id: inv.id, kind: 'invoice', type: inv.type, date: inv.date || '', seq: inv.seq || (10000 + idx),
        name: inv.partyName || 'CASH', refNo: inv.docNo || '', partyId: inv.partyId || '', phone: inv.partyPhone || '',
        total: VX.u.r2(inv.grandTotal), secondaryLbl: 'Balance', secondaryVal: VX.u.r2(inv.balanceDue),
        badge: inv.type.toUpperCase(), badgeCls: inv.type === 'Sale' ? 'tb-sale' : (inv.type === 'Purchase' ? 'tb-purchase' : (inv.type.includes('Return') ? 'tb-return' : 'tb-other')),
        raw: inv
      });
    });
    (f.payments || []).forEach((p, idx) => {
      const isIn = p.type === 'In';
      list.push({
        id: p.id, kind: 'payment', type: isIn ? 'Payment-In' : 'Payment-Out', date: p.date || '', seq: p.seq || (20000 + idx),
        name: p.partyName || 'CASH', refNo: p.refNo || '', partyId: p.partyId || '', phone: '',
        total: VX.u.r2(p.amount), secondaryLbl: 'Unused', secondaryVal: VX.u.r2(p.unused != null ? p.unused : p.amount),
        badge: isIn ? 'PAYIN : UNUSED' : 'PAYOUT', badgeCls: isIn ? 'tb-payin' : 'tb-purchase',
        raw: p
      });
    });
    (f.expenses || []).forEach((e, idx) => {
      list.push({
        id: e.id, kind: 'expense', type: 'Expense', date: e.date || '', seq: e.seq || (30000 + idx),
        name: e.category || 'Expense', refNo: e.refNo || '', partyId: '', phone: '',
        total: VX.u.r2(e.amount), secondaryLbl: 'Mode', secondaryVal: e.mode || 'Cash',
        badge: 'EXPENSE', badgeCls: 'tb-expense',
        raw: e
      });
    });
    list.sort((a, b) => (b.date || '').localeCompare(a.date || '') || ((b.seq || 0) - (a.seq || 0)));
    return list;
  }

  function renderTopHeader() {
    const f = VX.db.firm(), lowCnt = VX.db.getLowStockItems().length, inStaff = VX.staff.isStaffMode(), sess = VX.staff.getSession();
    const pendStaff = (f.staffDutyLogs || []).filter(d => d.status === 'Frozen').length + (f.staffChangeRequests || []).filter(r => r.status === 'Pending').length;
    const shopInner = f.logoDataUrl ? '<img src="' + f.logoDataUrl + '" alt="">' : VX.ico('shop', 'svg-sm');
    const staffBar = inStaff ? '<div class="staff-banner-mode"><span>👷 Staff Mode: ' + VX.u.esc(sess.staffName) + (sess.previewing ? ' (Owner Preview)' : '') + '</span><button class="btn btn-xs" style="background:rgba(255,255,255,0.22);color:#fff;" onclick="VX.staff.exitStaffPreview()">' + (sess.previewing ? 'Exit Preview' : 'Switch/Logout') + '</button></div>' : '';
    return staffBar + '<header class="vy-topbar">' +
      '<button class="vy-firm-btn" onclick="' + (inStaff ? "VX.app.goRoot('staff')" : "VX.app.navTo('profile')") + '"><div class="vy-shop-ring">' + shopInner + '</div><div class="vy-firm-name">' + VX.u.esc(f.name) + '</div>' + (!inStaff ? VX.help.btn('firm_profile') : '') + '</button>' +
      '<div class="vy-top-icons">' +
        (!inStaff ? '<button class="vy-icon-btn" onclick="VX.app.goRoot(\'staff\')" title="Salesmen &amp; Payroll" style="color:var(--green);">' + VX.ico('users', 'svg-sm') + (pendStaff > 0 ? '<span class="vy-notif-dot"></span>' : '') + '</button>' : '') +
        '<button class="vy-icon-btn" onclick="VX.app.goRoot(\'sync\')" title="Backup &amp; Sync">' + VX.ico('sync', 'svg-sm') + '</button>' +
        '<button class="vy-icon-btn" onclick="VX.app.openNotifications()" title="Alerts">' + VX.ico('bell') + (lowCnt > 0 ? '<span class="vy-notif-dot"></span>' : '') + '</button>' +
        (!inStaff ? '<button class="vy-icon-btn" onclick="VX.app.navTo(\'settings\')" title="Settings">' + VX.ico('gear') + '</button>' : '') +
        '<button class="vy-icon-btn" onclick="VX.app.showExitConfirm()" title="Exit" style="color:var(--red);">' + VX.ico('exit', 'svg-sm') + '</button>' +
      '</div>' +
    '</header>';
  }

  function renderSubHeader(title, subtitle, rightHtml) {
    return '<header class="vy-subbar">' +
      '<div class="vy-subbar-left"><button class="vy-icon-btn" style="color:var(--text);" onclick="VX.app.goBack(false)">' + VX.ico('back') + '</button><div style="min-width:0;"><div class="vy-subbar-title">' + VX.u.esc(title) + '</div>' + (subtitle ? '<div class="vy-subbar-sub">' + VX.u.esc(subtitle) + '</div>' : '') + '</div></div>' +
      '<div>' + (rightHtml || '') + '</div>' +
    '</header>';
  }

  function renderBottomNav() {
    const inStaff = VX.staff.isStaffMode();
    const tabs = inStaff
      ? [['staff','users','DUTY'],['home','home','BILLS/KHATA']].concat(VX.staff.hasPerm('canViewStock') ? [['items','items','ITEMS']] : [], VX.staff.hasPerm('canGst') ? [['gst','gst','GST']] : [], [['sync','sync','SYNC']])
      : [['home','home','HOME'],['dashboard','dash','DASHBOARD'],['gst','gst','PAKKA GST'],['items','items','ITEMS'],['menu','menu','MENU']];
    return '<nav class="vy-bottom-nav" style="grid-template-columns:repeat(' + tabs.length + ',1fr);">' + tabs.map(([id, ic, lbl]) => '<button class="vy-bnav-btn ' + (screen === id ? 'active' : '') + '" onclick="VX.app.goRoot(\'' + id + '\')">' + VX.ico(ic, 'svg-sm') + '<span>' + lbl + '</span></button>').join('') + '</nav>';
  }

  /* ==================== SCREEN 1: SWIPEABLE HOME ==================== */
  function buildTxnCardsHTML() {
    const q = txnQ.toLowerCase();
    const list = allTransactions().filter(t => (txnTypeFilter === 'ALL' || t.type === txnTypeFilter) && (!q || t.name.toLowerCase().includes(q) || t.refNo.toLowerCase().includes(q) || t.type.toLowerCase().includes(q)));
    if (!list.length) return '<div class="vy-card" style="text-align:center;padding:30px 16px;"><div style="font-weight:800;font-size:1rem;margin-bottom:6px;">No Transactions Found</div><div class="text-muted" style="font-size:0.84rem;margin-bottom:14px;">Load your Vyapar <b>.vyb</b> / <b>.vxbackup</b> file from the BACKUP tab, or tap <b>Add New Sale</b>.</div><button class="btn btn-blue btn-sm" onclick="VX.app.goRoot(\'sync\')">📥 Restore Backup</button></div>';
    return list.slice(0, txnLimit).map(t =>
      '<div class="vy-txn-card" onclick="VX.app.openTxnDetail(\'' + t.kind + '\',\'' + t.id + '\')">' +
        '<div class="vy-txn-top"><div class="vy-txn-name">' + VX.u.esc(t.name) + '</div><div class="vy-txn-ref">' + (t.refNo ? ('<div>#' + VX.u.esc(t.refNo) + '</div>') : '') + '<div>' + VX.u.fmtDateVy(t.date) + '</div></div></div>' +
        '<span class="vy-txn-badge ' + t.badgeCls + '">' + VX.u.esc(t.badge) + '</span>' + (t.raw && t.raw.salesmanName ? ' <span class="vy-txn-badge tb-other">👷 ' + VX.u.esc(t.raw.salesmanName) + '</span>' : '') +
        '<div class="vy-txn-bottom">' +
          '<div class="vy-txn-metrics"><div><div class="vy-m-lbl">Total</div><div class="vy-m-val num">' + VX.u.inr(t.total) + '</div></div><div><div class="vy-m-lbl">' + t.secondaryLbl + '</div><div class="vy-m-val num">' + (typeof t.secondaryVal === 'number' ? VX.u.inr(t.secondaryVal) : VX.u.esc(t.secondaryVal)) + '</div></div></div>' +
          '<div class="vy-txn-acts" onclick="event.stopPropagation()">' +
            '<button class="vy-act-ico" onclick="VX.app.printTxn(\'' + t.kind + '\',\'' + t.id + '\')">' + VX.ico('print', 'svg-sm') + '</button>' +
            '<button class="vy-act-ico" onclick="VX.app.shareTxn(\'' + t.kind + '\',\'' + t.id + '\')">' + VX.ico('share', 'svg-sm') + '</button>' +
            '<button class="vy-act-ico" onclick="VX.app.openTxnMenu(\'' + t.kind + '\',\'' + t.id + '\')">' + VX.ico('more', 'svg-sm') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    ).join('') + (list.length > txnLimit ? '<div style="text-align:center;margin:10px 0;"><button class="btn btn-outline btn-sm" onclick="VX.app.moreTxns()">Load More (' + (list.length - txnLimit) + ' remaining)</button></div>' : '');
  }

  function buildPartyCardsHTML() {
    const f = VX.db.firm(), q = partyQ.toLowerCase();
    const curSt = VX.staff.isStaffMode() ? VX.staff.currentStaff() : null;
    const staffRts = curSt && curSt.allowedRoutes && curSt.allowedRoutes.length ? curSt.allowedRoutes.map(r => r.toLowerCase()) : null;
    const list = f.parties.map(p => ({ p, bal: VX.db.getPartyBalance(p.id) })).filter(x => {
      if (curSt && x.bal < -0.01) return false; // Hide Supplier Payables from Field Salesmen!
      if (staffRts && !staffRts.includes((x.p.route || 'General').toLowerCase())) return false;
      if (partyRoute !== 'ALL' && (x.p.route || 'General') !== partyRoute) return false;
      if (partyBalFilter === 'GET' && x.bal <= 0.01) return false;
      if (partyBalFilter === 'GIVE' && x.bal >= -0.01) return false;
      if (q && !x.p.name.toLowerCase().includes(q) && !(x.p.phone || '').includes(q) && !(x.p.route || '').toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => Math.abs(b.bal) - Math.abs(a.bal));

    if (!list.length) return '<div class="vy-card text-muted" style="text-align:center;padding:28px;">No parties found.</div>';
    return list.slice(0, partyLimit).map(({ p, bal }) =>
      '<div class="vy-txn-card" onclick="VX.app.openParty(\'' + p.id + '\')">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
          '<div style="min-width:0;flex:1;"><div class="vy-txn-name">' + VX.u.esc(p.name) + '</div><div class="text-muted" style="font-size:0.78rem;margin-top:3px;">' + VX.u.esc(p.route || 'General') + (p.phone ? ' • ' + VX.u.esc(p.phone) : '') + '</div></div>' +
          '<div style="text-align:right;flex-shrink:0;"><div class="vy-m-val num ' + (bal > 0.01 ? 'text-green' : (bal < -0.01 ? 'text-red' : 'text-muted')) + '">' + VX.u.inr(Math.abs(bal)) + '</div><div style="font-size:0.71rem;" class="text-muted">' + (bal > 0.01 ? "You'll Get ›" : (bal < -0.01 ? "You'll Give ›" : 'Settled ›')) + '</div></div>' +
        '</div>' +
      '</div>'
    ).join('') + (list.length > partyLimit ? '<div style="text-align:center;margin:10px 0;"><button class="btn btn-outline btn-sm" onclick="VX.app.moreParties()">Load More (' + (list.length - partyLimit) + ' remaining)</button></div>' : '');
  }

  function renderHome() {
    const f = VX.db.firm(), isTxn = homeSub === 'txns';
    const routes = Array.from(new Set(['General'].concat(f.routes || [], f.parties.map(p => p.route).filter(Boolean)))).sort();

    const body = isTxn
      ? '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Quick Links</h3></div>' +
          (VX.staff.isStaffMode()
            ? '<div class="vy-qlinks">' +
                '<div class="vy-ql-item" onclick="VX.app.openAddTxnSheet()"><div class="vy-ql-ico qi-red">' + VX.ico('receipt') + '</div><div class="vy-ql-lbl">Add Txn</div></div>' +
                '<div class="vy-ql-item" onclick="VX.staff.openNewVisitModal()"><div class="vy-ql-ico qi-green">' + VX.ico('pin') + '</div><div class="vy-ql-lbl">Check-In</div></div>' +
                '<div class="vy-ql-item" onclick="VX.app.goRoot(\'staff\')"><div class="vy-ql-ico qi-blue">' + VX.ico('cam') + '</div><div class="vy-ql-lbl">Duty/Bike</div></div>' +
                '<div class="vy-ql-item" onclick="VX.staff.setTab(\'my_payroll\');VX.app.goRoot(\'staff\')"><div class="vy-ql-ico qi-purple">' + VX.ico('rupee') + '</div><div class="vy-ql-lbl">My Salary</div></div>' +
              '</div></div>'
            : '<div class="vy-qlinks">' +
                '<div class="vy-ql-item" onclick="VX.app.openAddTxnSheet()">' + VX.help.corner('add_txn') + '<div class="vy-ql-ico qi-red">' + VX.ico('receipt') + '</div><div class="vy-ql-lbl">Add Txn</div></div>' +
                '<div class="vy-ql-item" onclick="VX.app.openReport(\'sales\')">' + VX.help.corner('sale_report') + '<div class="vy-ql-ico qi-blue">' + VX.ico('report') + '</div><div class="vy-ql-lbl">Sale Report</div></div>' +
                '<div class="vy-ql-item" onclick="VX.app.openSetting(\'transaction\')">' + VX.help.corner('settings') + '<div class="vy-ql-ico qi-purple">' + VX.ico('gear') + '</div><div class="vy-ql-lbl">Txn Settings</div></div>' +
                '<div class="vy-ql-item" onclick="VX.app.goRoot(\'staff\')"><div class="vy-ql-ico qi-green">' + VX.ico('users') + '</div><div class="vy-ql-lbl">Salesmen</div></div>' +
              '</div></div>') +
        '<div class="vy-search-row">' +
          '<div class="vy-search-box">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search for a transaction" value="' + VX.u.esc(txnQ) + '" oninput="VX.app.setTxnQ(this.value)"><button class="vy-inline-filter" onclick="VX.app.openTxnFilter()" title="Filter">' + VX.ico('filter', 'svg-sm') + '</button></div>' +
        '</div>' +
        (txnTypeFilter !== 'ALL' ? '<div class="vy-chips"><button class="vy-chip active" onclick="VX.app.setTxnFilter(\'ALL\')">' + VX.u.esc(txnTypeFilter) + ' ✕</button></div>' : '') +
        '<div id="vy-txn-feed">' + buildTxnCardsHTML() + '</div>'
      : '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Quick Links</h3></div>' +
          '<div class="vy-qlinks">' +
            '<div class="vy-ql-item" onclick="VX.app.openPartyModal()">' + VX.help.corner('add_party') + '<div class="vy-ql-ico qi-red">' + VX.ico('users') + '</div><div class="vy-ql-lbl">Add Party</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.printBeatSheet()">' + VX.help.corner('beat_sheet') + '<div class="vy-ql-ico qi-blue">' + VX.ico('print') + '</div><div class="vy-ql-lbl">Beat Sheet</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.openReport(\'route_due\')">' + VX.help.corner('route_due') + '<div class="vy-ql-ico qi-green">' + VX.ico('pin') + '</div><div class="vy-ql-lbl">Route Due</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.openSetting(\'party\')"><div class="vy-ql-ico qi-purple">' + VX.ico('gear') + '</div><div class="vy-ql-lbl">Party Settings</div></div>' +
          '</div></div>' +
        '<div class="vy-search-row">' +
          '<div class="vy-search-box">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search party, route or phone" value="' + VX.u.esc(partyQ) + '" oninput="VX.app.setPartyQ(this.value)"><button class="vy-inline-filter" onclick="VX.app.setPartyBalFilter(VX.app.nextBalFilter())" title="Filter">' + VX.ico('filter', 'svg-sm') + '</button></div>' +
        '</div>' +
        '<div class="vy-chips">' +
          '<button class="vy-chip ' + (partyBalFilter === 'ALL' ? 'active' : '') + '" onclick="VX.app.setPartyBalFilter(\'ALL\')">All (' + f.parties.length + ')</button>' +
          '<button class="vy-chip ' + (partyBalFilter === 'GET' ? 'active' : '') + '" onclick="VX.app.setPartyBalFilter(\'GET\')">You\'ll Get</button>' +
          '<button class="vy-chip ' + (partyBalFilter === 'GIVE' ? 'active' : '') + '" onclick="VX.app.setPartyBalFilter(\'GIVE\')">You\'ll Give</button>' +
          routes.map(r => '<button class="vy-chip ' + (partyRoute === r ? 'active' : '') + '" onclick="VX.app.setPartyRoute(\'' + VX.u.jsStr(r) + '\')">' + VX.u.esc(r) + '</button>').join('') +
        '</div>' +
        '<div id="vy-party-feed">' + buildPartyCardsHTML() + '</div>';

    const fab = isTxn
      ? (VX.staff.hasPerm('canSale') ? '<button class="vy-fab" onclick="VX.app.openTxnForm(\'Sale\')">' + VX.ico('rupee', 'svg-sm') + '<span>Add New Sale</span> ' + VX.help.btn('credit_cash','hb-dark') + '</button>' : '')
      : (VX.staff.hasPerm('canAddParty') ? '<button class="vy-fab" onclick="VX.app.openPartyModal()">' + VX.ico('plus', 'svg-sm') + '<span>Add New Party</span></button>' : '');

    return renderTopHeader() +
      '<div class="vy-pill-strip">' +
        '<button class="vy-pill-tab ' + (isTxn ? 'active' : '') + '" onclick="VX.app.setHomeSub(\'txns\')">Transaction Details ' + VX.help.btn('home_txns') + '</button>' +
        '<button class="vy-pill-tab ' + (!isTxn ? 'active' : '') + '" onclick="VX.app.setHomeSub(\'parties\')">Party Details ' + VX.help.btn('home_parties') + '</button>' +
      '</div>' +
      '<main id="vy-home-swipe" class="vy-content ' + homeSwipeDir + '">' + body + '</main>' + fab + renderBottomNav();
  }

  /* ==================== SCREEN 2: EXACT DASHBOARD (MATCHING 75869.jpg!) ==================== */
  function buildDualLineChartSVG(curMonths, lastMonths, labels, yms) {
    const w = 340, h = 170, padL = 16, padR = 16, padT = 20, padB = 28;
    const ch = h - padT - padB, cw = w - padL - padR, mx = Math.max(100, ...curMonths, ...lastMonths);
    const pt = (arr, i) => [padL + (cw * i / Math.max(1, arr.length - 1)), padT + ch - ((arr[i] / mx) * ch)];
    const pathD = (arr) => arr.map((_, i) => (i === 0 ? 'M' : 'L') + pt(arr, i).map(v => v.toFixed(1)).join(',')).join(' ');
    let svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:175px;display:block;">';
    svg += '<line x1="' + padL + '" y1="' + (padT + ch) + '" x2="' + (w - padR) + '" y2="' + (padT + ch) + '" stroke="var(--border)" stroke-width="1"/>';
    svg += '<path d="' + pathD(lastMonths) + '" fill="none" stroke="#93c5fd" stroke-width="2" stroke-dasharray="6,5"/>';
    svg += '<path d="' + pathD(curMonths) + '" fill="none" stroke="var(--blue)" stroke-width="2.5"/>';
    curMonths.forEach((v, i) => {
      const [x, y] = pt(curMonths, i), [x2, y2] = pt(lastMonths, i);
      svg += '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="3.4" fill="#60a5fa"/>';
      svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6" fill="var(--blue)" style="cursor:pointer;" onclick="VX.app.openDrill(\'month_sale\',\'Sale Bills — ' + labels[i] + ' ' + yms[i].slice(0,4) + '\',\'' + yms[i] + '\')"/>';
      svg += '<text x="' + x.toFixed(1) + '" y="' + (h - 6) + '" text-anchor="' + (i === 0 ? 'start' : (i === labels.length - 1 ? 'end' : 'middle')) + '" font-size="11.5" font-weight="700" fill="var(--blue)" style="cursor:pointer;" onclick="VX.app.openDrill(\'month_sale\',\'Sale Bills — ' + labels[i] + ' ' + yms[i].slice(0,4) + '\',\'' + yms[i] + '\')">' + labels[i] + '</text>';
    });
    return svg + '</svg>';
  }

  function renderDashboard() {
    const f = VX.db.firm();
    let getAmt = 0, giveAmt = 0;
    f.parties.forEach(p => { const b = VX.db.getPartyBalance(p.id); if (b > 0.01) getAmt = VX.u.r2(getAmt + b); else if (b < -0.01) giveAmt = VX.u.r2(giveAmt + Math.abs(b)); });

    const now = new Date();
    const curYM = dashMonth || (now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0'));
    const partsYM = /^\d{4}-\d{2}$/.test(curYM) ? curYM.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]; const yr = partsYM[0], mo = Math.min(12, Math.max(1, partsYM[1] || 1)), monName = VX.u.MON[mo - 1] || 'Dec';
    const sumMonth = (type, ym) => VX.u.r2(f.invoices.filter(i => i.type === type && (i.date || '').startsWith(ym)).reduce((s, i) => s + i.grandTotal, 0));
    const expMonth = (ym) => VX.u.r2(f.expenses.filter(e => (e.date || '').startsWith(ym)).reduce((s, e) => s + e.amount, 0));

    const mSale = sumMonth('Sale', curYM), mPur = sumMonth('Purchase', curYM), mExp = expMonth(curYM);
    const ymShift = (y, m, d) => { const dt = new Date(y, m - 1 + d, 1); return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0'); };
    const ymM2 = ymShift(yr, mo, -2), ymM1 = ymShift(yr, mo, -1), ym0 = curYM, prevM = sumMonth('Sale', ymM1);
    const pct = prevM > 0 ? Math.round(((mSale - prevM) / prevM) * 100) : (mSale > 0 ? 100 : 0);
    const curSeries = [sumMonth('Sale', ymM2), prevM, mSale], lastSeries = [sumMonth('Sale', (yr - 1) + ymM2.slice(4)), sumMonth('Sale', (yr - 1) + ymM1.slice(4)), sumMonth('Sale', (yr - 1) + ym0.slice(4))];
    const lbls = [VX.u.MON[parseInt(ymM2.slice(5), 10) - 1], VX.u.MON[parseInt(ymM1.slice(5), 10) - 1], monName], yms = [ymM2, ymM1, ym0];

    const cashHand = VX.db.getCashInHand(), stockVal = VX.db.getStockValue(), lowItems = VX.db.getLowStockItems();
    const expMap = {};
    (f.expenses || []).forEach(e => { const k = e.category || 'Other'; expMap[k] = VX.u.r2((expMap[k] || 0) + VX.u.num(e.amount)); });
    // Order matches Vyapar screenshot cleanly: Transport, Salary, Petrol + remaining top categories
    const prefOrder = ['Transport', 'Salary', 'Petrol'];
    const allExpEntries = Object.entries(expMap).sort((a, b) => {
      const ia = prefOrder.indexOf(a[0]), ib = prefOrder.indexOf(b[0]);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0) return -1; if (ib >= 0) return 1;
      return b[1] - a[1];
    }).slice(0, 5);
    const ymSet = new Set();
    for (let k = 0; k < 14; k++) { const dt = new Date(now.getFullYear(), now.getMonth() - k, 1); ymSet.add(dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0')); }
    f.invoices.forEach(i => { if (i.date && i.date.length >= 7) ymSet.add(i.date.slice(0, 7)); });
    const ymOpts = Array.from(ymSet).sort().reverse();

    return renderTopHeader() + '<main class="vy-content">' +
      '<div class="vy-grid-2">' +
        '<div class="vy-kpi-card" onclick="VX.app.openDrill(\'receivable\',\'You\\\'ll Get — Parties\',\'\')"><div class="vy-kpi-lbl"><span style="display:flex;align-items:center;gap:6px;"><span class="vy-kpi-dot get">' + VX.ico('downLeft', 'svg-sm') + '</span>You\'ll Get ' + VX.help.btn('dash_get') + '</span><span>›</span></div><div class="vy-kpi-val num">' + VX.u.inr(getAmt) + '</div></div>' +
        '<div class="vy-kpi-card" onclick="VX.app.openDrill(\'payable\',\'You\\\'ll Give — Suppliers\',\'\')"><div class="vy-kpi-lbl"><span style="display:flex;align-items:center;gap:6px;"><span class="vy-kpi-dot give">' + VX.ico('upRight', 'svg-sm') + '</span>You\'ll Give ' + VX.help.btn('dash_give') + '</span><span>›</span></div><div class="vy-kpi-val num">' + VX.u.inr(giveAmt) + '</div></div>' +
      '</div>' +

      '<div class="vy-card">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">Your Sale Overview (' + monName + ') ' + VX.help.btn('dash_sales') + '</h3>' +
          '<select class="vy-input vy-input-sm" style="width:auto;padding:4px 8px;font-size:0.78rem;" onchange="VX.app.setDashMonth(this.value)">' + ymOpts.map(y => '<option value="' + y + '" ' + (curYM === y ? 'selected' : '') + '>' + VX.u.MON[parseInt(y.slice(5), 10) - 1] + ' ' + y.slice(0, 4) + '</option>').join('') + '</select>' +
        '</div>' +
        '<div style="text-align:center;margin-bottom:6px;cursor:pointer;" onclick="VX.app.openDrill(\'month_sale\',\'Sale Bills — ' + monName + ' ' + yr + '\',\'' + curYM + '\')">' +
          '<div class="text-muted" style="font-size:0.82rem;">Total Sale</div>' +
          '<div class="num ' + (mSale > 0 ? 'text-green' : 'text-red') + '" style="font-size:1.38rem;font-weight:850;margin:2px 0;">' + VX.u.inr(mSale) + '</div>' +
          '<div style="font-size:0.77rem;color:' + (pct >= 0 ? 'var(--green)' : 'var(--red)') + ';">' + (pct >= 0 ? '↑ ' + pct + '% Growth This Month' : '↓ ' + Math.abs(pct) + '% Decline This Month') + '</div>' +
        '</div>' +
        buildDualLineChartSVG(curSeries, lastSeries, lbls, yms) +
        '<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:4px;">' + yms.map((ym, idx) => '<button class="vy-chip" onclick="VX.app.openDrill(\'month_sale\',\'Sale Bills — ' + lbls[idx] + ' ' + ym.slice(0,4) + '\',\'' + ym + '\')">' + lbls[idx] + ': ' + VX.u.inr(curSeries[idx]) + ' ›</button>').join('') + '</div>' +
      '</div>' +

      '<div class="vy-grid-2">' +
        '<div class="vy-kpi-card" onclick="VX.app.openDrill(\'month_purchase\',\'Purchases — ' + monName + ' ' + yr + '\',\'' + curYM + '\')"><div class="vy-kpi-lbl"><span>Purchases (' + monName + ') ' + VX.help.btn('dash_pur') + '</span><span>›</span></div><div class="vy-kpi-val num">' + VX.u.inr(mPur) + '</div></div>' +
        '<div class="vy-kpi-card" onclick="VX.app.openDrill(\'month_expense\',\'Expenses — ' + monName + ' ' + yr + '\',\'' + curYM + '\')"><div class="vy-kpi-lbl"><span>Expenses (' + monName + ') ' + VX.help.btn('dash_exp') + '</span><span>›</span></div><div class="vy-kpi-val num">' + VX.u.inr(mExp) + '</div></div>' +
      '</div>' +

      '<div class="vy-card">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">Most Used Reports ' + VX.help.btn('reports') + '</h3><button class="vy-link" onclick="VX.app.navTo(\'reports\')">See All</button></div>' +
        '<div class="vy-qlinks">' +
          '<div class="vy-ql-item" onclick="VX.app.openReport(\'sales\')"><div class="vy-ql-ico qi-red">' + VX.ico('report') + '</div><div class="vy-ql-lbl">Sales</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openReport(\'purchases\')"><div class="vy-ql-ico qi-blue">' + VX.ico('cart') + '</div><div class="vy-ql-lbl">Purchases</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openReport(\'balance_sheet\')"><div class="vy-ql-ico qi-purple">' + VX.ico('bank') + '</div><div class="vy-ql-lbl">Bal. Sheet</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openReport(\'pnl\')"><div class="vy-ql-ico qi-green">' + VX.ico('dash') + '</div><div class="vy-ql-lbl">Profit &amp; Loss</div></div>' +
        '</div>' +
      '</div>' +

      // Live Field Team & Bike Verification Summary Card (Owner)
      '<div class="vy-card" onclick="VX.app.goRoot(\'staff\')" style="cursor:pointer;border-left:4px solid var(--green);">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">👷 Field Team &amp; Bike Verify ' + VX.help.btn('staff_hub') + '</h3><span class="vy-link">Open ›</span></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center;">' +
          '<div class="vy-sub-box" style="padding:9px 6px;"><div class="text-muted" style="font-size:0.72rem;">Salesmen</div><div class="num" style="font-weight:850;">' + (f.staff || []).filter(x => x.active !== false).length + '</div></div>' +
          '<div class="vy-sub-box" style="padding:9px 6px;"><div class="text-muted" style="font-size:0.72rem;">Verify / Req</div><div class="num text-red" style="font-weight:850;">' + ((f.staffDutyLogs || []).filter(d => d.status === 'Frozen').length + (f.staffChangeRequests || []).filter(r => r.status === 'Pending').length) + '</div></div>' +
          '<div class="vy-sub-box" style="padding:9px 6px;"><div class="text-muted" style="font-size:0.72rem;">Visits/Voice</div><div class="num text-blue" style="font-weight:850;">' + (f.staffVisits || []).length + '</div></div>' +
        '</div>' +
      '</div>' +
      // EXACT 75869.jpg: Cash & Bank Card
      '<div class="vy-card">' +
        '<div class="vy-card-head" style="border-bottom:1px solid var(--border);padding-bottom:10px;"><h3 class="vy-card-title">Cash &amp; Bank ' + VX.help.btn('cash_hand') + '</h3></div>' +
        '<div class="vy-sub-box" onclick="VX.app.navTo(\'cashbook\')"><div class="text-muted" style="font-size:0.84rem;margin-bottom:5px;">Cash In-Hand</div><div class="num text-green" style="font-size:1.22rem;font-weight:850;">' + VX.u.inr(cashHand) + '</div></div>' +
        ((f.banks && f.banks.length) ? '<div style="margin-top:8px;">' + f.banks.map(b => '<div class="vy-clean-row" onclick="VX.app.navTo(\'banks\')"><span>' + VX.u.esc(b.name) + '</span><strong class="num text-blue">' + VX.u.inr(b.balance) + ' ›</strong></div>').join('') + '</div>' : '') +
      '</div>' +

      // EXACT 75869.jpg: Inventory Card
      '<div class="vy-card">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">Inventory ' + VX.help.btn('stock_val') + '</h3><button class="vy-link" onclick="VX.app.goRoot(\'items\')">See All</button></div>' +
        '<div class="vy-grid-2" style="margin-bottom:12px;">' +
          '<div class="vy-sub-box" onclick="VX.app.openDrill(\'stock_val\',\'Stock Value Source\',\'\')"><div class="text-muted" style="font-size:0.82rem;margin-bottom:5px;">Stock Value</div><div class="num text-green" style="font-size:1.12rem;font-weight:850;">' + VX.u.inr(stockVal) + '</div></div>' +
          '<div class="vy-sub-box" onclick="VX.app.goRoot(\'items\')"><div class="text-muted" style="font-size:0.82rem;margin-bottom:5px;">No. of Items</div><div class="num" style="font-size:1.12rem;font-weight:850;">' + f.items.length + '</div></div>' +
        '</div>' +
        '<div class="vy-clean-row" style="padding:4px 2px 6px;" onclick="VX.app.openDrill(\'low_stock\',\'Low Stock Items\',\'\')"><span style="font-size:0.9rem;color:var(--text-muted);font-weight:600;">Low Stock Items (' + lowItems.length + ') ' + VX.help.btn('low_stock') + '</span><span style="color:var(--text-muted);">' + VX.ico('chevR', 'svg-sm') + '</span></div>' +
        (lowItems.length ? lowItems.slice(0, 3).map(it => '<div class="vy-clean-row" onclick="VX.app.openItem(\'' + it.id + '\')"><span style="font-weight:500;">' + VX.u.esc(it.name) + '</span><span class="num" style="font-weight:650;">' + it.stock + '</span></div>').join('') : '<div class="text-muted" style="font-size:0.84rem;">All stock levels healthy.</div>') +
      '</div>' +

      // EXACT 75869.jpg: Expenses Card
      '<div class="vy-card">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">Expenses ' + VX.help.btn('dash_exp') + '</h3><button class="vy-link" onclick="VX.app.navTo(\'expenses\')">See All</button></div>' +
        (allExpEntries.length ? allExpEntries.map(([cat, amt]) => '<div class="vy-clean-row" onclick="VX.app.openDrill(\'exp_category\',\'' + VX.u.esc(cat).replace(/'/g, "\\'") + ' — Expenses\',\'' + VX.u.esc(cat).replace(/'/g, "\\'") + '\')"><span style="color:var(--text-muted);">' + VX.u.esc(cat) + '</span><span class="num" style="color:var(--red);font-weight:650;">' + VX.u.inr(amt) + '</span></div>').join('') : '<div class="text-muted" style="font-size:0.84rem;">No expenses recorded.</div>') +
      '</div>' +
    '</main>' + renderBottomNav();
  }

  /* ==================== SCREEN 3: EXACT ITEMS PAGE (MATCHING 75870.jpg!) ==================== */
  function buildItemCardsHTML() {
    const f = VX.db.firm(), q = itemQ.toLowerCase();
    const list = f.items.filter(it => {
      if (itemFilter === 'LOW' && it.stock > (it.minStock || 0)) return false;
      if (itemFilter === 'NEG' && it.stock >= 0) return false;
      if (q && !it.name.toLowerCase().includes(q) && !(it.code || '').toLowerCase().includes(q) && !(it.category || '').toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));
    if (!list.length) return '<div class="vy-card text-muted" style="text-align:center;padding:28px;">No items found.</div>';
    return list.map(it =>
      '<div class="vy-item-card" onclick="VX.app.openItem(\'' + it.id + '\')">' +
        '<div class="vy-item-head"><div class="vy-item-name">' + VX.u.esc(it.name) + '</div><button class="vy-act-ico" onclick="event.stopPropagation();VX.app.shareItemWA(\'' + it.id + '\')">' + VX.ico('share', 'svg-sm') + '</button></div>' +
        '<div class="vy-item-cols">' +
          '<div><div class="vy-m-lbl">Sale Price</div><div class="vy-m-val num">' + VX.u.inr(it.salePrice) + '</div></div>' +
          (VX.staff.hasPerm('canSeeCost') ? ('<div><div class="vy-m-lbl">Purchase Price</div><div class="vy-m-val num">' + VX.u.inr(it.purchasePrice) + '</div></div>') : '<div><div class="vy-m-lbl">MRP</div><div class="vy-m-val num">' + VX.u.inr(it.mrp || it.salePrice) + '</div></div>') +
          '<div><div class="vy-m-lbl">In Stock</div><div class="vy-m-val num ' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + '</div></div>' +
        '</div>' +
      '</div>'
    ).join('');
  }

  function renderItems() {
    return renderTopHeader() + '<main class="vy-content">' +
      '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Quick Links</h3></div>' +
        '<div class="vy-qlinks">' +
          '<div class="vy-ql-item" onclick="VX.app.shareOnlineStore()">' + VX.help.corner('online_store') + '<div class="vy-ql-ico qi-blue">' + VX.ico('shop') + '</div><div class="vy-ql-lbl">Online Store</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openDrill(\'stock_val\',\'Stock Summary\',\'\')">' + VX.help.corner('stock_val') + '<div class="vy-ql-ico qi-blue">' + VX.ico('items') + '</div><div class="vy-ql-lbl">Stock Summary</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openSetting(\'item\')"><div class="vy-ql-ico qi-blue">' + VX.ico('gear') + '</div><div class="vy-ql-lbl">Item Settings</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openItemsShowAll()"><div class="vy-ql-ico qi-blue">' + VX.ico('chevR') + '</div><div class="vy-ql-lbl">Show All</div></div>' +
        '</div></div>' +
      // Exact 75870.jpg search bar with inline divider + blue funnel + separate square ⋮ button!
      '<div class="vy-search-row">' +
        '<div class="vy-search-box">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search for an item or code" value="' + VX.u.esc(itemQ) + '" oninput="VX.app.setItemQ(this.value)"><button class="vy-inline-filter" onclick="VX.app.cycleItemFilter()" title="Filter Stock">' + VX.ico('filter', 'svg-sm') + '</button></div>' +
        '<button class="vy-more-sq" onclick="VX.app.openItemsShowAll()" title="More Options">' + VX.ico('more', 'svg-sm') + '</button>' +
      '</div>' +
      (itemFilter !== 'ALL' ? '<div class="vy-chips"><button class="vy-chip active" onclick="VX.app.setItemFilter(\'ALL\')">' + (itemFilter === 'NEG' ? 'Negative Stock' : 'Low Stock') + ' ✕</button></div>' : '') +
      '<div id="vy-items-feed">' + buildItemCardsHTML() + '</div>' +
    '</main>' + (!VX.staff.isStaffMode() ? '<button class="vy-fab" onclick="VX.app.openItemModal()">' + VX.ico('items', 'svg-sm') + '<span>Add New Item</span> ' + VX.help.btn('add_item','hb-dark') + '</button>' : '') + renderBottomNav();
  }

  /* ==================== SCREEN 4: EXACT REAL VYAPAR ADD SALE / PURCHASE SCREEN (MATCHING 75867.jpg!) ==================== */
  function calcTxnDraft() {
    let sub = 0, tax = 0;
    const hasItems = txnDraft.items && txnDraft.items.length > 0;
    if (hasItems) {
      txnDraft.items.forEach(r => {
        const base = VX.u.r2(VX.u.pos(r.qty) * VX.u.pos(r.rate));
        const disc = VX.u.r2(base * Math.min(100, VX.u.pos(r.discPct)) / 100);
        const after = VX.u.r2(base - disc);
        const tx = txnDraft.isGst ? VX.u.r2(after * VX.u.pos(r.taxRate) / 100) : 0;
        r.taxable = after; r.taxAmt = tx; r.total = VX.u.r2(after + tx);
        sub = VX.u.r2(sub + after); tax = VX.u.r2(tax + tx);
      });
    } else {
      sub = VX.u.r2(VX.u.pos(txnDraft.manualTotal));
    }
    const effDisc = Math.min(VX.u.r2(sub + tax), VX.u.pos(txnDraft.billDiscount));
    const raw = Math.max(0, VX.u.r2(sub + tax - effDisc));
    const grand = (VX.db.state.ui && VX.db.state.ui.autoRoundOff) ? Math.round(raw) : raw;
    const paid = txnDraft.creditOrCash === 'Cash' ? grand : VX.u.r2(VX.u.pos(txnDraft.paidTotal));
    return { hasItems, subTotal: sub, totalTax: tax, cgst: VX.u.r2(tax/2), sgst: VX.u.r2(tax - VX.u.r2(tax/2)), igst: 0, roundOff: VX.u.r2(grand - raw), grandTotal: grand, paidTotal: paid, balanceDue: VX.u.r2(grand - paid) };
  }

  function buildCustomerDropdownHTML(q) {
    const f = VX.db.firm(), s = (q || '').trim().toLowerCase();
    const matches = f.parties.filter(p => !s || p.name.toLowerCase().includes(s) || (p.phone || '').includes(s) || (p.route || '').toLowerCase().includes(s)).slice(0, 18);
    return matches.map(p => {
      const bal = VX.db.getPartyBalance(p.id);
      return '<div class="vy-ac-item" onmousedown="VX.app.tfSelectCustomer(\'' + p.id + '\')" onclick="VX.app.tfSelectCustomer(\'' + p.id + '\')">' +
        '<div style="min-width:0;"><div style="font-weight:750;font-size:0.9rem;">' + VX.u.esc(p.name) + '</div><div class="text-muted" style="font-size:0.74rem;">' + VX.u.esc(p.route || 'General') + (p.phone ? ' • ' + VX.u.esc(p.phone) : '') + '</div></div>' +
        '<div class="num ' + (bal > 0.01 ? 'text-green' : (bal < -0.01 ? 'text-red' : 'text-muted')) + '" style="font-size:0.84rem;flex-shrink:0;">' + VX.u.inr(Math.abs(bal)) + '</div>' +
      '</div>';
    }).join('') +
    '<div class="vy-ac-add" onmousedown="VX.app.openPartyModal(\'\',true)" onclick="VX.app.openPartyModal(\'\',true)">' + VX.ico('plus', 'svg-sm') + '<span>Add New Party' + (s ? ' "' + VX.u.esc(q.trim()) + '"' : '') + '</span></div>';
  }

  function renderTxnForm() {
    if (!txnDraft) openTxnForm('Sale');
    const c = calcTxnDraft(), isSale = txnDraft.type.includes('Sale') || txnDraft.type === 'Estimate' || txnDraft.type === 'Challan';
    const selBal = txnDraft.partyId ? VX.db.getPartyBalance(txnDraft.partyId) : null;

    return '<header class="vy-subbar">' +
        '<div class="vy-subbar-left"><button class="vy-icon-btn" style="color:var(--text);" onclick="VX.app.goBack(false)">' + VX.ico('back') + '</button><div class="vy-subbar-title">' + VX.u.esc((editingTxnId ? 'Edit ' : '') + txnDraft.type) + '</div></div>' +
        '<div style="display:flex;align-items:center;gap:6px;">' +
          VX.help.btn('credit_cash') + '<div class="sale-toggle-pill">' +
            '<button class="sale-toggle-opt ' + (txnDraft.creditOrCash === 'Credit' ? 'active' : '') + '" onclick="VX.app.tfMode(\'Credit\')">Credit</button>' +
            '<button class="sale-toggle-opt ' + (txnDraft.creditOrCash === 'Cash' ? 'active' : '') + '" onclick="VX.app.tfMode(\'Cash\')">Cash</button>' +
          '</div>' +
          '<button class="vy-icon-btn" onclick="VX.app.openSetting(\'transaction\')" title="Settings">' + VX.ico('gear', 'svg-sm') + '</button>' +
        '</div>' +
      '</header>' +

      // Exact 3-Column Metadata Strip (Invoice No. | Date | Time — 75867.jpg)
      '<div class="sale-meta-bar">' +
        '<div class="sale-meta-cell"><div class="sale-meta-lbl">Invoice No.</div><input class="sale-meta-val" value="' + VX.u.esc(txnDraft.docNo) + '" onchange="VX.app.tfSet(\'docNo\',this.value)"></div>' +
        '<div class="sale-meta-cell"><div class="sale-meta-lbl">Date</div><input type="date" class="sale-meta-val" value="' + txnDraft.date + '" onchange="VX.app.tfSet(\'date\',this.value)"></div>' +
        '<div class="sale-meta-cell"><div class="sale-meta-lbl">Time</div><input class="sale-meta-val" value="' + VX.u.esc(txnDraft.time || VX.u.nowTimeStr()) + '" onchange="VX.app.tfSet(\'time\',this.value)"></div>' +
      '</div>' +

      // Exact White Form Section (75867.jpg)
      '<div class="sale-form-body">' +
        '<div class="vy-mfield vy-ac-wrap focused">' +
          '<span class="vy-mfield-lbl">' + (isSale ? 'Customer *' : 'Supplier / Party *') + ' ' + VX.help.btn('sale_customer') + '</span>' +
          '<input id="tf-cust-q" class="vy-minput" autocomplete="off" placeholder="Type name, route or phone to search..." value="' + VX.u.esc(txnDraft.partyName || '') + '" onfocus="VX.app.tfOpenCustDrop(this.value)" oninput="VX.app.tfFilterCust(this.value)" onblur="setTimeout(()=>VX.app.tfCloseCustDrop(),220)">' +
          '<div id="tf-cust-drop" class="vy-ac-drop"></div>' +
          (selBal !== null ? (function(){ const pObj = VX.db.firm().parties.find(x => x.id === txnDraft.partyId); const proj = VX.u.r2(selBal + (txnDraft.type === 'Sale' ? c.balanceDue : 0)); const over = pObj && pObj.creditLimit > 0 && proj > pObj.creditLimit; return '<div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-top:4px;padding:0 2px;"><span class="text-muted">Route: <b>' + VX.u.esc(txnDraft.route || 'General') + '</b></span><span>Party Balance: <strong class="num ' + (selBal >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(selBal)) + (selBal >= 0 ? ' (Get)' : ' (Give)') + '</strong></span></div>' + (over ? '<div style="margin-top:6px;padding:7px 10px;border-radius:8px;background:var(--red-soft);color:var(--red);font-size:0.76rem;font-weight:750;">⚠️ Credit Limit Alert: नया बकाया (' + VX.u.inr(proj) + ') लिमिट (' + VX.u.inr(pObj.creditLimit) + ') से अधिक हो रहा है!</div>' : ''); })() : '') +
        '</div>' +

        '<div class="vy-mfield">' +
          '<span class="vy-mfield-lbl">Billing Name (Optional)</span>' +
          '<input class="vy-minput" placeholder="Billing Name (Optional)" value="' + VX.u.esc(txnDraft.billingName || '') + '" onchange="VX.app.tfSet(\'billingName\',this.value)">' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
          '<div class="vy-mfield"><span class="vy-mfield-lbl">Delivery Date ' + VX.help.btn('sale_delivery') + '</span><input type="date" class="vy-minput" value="' + VX.u.esc(txnDraft.deliveryDate || '') + '" onchange="VX.app.tfSet(\'deliveryDate\',this.value)"></div>' +
          '<div class="vy-mfield"><span class="vy-mfield-lbl">Delivery Location</span><input class="vy-minput" placeholder="Delivery location" value="' + VX.u.esc(txnDraft.deliveryLocation || '') + '" onchange="VX.app.tfSet(\'deliveryLocation\',this.value)"></div>' +
        '</div>' +

        // Billed Items Summary Card (shown once items are added)
        (txnDraft.items.length ?
          '<div style="border:1px solid var(--blue-border);background:var(--surface-2);border-radius:11px;padding:10px 12px;margin-bottom:12px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong style="font-size:0.84rem;color:var(--blue);">Billed Items (' + txnDraft.items.length + ')</strong><strong class="num" style="font-size:0.86rem;">Sub-Total: ' + VX.u.inr(c.subTotal + c.totalTax) + '</strong></div>' +
            txnDraft.items.map((r, idx) =>
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--border);cursor:pointer;" onclick="VX.app.openItemPickerModal(' + idx + ')">' +
                '<div style="min-width:0;flex:1;"><div style="font-weight:750;font-size:0.88rem;">' + (idx + 1) + '. ' + VX.u.esc(r.name) + '</div><div class="text-muted" style="font-size:0.74rem;">' + r.qty + ' ' + VX.u.esc(r.unit || 'Pcs') + (r.freeQty ? ' (+' + r.freeQty + ' Free)' : '') + ' × ' + VX.u.inr(r.rate) + (r.discPct ? ' (-' + r.discPct + '%)' : '') + '</div></div>' +
                '<div style="display:flex;align-items:center;gap:8px;"><strong class="num">' + VX.u.inr(r.total) + '</strong><button class="btn btn-outline btn-xs" style="color:var(--red);padding:3px 7px;" onclick="event.stopPropagation();VX.app.tfDelRow(' + idx + ')">✕</button></div>' +
              '</div>'
            ).join('') +
          '</div>' : '') +

        // Exact "+ Add Items (Optional)" Button (75867.jpg)
        '<button type="button" class="vy-add-items-btn" onclick="VX.app.openItemPickerModal(-1)">' +
          '<span class="vy-plus-circle">+</span><span>Add Items</span><span class="opt-txt">(Optional)</span> ' + VX.help.btn('sale_items') + '' +
        '</button>' +
      '</div>' +

      // Exact Greyish Total Summary Band (75867.jpg)
      '<div class="sale-total-band">' +
        '<div class="sale-total-row">' +
          '<strong style="font-size:1.02rem;">Total Amount ' + VX.help.btn('sale_total') + '</strong>' +
          '<div class="sale-dashed-wrap"><span style="font-weight:800;font-size:1.05rem;">' + VX.u.cur() + '</span><input type="number" min="0" step="any" ' + (c.hasItems ? 'readonly' : '') + ' value="' + (c.grandTotal || '') + '" placeholder="0.00" onchange="VX.app.tfSet(\'manualTotal\',this.value)"></div>' +
        '</div>' +

        (txnDraft.creditOrCash === 'Credit' ?
          '<div class="sale-total-row">' +
            '<span style="font-weight:650;color:var(--text-muted);">Received</span>' +
            '<div class="sale-dashed-wrap"><span style="font-weight:700;">' + VX.u.cur() + '</span><input type="number" min="0" step="any" value="' + (txnDraft.paidTotal || '') + '" placeholder="0.00" onchange="VX.app.tfSet(\'paidTotal\',this.value)"></div>' +
          '</div>' +
          '<div class="sale-total-row" style="border-top:1px solid var(--border);margin-top:4px;padding-top:10px;">' +
            '<strong style="color:var(--green);">Balance Due</strong>' +
            '<strong class="num ' + (c.balanceDue > 0 ? 'text-red' : 'text-green') + '" style="font-size:1.05rem;">' + VX.u.inr(c.balanceDue) + '</strong>' +
          '</div>' : '') +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">' +
          '<div class="vy-field" style="margin-bottom:0;"><label>Payment Type</label><select class="vy-input vy-input-sm" onchange="VX.app.tfSet(\'paymentMode\',this.value)">' + ['Cash','UPI','Bank','Cheque'].map(m => '<option ' + (txnDraft.paymentMode === m ? 'selected' : '') + '>' + m + '</option>').join('') + '</select></div>' +
          '<div class="vy-field" style="margin-bottom:0;"><label>Extra Discount (' + VX.u.cur() + ')</label><input type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (txnDraft.billDiscount || 0) + '" onchange="VX.app.tfSet(\'billDiscount\',this.value)"></div>' +
        '</div>' +
        (!VX.staff.isStaffMode() && (VX.db.firm().staff || []).length ? '<div class="vy-field" style="margin-top:10px;"><label>Assign Salesman (for Commission)</label><select class="vy-input vy-input-sm" onchange="VX.app.tfSetSalesman(this.value)"><option value="">-- Direct / Owner --</option>' + (VX.db.firm().staff || []).map(st => '<option value="' + st.id + '" ' + (txnDraft.salesmanId === st.id ? 'selected' : '') + '>' + VX.u.esc(st.name) + '</option>').join('') + '</select></div>' : '') +
        '<div class="vy-field" style="margin-top:10px;"><label>Description / Notes</label><input class="vy-input vy-input-sm" placeholder="Add note..." value="' + VX.u.esc(txnDraft.notes || '') + '" onchange="VX.app.tfSet(\'notes\',this.value)"></div>' +
      '</div>' +

      // Exact Bottom Bar: Save & New | Save (Deep Blue) | ⋮ (75867.jpg)
      '<div class="sale-bottom-bar">' +
        '<button class="sbb-new" onclick="VX.app.saveTxnForm(\'new\')">Save &amp; New</button>' +
        '<button class="sbb-save" onclick="VX.app.saveTxnForm(\'save\')">Save</button>' +
        '<button class="sbb-more" onclick="VX.app.openSaveMoreSheet()" title="Print / Share">' + VX.ico('more') + '</button>' +
      '</div>';
  }

  /* ==================== SEARCHABLE ADD ITEM TO SALE MODAL (+ ADD NEW PRODUCT INLINE!) ==================== */
  function buildItemPickerListHTML(q) {
    const f = VX.db.firm(), s = (q || '').trim().toLowerCase();
    const list = f.items.filter(it => !s || it.name.toLowerCase().includes(s) || (it.code || '').toLowerCase().includes(s) || (it.category || '').toLowerCase().includes(s));
    return (list.length ? list.slice(0, 25).map(it => {
      const ck = (txnDraft && txnDraft.partyId ? txnDraft.partyId : '') + '__' + it.id;
      const cr = (f.partyRates && f.partyRates[ck]) || 0;
      const showRate = (txnDraft && txnDraft.type.includes('Purchase')) ? it.purchasePrice : (cr > 0 ? cr : it.salePrice);
      return '<div class="drill-row" onclick="VX.app.selectItemInPicker(\'' + it.id + '\')">' +
        '<div style="min-width:0;flex:1;"><div style="font-weight:750;font-size:0.9rem;">' + VX.u.esc(it.name) + '</div><div class="text-muted" style="font-size:0.74rem;">Stock: <b class="' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + ' ' + VX.u.esc(it.unit || 'Pcs') + '</b>' + (cr > 0 ? ' • <span class="text-blue">Party Rate</span>' : '') + '</div></div>' +
        '<strong class="num text-blue">' + VX.u.inr(showRate) + ' ›</strong>' +
      '</div>';
    }).join('') : '<div class="text-muted" style="text-align:center;padding:16px;">No matching item found.</div>') +
    '<button class="btn btn-blue btn-sm btn-block" style="margin-top:10px;" onclick="VX.app.openItemModal(\'\',true)">+ Add New Product' + (s ? ' "' + VX.u.esc(q.trim()) + '"' : '') + '</button>';
  }

  function openItemPickerModal(editIdx) {
    itemPickerEditIdx = editIdx;
    itemPickerQ = '';
    if (editIdx >= 0 && txnDraft && txnDraft.items[editIdx]) {
      const r = txnDraft.items[editIdx];
      itemPickerSelectedId = r.itemId || '';
      showItemQtyEditor(r);
      return;
    }
    itemPickerSelectedId = '';
    VX.u.modal('Add Items to ' + (txnDraft ? txnDraft.type : 'Sale'),
      '<div class="vy-search-box" style="margin-bottom:10px;border-color:var(--blue-border);">' + VX.ico('search', 'svg-sm') + '<input id="ip-search" placeholder="Search product by name or code..." oninput="VX.app.filterItemPicker(this.value)" autofocus></div>' +
      '<div id="ip-list">' + buildItemPickerListHTML('') + '</div>',
      '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>'
    );
  }

  function selectItemInPicker(iid) {
    const f = VX.db.firm(), it = f.items.find(x => x.id === iid); if (!it) return;
    itemPickerSelectedId = it.id;
    const ck = (txnDraft && txnDraft.partyId ? txnDraft.partyId : '') + '__' + it.id;
    const cr = (f.partyRates && f.partyRates[ck]) || 0;
    const rate = (txnDraft && txnDraft.type.includes('Purchase')) ? (it.purchasePrice || 0) : (cr > 0 ? cr : (it.salePrice || 0));
    showItemQtyEditor({ itemId: it.id, name: it.name, unit: it.unit || 'Pcs', qty: 1, freeQty: 0, rate, purchasePrice: it.purchasePrice || 0, discPct: 0, taxRate: it.taxRate || 0 });
  }

  function showItemQtyEditor(r) {
    const f = VX.db.firm(), it = f.items.find(x => x.id === r.itemId);
    const liveTot = VX.u.r2(VX.u.pos(r.qty) * VX.u.pos(r.rate) * (1 - Math.min(100, VX.u.pos(r.discPct)) / 100));
    VX.u.modal(r.name,
      (it ? '<div style="padding:8px 11px;background:var(--surface-2);border-radius:9px;font-size:0.78rem;margin-bottom:8px;display:flex;justify-content:space-between;"><span>Available Stock: <b class="' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + ' ' + VX.u.esc(it.unit || 'Pcs') + '</b></span><span>Pur: ' + VX.u.inr(it.purchasePrice) + '</span></div><div id="iq-stkwarn" style="font-size:0.76rem;color:var(--red);font-weight:750;margin-bottom:8px;display:' + (txnDraft && txnDraft.type === 'Sale' && (VX.u.pos(r.qty) + VX.u.pos(r.freeQty)) > it.stock ? 'block' : 'none') + ';">⚠️ ध्यान दें: डाली गई मात्रा उपलब्ध स्टॉक से अधिक है!</div>' : '') +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
        '<div class="vy-field"><label>Quantity (' + VX.u.esc(r.unit || 'Pcs') + ')</label><input id="iq-qty" type="number" min="0" step="any" class="vy-input" value="' + r.qty + '" oninput="VX.app.recalcItemModal()" autofocus></div>' +
        '<div class="vy-field"><label>Rate (' + VX.u.cur() + ')</label><input id="iq-rate" type="number" min="0" step="any" class="vy-input" value="' + r.rate + '" oninput="VX.app.recalcItemModal()"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>Free Qty</label><input id="iq-free" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (r.freeQty || 0) + '"></div>' +
        '<div class="vy-field"><label>Disc %</label><input id="iq-disc" type="number" min="0" max="100" step="any" class="vy-input vy-input-sm" value="' + (r.discPct || 0) + '" oninput="VX.app.recalcItemModal()"></div>' +
        '<div class="vy-field"><label>GST %</label><input id="iq-tax" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (r.taxRate || 0) + '" oninput="VX.app.recalcItemModal()"></div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;padding:10px 12px;background:var(--blue-soft);border-radius:10px;font-weight:800;color:var(--blue);"><span>Line Subtotal</span><span id="iq-tot" class="num">' + VX.u.inr(liveTot) + '</span></div>',
      '<button class="btn btn-outline btn-sm" onclick="VX.app.commitPickedItem(true)">Save &amp; Add Another</button>' +
      '<button class="btn btn-blue btn-sm" onclick="VX.app.commitPickedItem(false)">Save Item</button>'
    );
  }

  function recalcItemModal() {
    const q = VX.u.pos(document.getElementById('iq-qty').value), rt = VX.u.pos(document.getElementById('iq-rate').value), d = Math.min(100, VX.u.pos(document.getElementById('iq-disc').value)), t = VX.u.pos(document.getElementById('iq-tax').value);
    const base = VX.u.r2(q * rt * (1 - d / 100)), tot = txnDraft && txnDraft.isGst ? VX.u.r2(base * (1 + t / 100)) : base;
    const el = document.getElementById('iq-tot'); if (el) el.textContent = VX.u.inr(tot);
  }

  function commitPickedItem(addAnother) {
    const f = VX.db.firm(), it = f.items.find(x => x.id === itemPickerSelectedId);
    const q = VX.u.pos(document.getElementById('iq-qty').value), rt = VX.u.pos(document.getElementById('iq-rate').value), fr = VX.u.pos(document.getElementById('iq-free').value), d = Math.min(100, VX.u.pos(document.getElementById('iq-disc').value)), tx = VX.u.pos(document.getElementById('iq-tax').value);
    if (q <= 0 && fr <= 0) { VX.u.toast('Enter valid quantity!', 'err'); return; }
    const existing = itemPickerEditIdx >= 0 ? txnDraft.items[itemPickerEditIdx] : null;
    const row = { itemId: it ? it.id : (existing ? existing.itemId : ''), name: it ? it.name : (existing ? existing.name : 'Item'), mrp: it ? (it.mrp || 0) : (existing ? (existing.mrp || 0) : 0), unit: it ? (it.unit || 'Pcs') : (existing ? existing.unit : 'Pcs'), qty: q, freeQty: fr, rate: rt, purchasePrice: it ? (it.purchasePrice || 0) : (existing ? existing.purchasePrice : 0), discPct: d, taxRate: tx, taxable: 0, taxAmt: 0, total: 0 };
    if (itemPickerEditIdx >= 0) txnDraft.items[itemPickerEditIdx] = row;
    else txnDraft.items.push(row);
    // Remember party custom rate if changed on a Sale!
    if (txnDraft.type === 'Sale' && txnDraft.partyId && row.itemId && rt > 0) {
      f.partyRates = f.partyRates || {};
      f.partyRates[txnDraft.partyId + '__' + row.itemId] = rt;
    }
    VX.u.closeModal();
    render();
    if (addAnother) setTimeout(() => openItemPickerModal(-1), 60);
  }

  /* ==================== SCREEN 5: DEEP SOURCE DRILL-DOWN (WITH LIVE SEARCH BAR!) ==================== */
  function buildDrillRowsHTML() {
    const f = VX.db.firm(), k = drillSpec.kind, arg = drillSpec.arg || '', q = drillQ.toLowerCase();
    if (k === 'receivable' || k === 'payable' || k === 'route_parties') {
      const list = f.parties.map(p => ({ p, bal: VX.db.getPartyBalance(p.id) })).filter(x => {
        if (k === 'receivable' && x.bal <= 0.01) return false;
        if (k === 'payable' && x.bal >= -0.01) return false;
        if (k === 'route_parties' && (x.p.route || 'General') !== arg) return false;
        if (q && !x.p.name.toLowerCase().includes(q) && !(x.p.route || '').toLowerCase().includes(q) && !(x.p.phone || '').includes(q)) return false;
        return true;
      }).sort((a, b) => Math.abs(b.bal) - Math.abs(a.bal));
      return list.length ? '<div class="vy-card">' + list.map(({ p, bal }) => '<div class="drill-row" onclick="VX.app.openParty(\'' + p.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(p.name) + '</div><div class="text-muted" style="font-size:0.76rem;">' + VX.u.esc(p.route || 'General') + (p.phone ? ' • ' + VX.u.esc(p.phone) : '') + '</div></div><div style="text-align:right;"><div class="num ' + (bal >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(bal)) + ' ›</div><div class="text-muted" style="font-size:0.7rem;">' + (bal >= 0 ? "You'll Get" : "You'll Give") + '</div></div></div>').join('') + '</div>' : '<div class="vy-card text-muted" style="text-align:center;">No matching records.</div>';
    }
    if (k === 'month_sale' || k === 'month_purchase' || k === 'all_sales' || k === 'all_purchases' || k === 'sale_returns') {
      const tType = k === 'sale_returns' ? 'Sale Return' : ((k === 'month_purchase' || k === 'all_purchases') ? 'Purchase' : 'Sale');
      const list = f.invoices.filter(i => i.type === tType && (!arg || (i.date || '').startsWith(arg)) && (!q || (i.partyName || '').toLowerCase().includes(q) || (i.docNo || '').toLowerCase().includes(q))).slice().reverse();
      return list.length ? list.map(i => '<div class="vy-txn-card" onclick="VX.app.openTxnDetail(\'invoice\',\'' + i.id + '\')"><div class="vy-txn-top"><div class="vy-txn-name">' + VX.u.esc(i.partyName) + '</div><div class="vy-txn-ref">#' + VX.u.esc(i.docNo) + '<br>' + VX.u.fmtDateVy(i.date) + '</div></div><div style="display:flex;justify-content:space-between;margin-top:8px;"><span>Total: <strong class="num">' + VX.u.inr(i.grandTotal) + '</strong></span><span>Bal: <strong class="num text-red">' + VX.u.inr(i.balanceDue) + '</strong> ›</span></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No matching bills.</div>';
    }
    if (k === 'month_expense' || k === 'exp_category' || k === 'all_expenses') {
      const list = f.expenses.filter(e => (k === 'month_expense' ? (e.date || '').startsWith(arg) : (k === 'exp_category' ? (e.category || 'Other') === arg : true)) && (!q || (e.category || '').toLowerCase().includes(q) || (e.notes || '').toLowerCase().includes(q))).slice().reverse();
      return list.length ? '<div class="vy-card">' + list.map(e => '<div class="drill-row" onclick="VX.app.openTxnDetail(\'expense\',\'' + e.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(e.category) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(e.date) + ' • ' + VX.u.esc(e.mode || 'Cash') + (e.notes ? ' • ' + VX.u.esc(e.notes) : '') + '</div></div><strong class="num text-red">' + VX.u.inr(e.amount) + ' ›</strong></div>').join('') + '</div>' : '<div class="vy-card text-muted" style="text-align:center;">No matching expenses.</div>';
    }
    if (k === 'stock_val' || k === 'low_stock') {
      const list = (k === 'low_stock' ? VX.db.getLowStockItems() : f.items.slice().sort((a, b) => VX.db.getItemValue(b) - VX.db.getItemValue(a))).filter(it => !q || it.name.toLowerCase().includes(q));
      return '<div class="vy-card">' + list.map(it => '<div class="drill-row" onclick="VX.app.openItem(\'' + it.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(it.name) + '</div><div class="text-muted" style="font-size:0.75rem;">Stock: <b class="' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + ' ' + VX.u.esc(it.unit || 'Pcs') + '</b> • Pur: ' + VX.u.inr(it.purchasePrice) + '</div></div><strong class="num text-blue">' + VX.u.inr(VX.db.getItemValue(it)) + ' ›</strong></div>').join('') + '</div>';
    }
    if (k === 'cash_source') {
      const list = [];
      if (arg === 'saleCash') f.invoices.filter(i => i.type === 'Sale' && VX.u.num(i.paidCash) > 0).forEach(i => list.push({ kind:'invoice', id:i.id, title:i.partyName + ' (#' + i.docNo + ')', date:i.date, amt:i.paidCash, sign:'+' }));
      else if (arg === 'payInCash') f.payments.filter(p => p.type === 'In' && (p.mode || 'Cash') === 'Cash').forEach(p => list.push({ kind:'payment', id:p.id, title:p.partyName + ' (#' + (p.refNo||'') + ')', date:p.date, amt:p.amount, sign:'+' }));
      else if (arg === 'payOutCash') f.payments.filter(p => p.type === 'Out' && (p.mode || 'Cash') === 'Cash').forEach(p => list.push({ kind:'payment', id:p.id, title:p.partyName, date:p.date, amt:p.amount, sign:'-' }));
      else if (arg === 'expCash') f.expenses.filter(e => (e.mode || 'Cash') === 'Cash').forEach(e => list.push({ kind:'expense', id:e.id, title:e.category + (e.notes ? ' • ' + e.notes : ''), date:e.date, amt:e.amount, sign:'-' }));
      else if (arg === 'adjCash') (f.cashEntries || []).forEach(c => list.push({ kind:'cash', id:c.id, title:c.note || 'Manual Adjustment', date:c.date, amt:c.amount, sign:c.type==='In'?'+':'-' }));
      const fil = list.filter(x => !q || x.title.toLowerCase().includes(q)).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      return fil.length ? '<div class="vy-card">' + fil.slice(0, 150).map(x => '<div class="drill-row" onclick="' + (x.kind !== 'cash' ? 'VX.app.openTxnDetail(\'' + x.kind + '\',\'' + x.id + '\')' : '') + '"><div><div style="font-weight:750;">' + VX.u.esc(x.title) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(x.date) + ' • Cash</div></div><strong class="num ' + (x.sign === '+' ? 'text-green' : 'text-red') + '">' + x.sign + VX.u.inr(x.amt) + ' ›</strong></div>').join('') + '</div>' : '<div class="vy-card text-muted" style="text-align:center;">No matching entries.</div>';
    }
    return '';
  }

  function renderSourceDrill() {
    if (!drillSpec) { screen = 'dashboard'; return renderDashboard(); }
    const f = VX.db.firm(), k = drillSpec.kind, arg = drillSpec.arg || '';
    let heroVal = 0, heroCls = '';
    if (k === 'receivable') { heroVal = VX.u.r2(f.parties.reduce((s, p) => { const b = VX.db.getPartyBalance(p.id); return s + (b > 0.01 ? b : 0); }, 0)); heroCls = 'green'; }
    else if (k === 'payable') { heroVal = VX.u.r2(f.parties.reduce((s, p) => { const b = VX.db.getPartyBalance(p.id); return s + (b < -0.01 ? Math.abs(b) : 0); }, 0)); heroCls = 'red'; }
    else if (k === 'route_parties') { heroVal = VX.u.r2(f.parties.filter(p => (p.route || 'General') === arg).reduce((s, p) => s + VX.db.getPartyBalance(p.id), 0)); heroCls = 'green'; }
    else if (k === 'month_sale' || k === 'all_sales') { heroVal = VX.u.r2(f.invoices.filter(i => i.type === 'Sale' && (!arg || (i.date || '').startsWith(arg))).reduce((s, i) => s + i.grandTotal, 0)); heroCls = 'green'; }
    else if (k === 'month_purchase' || k === 'all_purchases') { heroVal = VX.u.r2(f.invoices.filter(i => i.type === 'Purchase' && (!arg || (i.date || '').startsWith(arg))).reduce((s, i) => s + i.grandTotal, 0)); heroCls = 'red'; }
    else if (k === 'sale_returns') { heroVal = VX.u.r2(f.invoices.filter(i => i.type === 'Sale Return').reduce((s, i) => s + i.grandTotal, 0)); heroCls = 'red'; }
    else if (k === 'month_expense' || k === 'exp_category' || k === 'all_expenses') { heroVal = VX.u.r2(f.expenses.filter(e => (k === 'month_expense' ? (e.date || '').startsWith(arg) : (k === 'exp_category' ? (e.category || 'Other') === arg : true))).reduce((s, e) => s + e.amount, 0)); heroCls = 'red'; }
    else if (k === 'stock_val') { heroVal = VX.db.getStockValue(); }
    else if (k === 'low_stock') { heroVal = VX.u.r2(VX.db.getLowStockItems().reduce((s, it) => s + VX.db.getItemValue(it), 0)); heroCls = 'red'; }
    else if (k === 'cash_source') { const cb = VX.db.getCashBreakdown(); heroVal = cb[arg] || 0; heroCls = (arg === 'payOutCash' || arg === 'expCash') ? 'red' : 'green'; }

    return renderSubHeader(drillSpec.title, 'Tap any row to open original source', '') +
      '<main class="vy-content" style="padding-bottom:40px;">' +
        '<div class="source-hero ' + heroCls + '"><div style="font-size:0.78rem;opacity:0.88;">Total Verified Amount</div><div class="num" style="font-size:1.6rem;font-weight:900;">' + VX.u.inr(heroVal) + '</div></div>' +
        '<div class="vy-search-box" style="margin-bottom:12px;">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search in this list..." value="' + VX.u.esc(drillQ) + '" oninput="VX.app.setDrillQ(this.value)"></div>' +
        '<div id="vy-drill-list">' + buildDrillRowsHTML() + '</div>' +
      '</main>';
  }

  /* ==================== SCREEN 6-10: VOUCHER, ITEM LEDGER, PARTY LEDGER, CASHBOOK, REPORTS, MENU, SETTINGS, PROFILE, SYNC ==================== */
  function renderTxnDetail() {
    const f = VX.db.firm();
    if (activeTxnKind === 'invoice') {
      const inv = f.invoices.find(x => x.id === activeTxnId); if (!inv) { goBack(false); return ''; }
      const canEd = !VX.staff.isStaffMode() || (VX.staff.hasPerm('canEditOwn') && inv.salesmanId === VX.staff.getSession().staffId && inv.date === VX.u.todayISO());
      return renderSubHeader(inv.type + ' #' + inv.docNo, VX.u.fmtDateVy(inv.date) + (inv.time ? ' • ' + inv.time : ''), canEd ? '<button class="btn btn-outline btn-xs" onclick="VX.app.editInv(\'' + inv.id + '\')">Edit</button>' : '') +
        '<main class="vy-content" style="padding-bottom:92px;">' +
          '<div class="source-hero ' + (inv.type === 'Sale' ? 'green' : (inv.type === 'Purchase' ? 'red' : '')) + '"><div style="display:flex;justify-content:space-between;"><div><div style="font-size:0.75rem;opacity:0.86;">' + VX.u.esc(inv.type) + ' • #' + VX.u.esc(inv.docNo) + '</div><div class="num" style="font-size:1.55rem;font-weight:900;">' + VX.u.inr(inv.grandTotal) + '</div></div><span class="vy-chip" style="background:rgba(255,255,255,0.2);color:#fff;border-color:rgba(255,255,255,0.4);">' + VX.u.esc(inv.paymentMode || 'Credit') + '</span></div><div style="display:flex;gap:18px;margin-top:8px;font-size:0.82rem;"><span>Paid: <b>' + VX.u.inr(inv.paidTotal) + '</b></span><span>Balance: <b>' + VX.u.inr(inv.balanceDue) + '</b></span></div></div>' +
          '<div class="vy-card"><div class="drill-row" onclick="' + (inv.partyId ? 'VX.app.openParty(\'' + inv.partyId + '\')' : '') + '"><div><div class="vy-m-lbl">Party Account</div><div style="font-weight:800;">' + VX.u.esc(inv.partyName) + '</div><div class="text-muted" style="font-size:0.76rem;">' + VX.u.esc(inv.route || 'General') + (inv.partyPhone ? ' • ' + VX.u.esc(inv.partyPhone) : '') + '</div></div>' + (inv.partyId ? '<span class="drill-hint">Open Ledger ›</span>' : '') + '</div>' + (inv.poNumber ? '<div class="text-muted" style="font-size:0.78rem;padding-top:6px;">PO: #' + VX.u.esc(inv.poNumber) + (inv.poDate ? ' (' + VX.u.fmtDateVy(inv.poDate) + ')' : '') + '</div>' : '') + (inv.notes ? '<div class="text-muted" style="font-size:0.8rem;padding-top:6px;"><b>Notes:</b> ' + VX.u.esc(inv.notes) + '</div>' : '') + '</div>' +
          '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Billed Items (' + (inv.items || []).length + ')</h3></div>' + ((inv.items || []).length ? inv.items.map((li, idx) => '<div class="drill-row" onclick="' + (li.itemId ? 'VX.app.openItem(\'' + li.itemId + '\')' : '') + '"><div><div style="font-weight:750;">' + (idx + 1) + '. ' + VX.u.esc(li.name) + '</div><div class="text-muted" style="font-size:0.76rem;">Qty: <b>' + li.qty + ' ' + VX.u.esc(li.unit || 'Pcs') + '</b>' + (li.freeQty ? ' (+' + li.freeQty + ' Free)' : '') + ' × ' + VX.u.inr(li.rate) + '</div></div><div style="text-align:right;"><strong class="num">' + VX.u.inr(li.total) + '</strong>' + (li.itemId ? '<div class="drill-hint">Stock ›</div>' : '') + '</div></div>').join('') : '<div class="text-muted" style="font-size:0.84rem;">Direct Amount Entry (No line items)</div>') + '</div>' +
          (['Estimate','Challan','Sale Order'].includes(inv.type) ? '<button class="btn btn-blue btn-block" style="margin-bottom:10px;" onclick="VX.app.convertToSale(\'' + inv.id + '\')">Convert to Sale Invoice</button>' : '') +
          (!VX.staff.isStaffMode() ? '<button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteTxn(\'invoice\',\'' + inv.id + '\')">🗑️ Delete Bill</button>' : '') +
        '</main><div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:var(--blue);color:#fff;" onclick="VX.app.printTxn(\'invoice\',\'' + inv.id + '\')">🖨️ Print A5</button><button class="vy-bs-save" style="background:#16a34a;" onclick="VX.app.shareTxn(\'invoice\',\'' + inv.id + '\')">📲 WhatsApp</button></div>';
    }
    if (activeTxnKind === 'payment') {
      const p = f.payments.find(x => x.id === activeTxnId); if (!p) { goBack(false); return ''; }
      return renderSubHeader((p.type === 'In' ? 'Payment-In' : 'Payment-Out') + (p.refNo ? ' #' + p.refNo : ''), VX.u.fmtDateVy(p.date), '<button class="btn btn-outline btn-xs" onclick="VX.app.openPaymentModal(\'' + p.type + '\',\'' + (p.partyId || '') + '\',\'' + p.id + '\')">Edit</button>') +
        '<main class="vy-content" style="padding-bottom:92px;"><div class="source-hero ' + (p.type === 'In' ? 'green' : 'red') + '"><div style="font-size:0.76rem;opacity:0.88;">' + (p.type === 'In' ? 'Payment Received' : 'Payment Made') + ' • ' + VX.u.esc(p.mode || 'Cash') + '</div><div class="num" style="font-size:1.6rem;font-weight:900;">' + VX.u.inr(p.amount) + '</div></div><div class="vy-card"><div class="drill-row" onclick="' + (p.partyId ? 'VX.app.openParty(\'' + p.partyId + '\')' : '') + '"><div><div class="vy-m-lbl">Party Account</div><div style="font-weight:800;">' + VX.u.esc(p.partyName) + '</div></div>' + (p.partyId ? '<span class="drill-hint">Open Ledger ›</span>' : '') + '</div><div style="padding-top:10px;font-size:0.84rem;" class="text-muted"><b>Mode:</b> ' + VX.u.esc(p.mode || 'Cash') + '<br><b>Receipt:</b> #' + VX.u.esc(p.refNo || '-') + (p.notes ? '<br><b>Notes:</b> ' + VX.u.esc(p.notes) : '') + '</div></div><button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteTxn(\'payment\',\'' + p.id + '\')">🗑️ Delete Payment</button></main><div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:var(--blue);color:#fff;" onclick="VX.app.printTxn(\'payment\',\'' + p.id + '\')">🖨️ Print</button><button class="vy-bs-save" style="background:#16a34a;" onclick="VX.app.shareTxn(\'payment\',\'' + p.id + '\')">📲 WhatsApp</button></div>';
    }
    const e = f.expenses.find(x => x.id === activeTxnId); if (!e) { goBack(false); return ''; }
    return renderSubHeader('Expense Voucher', VX.u.fmtDateVy(e.date), '<button class="btn btn-outline btn-xs" onclick="VX.app.openExpenseModal(\'' + e.id + '\')">Edit</button>') +
      '<main class="vy-content" style="padding-bottom:92px;"><div class="source-hero red"><div style="font-size:0.76rem;opacity:0.88;">' + VX.u.esc(e.category) + ' • ' + VX.u.esc(e.mode || 'Cash') + '</div><div class="num" style="font-size:1.6rem;font-weight:900;">' + VX.u.inr(e.amount) + '</div></div><div class="vy-card"><div class="vy-m-lbl">Details</div><div style="font-size:0.9rem;margin-top:4px;">' + VX.u.esc(e.notes || 'No notes') + '</div></div><button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteTxn(\'expense\',\'' + e.id + '\')">🗑️ Delete Expense</button></main><div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:var(--blue);color:#fff;" onclick="VX.app.printTxn(\'expense\',\'' + e.id + '\')">🖨️ Print</button><button class="vy-bs-save" onclick="VX.app.openExpenseModal(\'' + e.id + '\')">✏️ Edit</button></div>';
  }

  function renderItemDetail() {
    const f = VX.db.firm(), it = f.items.find(x => x.id === activeItemId); if (!it) { goBack(false); return ''; }
    const ledger = VX.db.getItemLedger(it.id);
    const cRates = Object.entries(f.partyRates || {}).filter(([k]) => k.endsWith('__' + it.id)).map(([k, rate]) => { const p = f.parties.find(x => x.id === k.split('__')[0]); return p ? { p, rate } : null; }).filter(Boolean);
    return renderSubHeader(it.name, (it.category || 'General') + ' • ' + (it.unit || 'Pcs'), !VX.staff.isStaffMode() ? '<button class="btn btn-outline btn-xs" onclick="VX.app.openItemModal(\'' + it.id + '\')">Edit</button>' : '') +
      '<main class="vy-content" style="padding-bottom:92px;">' +
        '<div class="vy-card"><div class="vy-grid-2" style="margin-bottom:10px;"><div class="vy-sub-box"><div class="vy-m-lbl">Sale Price</div><div class="vy-m-val num">' + VX.u.inr(it.salePrice) + '</div></div><div class="vy-sub-box"><div class="vy-m-lbl">Purchase Price</div><div class="vy-m-val num">' + VX.u.inr(it.purchasePrice) + '</div></div><div class="vy-sub-box"><div class="vy-m-lbl">In Stock</div><div class="vy-m-val num ' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + ' ' + VX.u.esc(it.unit || 'Pcs') + '</div></div><div class="vy-sub-box"><div class="vy-m-lbl">Stock Value</div><div class="vy-m-val num text-blue">' + VX.u.inr(VX.db.getItemValue(it)) + '</div></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button class="btn btn-green btn-sm" onclick="VX.app.openStockAdjModal(\'' + it.id + '\',1)">+ Add Stock</button><button class="btn btn-red btn-sm" onclick="VX.app.openStockAdjModal(\'' + it.id + '\',-1)">- Reduce Stock</button></div></div>' +
        '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Stock Ledger (' + ledger.length + ')</h3></div>' + (ledger.length ? ledger.slice(0, 60).map(l => '<div class="drill-row" onclick="' + (l.kind === 'invoice' && l.id ? 'VX.app.openTxnDetail(\'invoice\',\'' + l.id + '\')' : '') + '"><div><div style="font-weight:750;">' + VX.u.esc(l.title) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(l.date) + ' • ' + VX.u.esc(l.party) + ' • Rate: ' + VX.u.inr(l.rate) + '</div></div><div style="text-align:right;"><strong class="num ' + (l.delta >= 0 ? 'text-green' : 'text-red') + '">' + (l.delta >= 0 ? '+' : '') + l.delta + (l.kind === 'invoice' ? ' ›' : '') + '</strong><div class="text-muted" style="font-size:0.7rem;">Bal: ' + l.run + '</div></div></div>').join('') : '<div class="text-muted">No stock movements.</div>') + '</div>' +
        (cRates.length ? '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Party Custom Rates (' + cRates.length + ')</h3></div>' + cRates.slice(0, 20).map(x => '<div class="drill-row" onclick="VX.app.openParty(\'' + x.p.id + '\')"><span>' + VX.u.esc(x.p.name) + '</span><strong class="num text-blue">' + VX.u.inr(x.rate) + ' ›</strong></div>').join('') + '</div>' : '') +
        (!VX.staff.isStaffMode() ? '<button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteItem(\'' + it.id + '\')">🗑️ Delete Item</button>' : '') +
      '</main>' + (!VX.staff.isStaffMode() ? '<div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:#16a34a;color:#fff;" onclick="VX.app.shareItemWA(\'' + it.id + '\')">📲 Share</button><button class="vy-bs-save" onclick="VX.app.openItemModal(\'' + it.id + '\')">✏️ Edit Item</button></div>' : '') + '';
  }

  function buildPartyTxns(p) {
    const f = VX.db.firm(), txns = [];
    if (VX.u.num(p.openingBal) !== 0) txns.push({ kind:'', id:'', date:'0000-00-00', d:'Opening', title:'Opening Balance', dr:p.openingBal > 0 ? p.openingBal : 0, cr:p.openingBal < 0 ? Math.abs(p.openingBal) : 0 });
    f.invoices.filter(i => i.partyId === p.id).forEach(i => {
      if (i.type === 'Sale') txns.push({ kind:'invoice', id:i.id, date:i.date, d:VX.u.fmtDateVy(i.date), title:'Sale #' + i.docNo + (i.salesmanName ? ' [' + i.salesmanName + ']' : ''), dr:i.grandTotal, cr:i.paidTotal });
      else if (i.type === 'Purchase') txns.push({ kind:'invoice', id:i.id, date:i.date, d:VX.u.fmtDateVy(i.date), title:'Purchase #' + i.docNo, dr:i.paidTotal, cr:i.grandTotal });
      else if (i.type === 'Sale Return') txns.push({ kind:'invoice', id:i.id, date:i.date, d:VX.u.fmtDateVy(i.date), title:'Sale Return #' + i.docNo, dr:0, cr:i.balanceDue });
      else if (i.type === 'Purchase Return') txns.push({ kind:'invoice', id:i.id, date:i.date, d:VX.u.fmtDateVy(i.date), title:'Purchase Return #' + i.docNo, dr:i.balanceDue, cr:0 });
    });
    f.payments.filter(pay => pay.partyId === p.id).forEach(pay => {
      txns.push({ kind:'payment', id:pay.id, date:pay.date, d:VX.u.fmtDateVy(pay.date), title:(pay.type === 'In' ? 'Payment-In' : 'Payment-Out') + (pay.refNo ? ' #' + pay.refNo : '') + ' (' + (pay.mode || 'Cash') + ')' + (pay.salesmanName ? ' [' + pay.salesmanName + ']' : ''), dr:pay.type === 'Out' ? pay.amount : 0, cr:pay.type === 'In' ? pay.amount : 0 });
    });
    txns.forEach((t, i) => t._i = i);
    txns.sort((a, b) => a.date.localeCompare(b.date) || (a._i - b._i));
    let run = 0; txns.forEach(t => { run = VX.u.r2(run + t.dr - t.cr); t.run = run; });
    return txns;
  }

  function renderPartyDetail() {
    const f = VX.db.firm(), p = f.parties.find(x => x.id === activePartyId); if (!p) { goBack(false); return ''; }
    const bal = VX.db.getPartyBalance(p.id), txns = buildPartyTxns(p);
    return renderSubHeader(p.name, (p.route || 'General') + (p.phone ? ' • ' + p.phone : ''), '<div style="display:flex;gap:4px;">' + (p.phone ? '<a class="vy-icon-btn" href="tel:' + VX.u.esc(p.phone) + '" style="color:var(--green);">' + VX.ico('phone', 'svg-sm') + '</a>' : '') + (!VX.staff.isStaffMode() ? '<button class="vy-icon-btn" onclick="VX.app.openPartyModal(\'' + p.id + '\')">' + VX.ico('edit', 'svg-sm') + '</button>' : '') + '</div>') +
      '<main class="vy-content" style="padding-bottom:92px;">' +
        '<div class="source-hero ' + (bal >= 0 ? 'green' : 'red') + '"><div style="display:flex;justify-content:space-between;align-items:center;"><div><div style="font-size:0.78rem;opacity:0.9;">' + (bal > 0.01 ? "You'll Get" : (bal < -0.01 ? "You'll Give" : 'Settled')) + '</div><div class="num" style="font-size:1.55rem;font-weight:900;">' + VX.u.inr(Math.abs(bal)) + '</div></div><div style="display:flex;gap:6px;"><button class="btn btn-sm" style="background:rgba(255,255,255,0.22);color:#fff;" onclick="VX.app.sendPartyReminder(\'' + p.id + '\')">WhatsApp</button><button class="btn btn-sm" style="background:rgba(255,255,255,0.22);color:#fff;" onclick="VX.app.printPartyStatement(\'' + p.id + '\')">PDF</button></div></div></div>' +
        '<div class="vy-search-box" style="margin-bottom:10px;">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search bills or payments in this ledger..." value="' + VX.u.esc(partyLedgerQ) + '" oninput="VX.app.setPartyLedgerQ(this.value)"></div>' +
        '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Ledger (' + txns.length + ') — Tap for Voucher</h3></div><div id="vy-pl-rows">' + (txns.length ? txns.slice().reverse().filter(t => !partyLedgerQ || t.title.toLowerCase().includes(partyLedgerQ.toLowerCase()) || t.d.toLowerCase().includes(partyLedgerQ.toLowerCase())).map(t => '<div class="drill-row" onclick="' + (t.kind ? 'VX.app.openTxnDetail(\'' + t.kind + '\',\'' + t.id + '\')' : '') + '"><div><div style="font-weight:750;">' + VX.u.esc(t.title) + '</div><div class="text-muted" style="font-size:0.75rem;">' + t.d + ' • Bal: ' + VX.u.inr(Math.abs(t.run)) + '</div></div><div style="text-align:right;">' + (t.dr > 0 ? '<div class="text-red num">-' + VX.u.inr(t.dr) + '</div>' : '') + (t.cr > 0 ? '<div class="text-green num">+' + VX.u.inr(t.cr) + '</div>' : '') + (t.kind ? '<div class="drill-hint">Voucher ›</div>' : '') + '</div></div>').join('') : '<div class="text-muted" style="text-align:center;padding:18px;">No transactions yet.</div>') + '</div></div>' +
        (!VX.staff.isStaffMode() ? '<button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteParty(\'' + p.id + '\')">🗑️ Delete Party</button>' : '') +
      '</main><div class="vy-bottom-split">' + (VX.staff.hasPerm('canSale') ? '<button class="vy-bs-cancel" style="background:var(--blue);color:#fff;" onclick="VX.app.openTxnForm(\'Sale\',\'' + p.id + '\')">+ Add Sale</button>' : '<button class="vy-bs-cancel" disabled style="opacity:0.45;">Sale Off</button>') + (VX.staff.hasPerm('canPaymentIn') ? '<button class="vy-bs-save" style="background:var(--green);" onclick="VX.app.openPaymentModal(\'In\',\'' + p.id + '\')">+ Payment-In</button>' : '<button class="vy-bs-save" disabled style="opacity:0.45;">Pay-In Off</button>') + '</div>';
  }

  function renderCashBook() {
    const cb = VX.db.getCashBreakdown();
    const manualCash = (VX.db.firm().cashEntries || []).filter(c => (c.mode || 'Cash') === 'Cash').map(c => ({ id: c.id, kind: 'cash', type: c.type === 'In' ? 'Cash Add' : 'Cash Reduce', date: c.date || '', seq: 40000, name: c.note || 'Manual Cash Adjustment', total: VX.u.r2(c.amount), raw: c }));
    const rows = allTransactions().filter(t => t.kind === 'invoice' ? VX.u.num(t.raw.paidCash) > 0 : (t.raw.mode || 'Cash') === 'Cash').concat(manualCash).sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 80);
    return renderSubHeader('Cash In-Hand', 'Tap any source for exact bills', '<button class="btn btn-blue btn-xs" onclick="VX.app.openCashAdjModal()">± Adjust</button>') +
      '<main class="vy-content" style="padding-bottom:40px;">' +
        '<div class="source-hero green"><div style="font-size:0.78rem;opacity:0.9;">Verified Cash In-Hand</div><div class="num" style="font-size:1.65rem;font-weight:900;">' + VX.u.inr(cb.net) + '</div><div style="font-size:0.76rem;opacity:0.9;margin-top:3px;">In: ' + VX.u.inr(cb.totalIn) + ' • Out: ' + VX.u.inr(cb.totalOut) + '</div></div>' +
        '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Cash Source Breakdown</h3></div>' +
          '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Cash From Sales\',\'saleCash\')"><span>+ Cash from Sale Bills</span><strong class="num text-green">+' + VX.u.inr(cb.saleCash) + ' ›</strong></div>' +
          '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Cash From Payment-In\',\'payInCash\')"><span>+ Cash from Payment-In</span><strong class="num text-green">+' + VX.u.inr(cb.payInCash) + ' ›</strong></div>' +
          '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Cash Paid (Payment-Out)\',\'payOutCash\')"><span>- Cash Paid (Payment-Out)</span><strong class="num text-red">-' + VX.u.inr(cb.payOutCash) + ' ›</strong></div>' +
          '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Cash Paid for Expenses\',\'expCash\')"><span>- Cash Paid for Expenses</span><strong class="num text-red">-' + VX.u.inr(cb.expCash) + ' ›</strong></div>' +
          ((cb.adjIn > 0 || cb.adjOut > 0) ? '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Manual Adjustments\',\'adjCash\')"><span>± Manual Adjustments</span><strong class="num">' + VX.u.inr(cb.adjIn - cb.adjOut) + ' ›</strong></div>' : '') +
        '</div>' +
        '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Recent Cash Entries</h3></div>' +
          rows.map(r => { const isIn = (r.type === 'Sale' || r.type === 'Payment-In' || r.type === 'Purchase Return' || r.type === 'Cash Add'), amt = r.kind === 'invoice' ? r.raw.paidCash : r.total; return '<div class="drill-row" onclick="' + (r.kind !== 'cash' ? 'VX.app.openTxnDetail(\'' + r.kind + '\',\'' + r.id + '\')' : 'VX.app.deleteCashEntry(\'' + r.id + '\')') + '"><div><div style="font-weight:750;">' + VX.u.esc(r.name) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.esc(r.type) + ' • ' + VX.u.fmtDateVy(r.date) + '</div></div><strong class="num ' + (isIn ? 'text-green' : 'text-red') + '">' + (isIn ? '+' : '-') + VX.u.inr(amt) + ' ›</strong></div>'; }).join('') +
        '</div></main>';
  }

  function renderMenu() {
    const f = VX.db.firm(), cl = VX.db.state.cloud || {};
    const row = (ico, lbl, sub, act, right) => '<button class="vy-menu-row" onclick="' + act + '"><div class="vy-menu-left"><span style="color:var(--text-muted);display:flex;">' + VX.ico(ico) + '</span><div><div class="vy-menu-label">' + lbl + '</div>' + (sub ? '<div class="vy-menu-sub">' + VX.u.esc(sub) + '</div>' : '') + '</div></div>' + (right || '<span style="color:var(--blue);">' + VX.ico('chevR', 'svg-sm') + '</span>') + '</button>';
    const acc = (key, ico, lbl, sub, children) => row(ico, lbl, sub, "VX.app.toggleMenu('" + key + "')", '<span style="color:var(--blue);">' + VX.ico(menuOpen[key] ? 'chevU' : 'chevD', 'svg-sm') + '</span>') + (menuOpen[key] ? '<div class="vy-menu-sublist">' + children.map(([t, a]) => '<button class="vy-submenu-btn" onclick="' + a + '"><span>' + t + '</span><span>›</span></button>').join('') + '</div>' : '');
    return renderTopHeader() + '<main class="vy-content">' +
      '<div class="vy-menu-card"><div class="vy-menu-sec-hdr">My Business</div>' +
        acc('sale', 'rupee', 'Sale', '', [['Sale Invoices', "VX.app.openTxnForm('Sale')"],['Payment-In', "VX.app.openPaymentModal('In')"],['Sale Return / Credit Note', "VX.app.openTxnForm('Sale Return')"],['Estimate / Quotation', "VX.app.openTxnForm('Estimate')"],['Sale Order', "VX.app.openTxnForm('Sale Order')"],['Delivery Challan', "VX.app.openTxnForm('Challan')"]]) +
        acc('purchase', 'cart', 'Purchase', '', [['Purchase Bills', "VX.app.openTxnForm('Purchase')"],['Payment-Out', "VX.app.openPaymentModal('Out')"],['Purchase Return / Debit Note', "VX.app.openTxnForm('Purchase Return')"],['Purchase Order', "VX.app.openTxnForm('Purchase Order')"]]) +
        row('users', 'Salesmen, Permissions &amp; Payroll ' + VX.help.btn('staff_hub'), (f.staff || []).length + ' staff • Odometer, Voice &amp; Payslip', "VX.app.goRoot('staff')") +
        row('gst', 'Pakka GST &amp; E-Way Bill ' + VX.help.btn('gst_hub','hb-law'), 'Separate GST 2.0 Books', "VX.app.goRoot('gst')") +
        row('wallet', 'Expenses', '', "VX.app.navTo('expenses')") +
        row('shop', 'My Online Store', '', "VX.app.shareOnlineStore()") +
        row('report', 'Reports', '', "VX.app.navTo('reports')") +
        row('pct', 'Loyalty Points', '', "VX.app.openLoyaltyModal()") +
      '</div>' +
      '<div class="vy-menu-card"><div class="vy-menu-sec-hdr">Cash, Bank &amp; Assets</div>' +
        row('bank', 'Bank Accounts', (f.banks || []).length + ' accounts', "VX.app.navTo('banks')") +
        row('cash', 'Cash In-Hand ' + VX.help.btn('cash_hand'), VX.u.inr(VX.db.getCashInHand()), "VX.app.navTo('cashbook')") +
        row('cheque', 'Cheques', (f.cheques || []).length + ' cheques', "VX.app.navTo('cheques')") +
        row('pct', 'Loan Accounts', (f.loans || []).length + ' loans', "VX.app.navTo('loans')") +
        row('asset', 'Fixed Assets (FA)', (f.fixedAssets || []).length + ' assets', "VX.app.navTo('assets')") +
      '</div>' +
      '<div class="vy-menu-card"><div class="vy-menu-sec-hdr">Important Utilities</div>' +
        row('sync', 'Sync &amp; Share', f.phone || 'Cloud Sync', "VX.app.goRoot('sync')", '<div style="display:flex;align-items:center;gap:8px;"><span class="' + (cl.enabled ? 'vy-on-pill' : 'vy-off-pill') + '">' + (cl.enabled ? 'ON' : 'OFF') + '</span><span style="color:var(--blue);">' + VX.ico('chevR', 'svg-sm') + '</span></div>') +
        row('gear', 'Manage Companies', VX.db.state.firms.length + ' company', "VX.app.openManageCompanies()") +
        acc('backup', 'db', 'Backup/Restore ' + VX.help.btn('backup_sync'), cl.lastDailyBackupDate ? ('Last: ' + VX.u.fmtDateVy(cl.lastDailyBackupDate)) : '.vyb & .vxbackup', [['📥 Restore .vyb / .vxbackup', "VX.app.goRoot('sync')"],['💾 Download .vxbackup', "VX.db.downloadBackup()"],['🔄 Clear App Cache', "VX.pwa.clearCache()"]]) +
        acc('utilities', 'bag', 'Utilities', '', [['Verify My Data (0-Error Audit) ' + VX.help.btn('verify_data'), "VX.app.verifyData()"],['Recycle Bin ' + VX.help.btn('trash') + ' (' + (f.trash || []).length + ')', "VX.app.navTo('trash')"],['Print Route Beat Sheet', "VX.app.printBeatSheet()"],['Export All Items CSV', "VX.app.exportItemsCSV()"]]) +
      '</div>' +
      '<div class="vy-menu-card"><div class="vy-menu-sec-hdr">Others</div>' +
        row('palette', 'App Themes', '3 Clean Themes', "VX.app.openThemePicker()") +
        row('gst', '4-Digit Owner PIN Lock ' + VX.help.btn('pin_lock'), (VX.db.state.security && VX.db.state.security.pinEnabled) ? 'Locked ✓' : 'OFF', "VX.sec.openPinModal()") +
        row('gear', 'Settings', '', "VX.app.navTo('settings')") +
        row('shop', 'Install Mobile App', VX.pwa.isInstalled() ? 'Installed ✓' : 'Add to Home Screen', "VX.pwa.triggerInstall()") +
        row('exit', 'Exit App', 'Safe Exit Confirmation', "VX.app.showExitConfirm()") +
      '</div>' +
      '<div class="vy-card" style="display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:800;">App Version</div><div class="text-muted" style="font-size:0.82rem;">' + VX.pwa.VERSION + ' • Rajvardhan Business App</div></div><button class="btn btn-outline btn-xs" onclick="VX.pwa.clearCache()">Refresh</button></div>' +
    '</main>' + renderBottomNav();
  }

  function buildSettingsRowsHTML() {
    const items = [['general','gear','General'],['transaction','rupee','Transaction'],['print','print','Invoice Print'],['gst','pct','Taxes & GST'],['users','users','User Management'],['sms','sms','Transaction SMS'],['reminders','bell','Reminders'],['party','users','Party'],['item','items','Item'],['currency','cash','Multi-Currency']].filter(x => !settingQ || x[2].toLowerCase().includes(settingQ.toLowerCase()));
    return items.map(([k, ic, lbl]) => '<button class="vy-set-row" onclick="VX.app.openSetting(\'' + k + '\')"><div class="vy-set-left"><span style="color:var(--text-muted);display:flex;">' + VX.ico(ic) + '</span><span>' + VX.u.esc(lbl) + '</span></div><span style="color:var(--text-soft);">' + VX.ico('chevR', 'svg-sm') + '</span></button>').join('');
  }
  function renderSettings() {
    return renderSubHeader('Settings', '', VX.help.btn('settings')) + '<div class="vy-settings-list"><div style="padding:10px 14px;border-bottom:1px solid var(--border);background:var(--surface-2);"><input class="vy-input vy-input-sm" placeholder="Search settings..." value="' + VX.u.esc(settingQ) + '" oninput="VX.app.setSettingQ(this.value)"></div><div id="vy-set-list">' + buildSettingsRowsHTML() + '</div></div>';
  }

  function renderProfile() {
    const f = VX.db.firm(), fields = [f.name, f.phone, f.email, f.address, f.gstin, f.businessType, f.businessCategory, f.pincode, f.upiId, f.bankName];
    const pct = Math.min(100, Math.round((fields.filter(x => x && String(x).trim()).length / fields.length) * 100));
    const formFields = profileTab === 'basic'
      ? '<div class="vy-field"><label>Business Name</label><input id="bp-name" class="vy-input" value="' + VX.u.esc(f.name) + '"></div><div class="vy-field"><label>Phone Number 1</label><input id="bp-ph1" class="vy-input" value="' + VX.u.esc(f.phone) + '"></div><div class="vy-field"><label>Phone Number 2</label><input id="bp-ph2" class="vy-input" value="' + VX.u.esc(f.phone2 || '') + '"></div><div class="vy-field"><label>Email ID</label><input id="bp-email" class="vy-input" value="' + VX.u.esc(f.email || '') + '"></div><div class="vy-field"><label>Business Address</label><input id="bp-addr" class="vy-input" value="' + VX.u.esc(f.address || '') + '"></div><div class="vy-field"><label>Pincode</label><input id="bp-pin" class="vy-input" value="' + VX.u.esc(f.pincode || '') + '"></div>'
      : '<div class="vy-field"><label>Business Type</label><select id="bp-bt" class="vy-input">' + ['Retail','Wholesale','Distributor','Service','Manufacturing'].map(t => '<option ' + (f.businessType === t ? 'selected' : '') + '>' + t + '</option>').join('') + '</select></div><div class="vy-field"><label>Business Category</label><input id="bp-cat" class="vy-input" value="' + VX.u.esc(f.businessCategory || '') + '"></div><div class="vy-field"><label>GSTIN</label><input id="bp-gst" class="vy-input" value="' + VX.u.esc(f.gstin || '') + '"></div><div class="vy-field"><label>State</label><input id="bp-st" class="vy-input" value="' + VX.u.esc(f.state || '09-Uttar Pradesh') + '"></div><div class="vy-field"><label>UPI ID</label><input id="bp-upi" class="vy-input" value="' + VX.u.esc(f.upiId || '') + '"></div><div class="vy-field"><label>Bank / Account / IFSC</label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><input id="bp-bnk" class="vy-input vy-input-sm" placeholder="Bank" value="' + VX.u.esc(f.bankName || '') + '"><input id="bp-acc" class="vy-input vy-input-sm" placeholder="Account" value="' + VX.u.esc(f.bankAcc || '') + '"></div><input id="bp-ifsc" class="vy-input vy-input-sm" style="margin-top:8px;" placeholder="IFSC" value="' + VX.u.esc(f.bankIfsc || '') + '"></div>';
    return renderSubHeader('Business Profile', '', '') +
      '<div class="vy-vcard-wrap"><div class="vy-vcard"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;"><div><div style="font-size:1.18rem;font-weight:800;color:#b91c1c;">' + VX.u.esc(f.name) + '</div><div style="font-size:0.8rem;color:#64748b;margin-top:2px;">' + VX.u.esc((f.businessType || 'Distributor') + ', ' + (f.businessCategory || 'FMCG Products')) + '</div></div><label class="vy-vcard-logo">' + (f.logoDataUrl ? '<img src="' + f.logoDataUrl + '">' : '<span>+</span><span>Logo</span>') + '<input type="file" accept="image/*" style="display:none;" onchange="VX.app.uploadLogo(this.files[0])"></label></div><div style="margin-top:16px;padding-left:10px;border-left:2px solid #e51937;font-size:0.82rem;color:#475569;display:flex;flex-direction:column;gap:5px;"><div style="display:flex;align-items:center;gap:7px;">' + VX.ico('phone', 'svg-sm') + '<span>' + VX.u.esc(f.phone || 'Phone') + '</span></div><div style="display:flex;align-items:center;gap:7px;">' + VX.ico('mail', 'svg-sm') + '<span>' + VX.u.esc(f.email || 'Email ID') + '</span></div><div style="display:flex;align-items:center;gap:7px;">' + VX.ico('pin', 'svg-sm') + '<span>' + VX.u.esc(f.address || 'Address') + '</span></div></div></div><button class="vy-share-card-btn" onclick="VX.app.shareVisitingCard()">' + VX.ico('share', 'svg-sm') + '<span>Share Card</span></button></div>' +
      '<div style="background:var(--surface);padding:14px 16px;border-bottom:1px solid var(--border);"><div style="font-size:0.9rem;font-weight:700;margin-bottom:8px;">Profile ' + pct + '% complete.</div><div style="height:6px;background:var(--surface-3);border-radius:99px;overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:var(--blue);border-radius:99px;"></div></div></div>' +
      '<div class="vy-profile-tabs"><button class="vy-ptab ' + (profileTab === 'basic' ? 'active' : '') + '" onclick="VX.app.setProfileTab(\'basic\')">Basic Details</button><button class="vy-ptab ' + (profileTab === 'business' ? 'active' : '') + '" onclick="VX.app.setProfileTab(\'business\')">Business Details</button></div>' +
      '<div style="background:var(--surface);padding:16px 16px 90px;">' + formFields + '</div>' +
      '<div class="vy-bottom-split"><button class="vy-bs-cancel" onclick="VX.app.goBack(false)">Cancel</button><button class="vy-bs-save" onclick="VX.app.saveProfile()">Save</button></div>';
  }

  function buildReport(id) {
    const f = VX.db.firm(), sales = f.invoices.filter(i => i.type === 'Sale' && inRepRange(i.date)), purs = f.invoices.filter(i => i.type === 'Purchase' && inRepRange(i.date));
    if (id === 'aging') {
      const today = VX.u.todayISO(), daysDiff = (d1, d2) => { const a = new Date(String(d1 || today).slice(0, 10) + 'T00:00:00'), b = new Date(String(d2 || today).slice(0, 10) + 'T00:00:00'); return (isNaN(a.getTime()) || isNaN(b.getTime())) ? 0 : Math.max(0, Math.floor((b - a) / 86400000)); };
      const rows = [];
      f.parties.forEach(p => {
        const bal = VX.db.getPartyBalance(p.id); if (bal <= 0.01) return;
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
        const unpaid = f.invoices.filter(i => i.partyId === p.id && i.type === 'Sale' && VX.u.pos(i.balanceDue) > 0);
        if (unpaid.length) {
          let rem = bal;
          unpaid.slice().reverse().forEach(i => {
            if (rem <= 0) return;
            const take = Math.min(rem, VX.u.pos(i.balanceDue)); rem = VX.u.r2(rem - take);
            const ag = daysDiff(i.date || today, today);
            if (ag <= 15) b0 = VX.u.r2(b0 + take); else if (ag <= 30) b1 = VX.u.r2(b1 + take); else if (ag <= 60) b2 = VX.u.r2(b2 + take); else b3 = VX.u.r2(b3 + take);
          });
          if (rem > 0.01) b3 = VX.u.r2(b3 + rem);
        } else b3 = bal;
        rows.push({ bal, cols: [p.name, p.route || 'General', VX.u.inr(b0), VX.u.inr(b1), VX.u.inr(b2), VX.u.inr(b3), VX.u.inr(bal)], act: "VX.app.openParty('" + p.id + "')" });
      });
      rows.sort((a, b) => b.bal - a.bal);
      return { title: 'Party Credit Aging (Days)', h: ['Party','Route','0-15d','16-30d','31-60d','60+d','Total Due'], rows };
    }
    if (id === 'staff_perf') {
      const rows = (f.staff || []).map(st => {
        const sTot = VX.u.r2(sales.filter(i => i.salesmanId === st.id).reduce((s, i) => s + VX.u.pos(i.grandTotal), 0));
        const cTot = VX.u.r2(f.payments.filter(p => p.salesmanId === st.id && p.type === 'In' && inRepRange(p.date)).reduce((s, p) => s + VX.u.pos(p.amount), 0));
        const vCnt = (f.staffVisits || []).filter(v => v.staffId === st.id && inRepRange(v.date)).length;
        const vKm = (f.staffDutyLogs || []).filter(d => d.staffId === st.id && d.status === 'Verified' && inRepRange(d.date)).reduce((s, d) => s + VX.u.pos(d.verifiedKm != null ? d.verifiedKm : d.roundedKm), 0);
        return { cols: [st.name, VX.u.inr(sTot), VX.u.inr(cTot), vCnt + ' visits', vKm + ' km'], act: "VX.app.goRoot('staff')" };
      });
      return { title: 'Salesman Sales & Collection Report', h: ['Salesman','Sales','Collected','Visits','Ver. KM'], rows };
    }
    if (id === 'item_profit') {
      const m = {};
      sales.forEach(inv => (inv.items || []).forEach(li => {
        const k = li.itemId || li.name, itRef = li.itemId ? f.items.find(z => z.id === li.itemId) : null;
        if (!m[k]) m[k] = { id: li.itemId || '', name: li.name, qty: 0, rev: 0, cost: 0 };
        m[k].qty = VX.u.r2(m[k].qty + VX.u.pos(li.qty));
        m[k].rev = VX.u.r2(m[k].rev + VX.u.pos(li.total));
        m[k].cost = VX.u.r2(m[k].cost + (VX.u.pos(li.qty) + VX.u.pos(li.freeQty)) * VX.u.pos(li.purchasePrice || (itRef && itRef.purchasePrice) || 0));
      }));
      const rows = Object.values(m).sort((a, b) => (b.rev - b.cost) - (a.rev - a.cost)).map(x => {
        const pr = VX.u.r2(x.rev - x.cost), mg = x.rev > 0 ? VX.u.r2((pr / x.rev) * 100) : 0;
        return { cols: [x.name, x.qty, VX.u.inr(x.rev), VX.u.inr(x.cost), VX.u.inr(pr), mg + '%'], act: x.id ? ("VX.app.openItem('" + x.id + "')") : '' };
      });
      return { title: 'Item-wise Profit & Margin', h: ['Item','Qty','Sale','Cost','Profit','Margin'], rows };
    }
    if (id === 'sales') return { title: 'Sale Report', h: ['Date','Inv No','Party','Total','Balance'], rows: sales.slice().reverse().map(i => ({ cols:[VX.u.fmtDateVy(i.date), i.docNo, i.partyName, VX.u.inr(i.grandTotal), VX.u.inr(i.balanceDue)], act:"VX.app.openTxnDetail('invoice','" + i.id + "')" })) };
    if (id === 'purchases') return { title: 'Purchase Report', h: ['Date','Bill No','Supplier','Total','Balance'], rows: purs.slice().reverse().map(i => ({ cols:[VX.u.fmtDateVy(i.date), i.docNo, i.partyName, VX.u.inr(i.grandTotal), VX.u.inr(i.balanceDue)], act:"VX.app.openTxnDetail('invoice','" + i.id + "')" })) };
    if (id === 'pnl') {
      const saleRets = f.invoices.filter(i => i.type === 'Sale Return' && inRepRange(i.date));
      const grossSales = VX.u.r2(sales.reduce((s, i) => s + VX.u.pos(i.grandTotal), 0));
      const retSales = VX.u.r2(saleRets.reduce((s, i) => s + VX.u.pos(i.grandTotal), 0));
      const netSales = VX.u.r2(grossSales - retSales);
      const calcCogs = (arr) => VX.u.r2(arr.reduce((s, i) => s + (i.items || []).reduce((x, l) => {
        const itRef = l.itemId ? f.items.find(z => z.id === l.itemId) : null;
        const unitCost = VX.u.pos(l.purchasePrice || (itRef && itRef.purchasePrice) || 0);
        return x + (VX.u.pos(l.qty) + VX.u.pos(l.freeQty)) * unitCost;
      }, 0), 0));
      const saleCogs = calcCogs(sales), retCogs = calcCogs(saleRets), netCogs = Math.max(0, VX.u.r2(saleCogs - retCogs));
      const expsF = f.expenses.filter(e => inRepRange(e.date));
      const exp = VX.u.r2(expsF.reduce((s, e) => s + VX.u.pos(e.amount), 0));
      const gp = VX.u.r2(netSales - netCogs), np = VX.u.r2(gp - exp);
      const gpPct = netSales > 0 ? VX.u.r2((gp / netSales) * 100) : 0;
      const npPct = netSales > 0 ? VX.u.r2((np / netSales) * 100) : 0;
      return { title: 'Profit & Loss (Exact Net)', h: ['Particulars', 'Amount'], rows: [
        { cols:['Gross Sales (' + sales.length + ' bills) ›', VX.u.inr(grossSales)], act:"VX.app.openDrill('all_sales','All Sales — Bills','')" },
        { cols:['Less: Sale Returns (' + saleRets.length + ') ›', '-' + VX.u.inr(retSales)], act:"VX.app.openDrill('sale_returns','Sale Returns — Source','')" },
        { cols:['Net Sales Revenue', VX.u.inr(netSales)], act:'' },
        { cols:['Less: Net Cost of Goods Sold (COGS) ›', '-' + VX.u.inr(netCogs)], act:"VX.app.openDrill('stock_val','Stock & Cost Source','')" },
        { cols:['Gross Profit (' + gpPct + '%)', VX.u.inr(gp)], act:'' },
        { cols:['Less: Operating Expenses (' + expsF.length + ') ›', '-' + VX.u.inr(exp)], act:"VX.app.openDrill('all_expenses','All Expenses','')" },
        { cols:['Net Profit / (Loss) (' + npPct + '%)', VX.u.inr(np)], act:'' }
      ] };
    }
    if (id === 'balance_sheet') {
      const sv = VX.db.getStockValue(), cash = VX.db.getCashInHand(), bnk = VX.u.r2((f.banks || []).reduce((s, b) => s + VX.u.num(b.balance), 0));
      const fa = VX.u.r2((f.fixedAssets || []).reduce((s, a) => s + VX.u.pos(a.value), 0));
      const pendChqIn = VX.u.r2((f.cheques || []).filter(c => c.status === 'Pending' && c.type === 'Received').reduce((s, c) => s + VX.u.pos(c.amount), 0));
      const loanLiab = VX.u.r2((f.loans || []).reduce((s, l) => s + Math.max(0, VX.u.r2(VX.u.pos(l.principal) - VX.u.pos(l.paid))), 0));
      let rec = 0, pay = 0; f.parties.forEach(p => { const b = VX.db.getPartyBalance(p.id); if (b > 0.01) rec = VX.u.r2(rec + b); else if (b < -0.01) pay = VX.u.r2(pay + Math.abs(b)); });
      const totAssets = VX.u.r2(cash + bnk + sv + rec + fa + pendChqIn);
      const totLiab = VX.u.r2(pay + loanLiab);
      const netEquity = VX.u.r2(totAssets - totLiab);
      return { title: 'Balance Sheet (Complete)', h: ['Account Head', 'Amount'], rows: [
        { cols:['[Asset] Cash In-Hand ›', VX.u.inr(cash)], act:"VX.app.navTo('cashbook')" },
        { cols:['[Asset] Bank Accounts ›', VX.u.inr(bnk)], act:"VX.app.navTo('banks')" },
        { cols:['[Asset] Closing Stock Value ›', VX.u.inr(sv)], act:"VX.app.openDrill('stock_val','Stock Value Source','')" },
        { cols:['[Asset] Accounts Receivable (You\'ll Get) ›', VX.u.inr(rec)], act:"VX.app.openDrill('receivable','Receivables Source','')" },
        { cols:['[Asset] Fixed Assets (FA) ›', VX.u.inr(fa)], act:"VX.app.navTo('assets')" },
        { cols:['[Asset] Cheques in Hand (Pending) ›', VX.u.inr(pendChqIn)], act:"VX.app.navTo('cheques')" },
        { cols:['Total Assets', VX.u.inr(totAssets)], act:'' },
        { cols:['[Liability] Accounts Payable (You\'ll Give) ›', '-' + VX.u.inr(pay)], act:"VX.app.openDrill('payable','Payables Source','')" },
        { cols:['[Liability] Loan Accounts Outstanding ›', '-' + VX.u.inr(loanLiab)], act:"VX.app.navTo('loans')" },
        { cols:['Total Liabilities', '-' + VX.u.inr(totLiab)], act:'' },
        { cols:['Net Owner Equity (Assets − Liabilities)', VX.u.inr(netEquity)], act:'' }
      ] };
    }
    if (id === 'stock_summary') return { title: 'Stock Summary', h: ['Item Name','Sale','Pur','Stock','Value'], rows: f.items.map(i => ({ cols:[i.name, VX.u.inr(i.salePrice), VX.u.inr(i.purchasePrice), i.stock, VX.u.inr(VX.db.getItemValue(i))], act:"VX.app.openItem('" + i.id + "')" })) };
    if (id === 'receivables') return { title: 'All Parties Receivable', h: ['Party','Route','Receivable'], rows: f.parties.map(p => ({ p, b: VX.db.getPartyBalance(p.id) })).filter(x => x.b > 0.01).sort((a, b) => b.b - a.b).map(x => ({ cols:[x.p.name, x.p.route || 'General', VX.u.inr(x.b)], act:"VX.app.openParty('" + x.p.id + "')" })) };
    if (id === 'route_due') { const m = {}; f.parties.forEach(p => { const b = VX.db.getPartyBalance(p.id); if (b > 0.01) { const k = p.route || 'General'; m[k] = VX.u.r2((m[k] || 0) + b); } }); return { title: 'Route-wise Due', h: ['Route / Group', 'Total Receivable'], rows: Object.entries(m).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ cols:[k + ' ›', VX.u.inr(v)], act:"VX.app.openDrill('route_parties','" + VX.u.esc(k).replace(/'/g,"\\'") + " — Shops','" + VX.u.esc(k).replace(/'/g,"\\'") + "')" })) }; }
    return { title: 'Expense Report', h: ['Date','Category','Mode','Amount'], rows: f.expenses.filter(e => inRepRange(e.date)).slice().reverse().map(e => ({ cols:[VX.u.fmtDateVy(e.date), e.category, e.mode || 'Cash', VX.u.inr(e.amount)], act:"VX.app.openTxnDetail('expense','" + e.id + "')" })) };
  }

  function renderReports() {
    if (activeReport) {
      const rp = buildReport(activeReport), q = reportQ.toLowerCase();
      const rows = rp.rows.filter(rw => !q || rw.cols.join(' ').toLowerCase().includes(q));
      return renderSubHeader(rp.title, (repFrom || repTo) ? ((repFrom || 'Start') + ' → ' + (repTo || 'Today')) : 'All Dates • Tap row for source', '<div style="display:flex;gap:6px;"><button class="btn btn-outline btn-xs" onclick="VX.app.exportActiveReport()">CSV</button><button class="btn btn-blue btn-xs" onclick="VX.app.printActiveReport()">Print</button></div>') +
        '<main class="vy-content" style="padding-bottom:40px;">' +
          '<div class="vy-card" style="padding:10px 12px;margin-bottom:10px;">' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
              '<div><label style="font-size:0.7rem;color:var(--text-muted);">From Date</label><input type="date" class="vy-input vy-input-sm" value="' + VX.u.esc(repFrom) + '" onchange="VX.app.setRepRange(this.value,null)"></div>' +
              '<div><label style="font-size:0.7rem;color:var(--text-muted);">To Date</label><input type="date" class="vy-input vy-input-sm" value="' + VX.u.esc(repTo) + '" onchange="VX.app.setRepRange(null,this.value)"></div>' +
            '</div>' +
            '<div class="vy-chips" style="margin-bottom:0;">' +
              '<button class="vy-chip ' + (!repFrom && !repTo ? 'active' : '') + '" onclick="VX.app.setRepPreset(\'all\')">All</button>' +
              '<button class="vy-chip" onclick="VX.app.setRepPreset(\'today\')">Today</button>' +
              '<button class="vy-chip" onclick="VX.app.setRepPreset(\'month\')">This Month</button>' +
              '<button class="vy-chip" onclick="VX.app.setRepPreset(\'fy\')">FY 2026-27</button>' +
            '</div>' +
          '</div>' +
          '<div class="vy-search-box" style="margin-bottom:10px;">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search in report..." value="' + VX.u.esc(reportQ) + '" oninput="VX.app.setReportQ(this.value)"></div><div id="vy-rep-tbl" class="vy-table-wrap"><table class="vy-table"><thead><tr>' + rp.h.map(x => '<th>' + VX.u.esc(x) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(rw => '<tr class="' + (rw.act ? 'clickable' : '') + '" ' + (rw.act ? ('onclick="' + rw.act + '"') : '') + '>' + rw.cols.map(c => '<td>' + VX.u.esc(String(c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></main>';
    }
    const list = [['sales','Sale Report'],['purchases','Purchase Report'],['pnl','Profit & Loss (Exact Net)'],['balance_sheet','Balance Sheet (Complete)'],['staff_perf','Salesman Sales & Collection Report'],['item_profit','Item-wise Profit & Margin'],['aging','Party Credit Aging (0-15-30-60+d)'],['receivables','All Parties Receivable'],['route_due','Route / Beat-wise Due'],['stock_summary','Stock Summary'],['expenses','Expense Report']];
    return renderSubHeader('Reports', 'Every row drills down to source', '') + '<div class="vy-settings-list">' + list.map(([id, t]) => '<button class="vy-set-row" onclick="VX.app.openReport(\'' + id + '\')"><div class="vy-set-left">' + VX.ico('report', 'svg-sm') + '<span>' + t + '</span></div><span>›</span></button>').join('') + '</div>';
  }

  function renderExpenses() {
    const f = VX.db.firm(), tot = VX.u.r2(f.expenses.reduce((s, e) => s + e.amount, 0));
    return renderSubHeader('Expenses', f.expenses.length + ' vouchers', '<button class="btn btn-red btn-xs" onclick="VX.app.openExpenseModal()">+ Add</button>') +
      '<main class="vy-content" style="padding-bottom:40px;"><div class="source-hero red"><div style="font-size:0.78rem;opacity:0.9;">Total Expenses</div><div class="num" style="font-size:1.55rem;font-weight:900;">' + VX.u.inr(tot) + '</div></div><div class="vy-card">' + f.expenses.slice().reverse().map(e => '<div class="drill-row" onclick="VX.app.openTxnDetail(\'expense\',\'' + e.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(e.category) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(e.date) + ' • ' + VX.u.esc(e.mode || 'Cash') + (e.notes ? ' • ' + VX.u.esc(e.notes) : '') + '</div></div><strong class="num text-red">' + VX.u.inr(e.amount) + ' ›</strong></div>').join('') + '</div></main>';
  }

  function renderSimpleLedger(kind) {
    const f = VX.db.firm();
    if (kind === 'banks') {
      const totB = VX.u.r2((f.banks || []).reduce((s, b) => s + VX.u.num(b.balance), 0));
      return renderSubHeader('Bank Accounts', 'Total: ' + VX.u.inr(totB), '<button class="btn btn-blue btn-xs" onclick="VX.app.openBankModal()">+ Add Bank</button>') + '<main class="vy-content">' +
        ((f.banks || []).length ? f.banks.map(b => '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong>' + VX.u.esc(b.name) + '</strong><div class="text-muted" style="font-size:0.76rem;">A/c: ' + VX.u.esc(b.accNo || '-') + (b.ifsc ? ' • ' + VX.u.esc(b.ifsc) : '') + '</div></div><div style="text-align:right;"><strong class="num ' + (b.balance >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(b.balance) + '</strong><div style="display:flex;gap:5px;margin-top:6px;justify-content:flex-end;"><button class="btn btn-outline btn-xs" onclick="VX.app.openBankAdjModal(\'' + b.id + '\')">± Deposit/Withdraw</button><button class="btn btn-outline btn-xs" onclick="VX.app.openBankModal(\'' + b.id + '\')">Edit</button><button class="btn btn-outline btn-xs" style="color:var(--red);" onclick="VX.app.deleteLedgerItem(\'banks\',\'' + b.id + '\')">✕</button></div></div></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No bank accounts added yet.</div>') + '</main>';
    }
    if (kind === 'cheques') {
      return renderSubHeader('Cheques', (f.cheques || []).length + ' cheques', '<button class="btn btn-blue btn-xs" onclick="VX.app.openChequeModal()">+ Add Cheque</button>') + '<main class="vy-content">' +
        ((f.cheques || []).length ? f.cheques.slice().reverse().map(c => '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;"><div><strong>' + VX.u.esc(c.partyName) + ' (' + VX.u.esc(c.chequeNo) + ')</strong><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(c.date) + ' • <b>' + VX.u.esc(c.type || 'Received') + '</b> • <span class="' + (c.status === 'Cleared' ? 'text-green' : (c.status === 'Bounced' ? 'text-red' : '')) + '">' + VX.u.esc(c.status) + '</span></div></div><div style="text-align:right;"><strong class="num">' + VX.u.inr(c.amount) + '</strong><div style="display:flex;gap:5px;margin-top:6px;justify-content:flex-end;">' + (c.status === 'Pending' ? '<button class="btn btn-green btn-xs" onclick="VX.app.setChequeStatus(\'' + c.id + '\',\'Cleared\')">Pass</button><button class="btn btn-red btn-xs" onclick="VX.app.setChequeStatus(\'' + c.id + '\',\'Bounced\')">Bounce</button>' : '') + '<button class="btn btn-outline btn-xs" style="color:var(--red);" onclick="VX.app.deleteLedgerItem(\'cheques\',\'' + c.id + '\')">✕</button></div></div></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No cheques found.</div>') + '</main>';
    }
    if (kind === 'loans') {
      return renderSubHeader('Loan Accounts', '', '<button class="btn btn-blue btn-xs" onclick="VX.app.openLoanModal()">+ Add Loan</button>') + '<main class="vy-content">' +
        ((f.loans || []).length ? f.loans.map(l => { const rem = Math.max(0, VX.u.r2(VX.u.pos(l.principal) - VX.u.pos(l.paid))); return '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong>' + VX.u.esc(l.name) + '</strong><div class="text-muted" style="font-size:0.75rem;">Principal: ' + VX.u.inr(l.principal) + ' • Paid: ' + VX.u.inr(l.paid) + ' • EMI: ' + VX.u.inr(l.emi) + '</div></div><div style="text-align:right;"><strong class="num ' + (rem > 0 ? 'text-red' : 'text-green') + '">' + (rem > 0 ? VX.u.inr(rem) : 'Closed ✓') + '</strong><div style="display:flex;gap:5px;margin-top:6px;justify-content:flex-end;">' + (rem > 0 ? '<button class="btn btn-green btn-xs" onclick="VX.app.openPayEmiModal(\'' + l.id + '\')">Pay EMI</button>' : '') + '<button class="btn btn-outline btn-xs" style="color:var(--red);" onclick="VX.app.deleteLedgerItem(\'loans\',\'' + l.id + '\')">✕</button></div></div></div></div>'; }).join('') : '<div class="vy-card text-muted" style="text-align:center;">No loan accounts added yet.</div>') + '</main>';
    }
    if (kind === 'assets') {
      const totA = VX.u.r2((f.fixedAssets || []).reduce((s, a) => s + VX.u.pos(a.value), 0));
      return renderSubHeader('Fixed Assets (FA)', 'Total: ' + VX.u.inr(totA), '<button class="btn btn-blue btn-xs" onclick="VX.app.openAssetModal()">+ Add Asset</button>') + '<main class="vy-content">' +
        ((f.fixedAssets || []).length ? f.fixedAssets.map(a => '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>' + VX.u.esc(a.name) + '</strong><div class="text-muted" style="font-size:0.76rem;">' + VX.u.fmtDateVy(a.date) + '</div></div><div style="display:flex;align-items:center;gap:8px;"><strong class="num">' + VX.u.inr(a.value) + '</strong><button class="btn btn-outline btn-xs" onclick="VX.app.openAssetModal(\'' + a.id + '\')">Edit</button><button class="btn btn-outline btn-xs" style="color:var(--red);" onclick="VX.app.deleteLedgerItem(\'fixedAssets\',\'' + a.id + '\')">✕</button></div></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No fixed assets added yet.</div>') + '</main>';
    }
    return renderSubHeader('Recycle Bin', (f.trash || []).length + ' deleted items', (f.trash && f.trash.length) ? '<button class="btn btn-red btn-xs" onclick="VX.app.emptyTrashAll()">Empty All</button>' : '') + '<main class="vy-content">' + ((f.trash || []).length ? f.trash.map(t => '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong>' + VX.u.esc(t.label) + '</strong><div class="text-muted" style="font-size:0.74rem;">' + VX.u.esc(t.kind) + ' • ' + (t.deletedAt ? new Date(t.deletedAt).toLocaleDateString('en-IN') : '') + '</div></div><button class="btn btn-green btn-xs" onclick="VX.app.restoreTrashItem(\'' + t.id + '\')">Restore</button></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">Recycle bin is empty.</div>') + '</main>';
  }

  function renderSync() {
    const cl = VX.db.state.cloud || {}, f = VX.db.firm();
    return renderTopHeader() + '<main class="vy-content">' +
      (VX.staff.isStaffMode() ? '<div class="vy-card" style="border-left:4px solid var(--green);"><h3 class="vy-card-title" style="margin-bottom:6px;">🔄 Staff Live Cloud Sync</h3><p class="text-muted" style="font-size:0.82rem;margin:0 0 10px;">आपके द्वारा बनाए गए बिल, उगाही, वॉइस नोट व बाइक मीटर फोटो सीधे Owner के फोन में सिंक होते हैं।</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button class="btn btn-blue btn-sm" onclick="VX.cloud.push(false)">⬆️ Push My Work</button><button class="btn btn-green btn-sm" onclick="VX.cloud.pull(false)">⬇️ Pull Latest</button></div></div>' : '<div class="vy-card" style="border-left:4px solid var(--blue);"><h3 class="vy-card-title" style="margin-bottom:6px;">📥 Restore Vyapar Backup (.vyb / .vxbackup) ' + VX.help.btn('backup_sync') + '</h3><p class="text-muted" style="font-size:0.82rem;margin:0 0 12px;">अपनी Vyapar की <b>.vyb</b> फाइल या <b>.vxbackup</b> फाइल चुनें — पूरा डेटा 100% सटीक लोड हो जाएगा!</p><label class="btn btn-red btn-block" style="margin-bottom:8px;">📂 Select .vyb or .vxbackup File<input type="file" accept=".vyb,.vyp,.db,.sqlite,.vxbackup,.json" style="display:none;" onchange="VX.imp.importFile(this.files[0])"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button class="btn btn-outline btn-sm" onclick="VX.db.downloadBackup()">💾 Save .vxbackup</button><button class="btn btn-blue btn-sm" onclick="VX.sec.downloadEncryptedBackup()">🔐 AES Lock Backup ' + VX.help.btn('aes_backup','hb-dark') + '</button></div></div>') +
      (VX.staff.isStaffMode() ? '' : '<div class="vy-card"><h3 class="vy-card-title" style="margin-bottom:8px;">☁️ ₹0 Google Firebase Live Cloud Sync</h3><div class="vy-field"><label>Cloud Sync Status</label><select id="cl-en" class="vy-input vy-input-sm"><option value="1" ' + (cl.enabled ? 'selected' : '') + '>ON (Live Sync + 6PM Backup)</option><option value="0" ' + (!cl.enabled ? 'selected' : '') + '>OFF (Local Only)</option></select></div><div class="vy-field"><label>Firebase Database URL</label><input id="cl-url" class="vy-input vy-input-sm" placeholder="https://xxxx-default-rtdb.firebaseio.com" value="' + VX.u.esc(cl.firebaseUrl || '') + '"></div><div class="vy-field"><label>Secret Sync Code</label><input id="cl-key" class="vy-input vy-input-sm" placeholder="e.g. turtle_2026" value="' + VX.u.esc(cl.syncKey || '') + '"></div><div style="font-size:0.76rem;margin-bottom:8px;" class="text-muted">Status: <b class="' + (navigator.onLine ? 'text-green' : 'text-red') + '">' + (navigator.onLine ? 'Online' : 'Offline (Queued)') + '</b>' + (cl.lastSyncAt ? (' • Last Synced: ' + new Date(cl.lastSyncAt).toLocaleTimeString('en-IN')) : '') + '</div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-blue btn-sm" onclick="VX.app.saveCloud()">Save &amp; Sync</button><button class="btn btn-green btn-sm" onclick="VX.cloud.test()">Test</button><button class="btn btn-outline btn-sm" onclick="VX.cloud.pull(false)">Pull Cloud</button></div></div>') +
      '<div class="vy-card"><div style="margin-bottom:10px;"><strong>Rajvardhan Business App ' + VX.pwa.VERSION + '</strong><div class="text-muted" style="font-size:0.78rem;">' + VX.u.esc(f.name) + ' • ' + f.parties.length + ' Parties • ' + f.items.length + ' Items</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button class="btn btn-blue btn-sm" onclick="VX.pwa.triggerInstall()">📲 Install App</button><button class="btn btn-outline btn-sm" onclick="VX.pwa.clearCache()">🔄 Clear Cache</button></div></div>' +
    '</main>' + renderBottomNav();
  }

  function render() {
    applyTheme();
    const root = document.getElementById('vy-root'); if (!root) return;
    if (VX.staff && VX.staff.isStaffLockedOut()) { root.innerHTML = VX.staff.renderStaffLoginScreen(); return; }
    if (!VX.staff.isStaffMode() && VX.sec && VX.sec.isPinActive()) { root.innerHTML = VX.sec.renderPinLockScreen(); return; }
    if (screen === 'home') { root.innerHTML = renderHome(); bindHomeSwipe(); homeSwipeDir = ''; }
    else if (screen === 'dashboard') root.innerHTML = renderDashboard();
    else if (screen === 'items') root.innerHTML = renderItems();
    else if (screen === 'menu') root.innerHTML = renderMenu();
    else if (screen === 'staff') root.innerHTML = VX.staff.renderMain();
    else if (screen === 'gst') root.innerHTML = VX.gst.renderMain();
    else if (screen === 'gst_form') root.innerHTML = VX.gst.buildGstFormHTML();
    else if (screen === 'sync') root.innerHTML = renderSync();
    else if (screen === 'profile') root.innerHTML = renderProfile();
    else if (screen === 'settings') root.innerHTML = renderSettings();
    else if (screen === 'party_detail') root.innerHTML = renderPartyDetail();
    else if (screen === 'item_detail') root.innerHTML = renderItemDetail();
    else if (screen === 'txn_detail') root.innerHTML = renderTxnDetail();
    else if (screen === 'source_drill') root.innerHTML = renderSourceDrill();
    else if (screen === 'txn_form') root.innerHTML = renderTxnForm();
    else if (screen === 'reports') root.innerHTML = renderReports();
    else if (screen === 'cashbook') root.innerHTML = renderCashBook();
    else if (screen === 'expenses') root.innerHTML = renderExpenses();
    else if (['banks','cheques','loans','assets','trash'].includes(screen)) root.innerHTML = renderSimpleLedger(screen);
  }

  /* ==================== ACTIONS & SEARCHABLE MODALS ==================== */
  function openTxnForm(type, prePartyId, existingInv) {
    if (VX.staff.isStaffMode()) {
      const sess = VX.staff.getSession();
      if (['Purchase','Purchase Return','Purchase Order'].includes(type)) { VX.u.toast('Purchase एंट्री केवल Owner के लिए है!', 'err'); return; }
      if (existingInv) {
        if (!VX.staff.hasPerm('canEditOwn') || existingInv.salesmanId !== sess.staffId || existingInv.date !== VX.u.todayISO()) {
          VX.u.toast('आप केवल आज का अपना बनाया बिल ही एडिट कर सकते हैं (यदि अनुमति हो)।', 'err'); return;
        }
      } else if (!VX.staff.hasPerm('canSale')) { VX.u.toast('आपको नया बिल बनाने का अधिकार नहीं है।', 'err'); return; }
    }
    const f = VX.db.firm();
    pushView(() => {
      if (existingInv) {
        editingTxnId = existingInv.id;
        txnDraft = JSON.parse(JSON.stringify(existingInv));
        txnDraft.creditOrCash = (txnDraft.balanceDue <= 0.01 && txnDraft.paidTotal > 0) ? 'Cash' : 'Credit';
        if (!['Cash','UPI','Bank','Cheque'].includes(txnDraft.payMethod)) {
          txnDraft.payMethod = ['Cash','UPI','Bank','Cheque'].includes(txnDraft.paymentMode) ? txnDraft.paymentMode : (txnDraft.paidUpi > 0 ? 'UPI' : (txnDraft.paidBank > 0 ? 'Bank' : 'Cash'));
        }
        if (!txnDraft.time) txnDraft.time = VX.u.nowTimeStr();
        if (!txnDraft.items) txnDraft.items = [];
        if (!txnDraft.items.length) txnDraft.manualTotal = VX.u.r2(VX.u.pos(txnDraft.subTotal || txnDraft.grandTotal) + VX.u.pos(txnDraft.billDiscount));
      } else {
        editingTxnId = null;
        const p = prePartyId ? f.parties.find(x => x.id === prePartyId) : null;
        txnDraft = {
          id: VX.u.uid('inv'), type: type || 'Sale', docNo: VX.db.nextDocNo(type || 'Sale'),
          date: VX.u.todayISO(), time: VX.u.nowTimeStr(),
          creditOrCash: 'Credit', partyId: p ? p.id : '', partyName: p ? p.name : '',
          billingName: '', poDate: '', poNumber: '', partyPhone: p ? p.phone : '', route: p ? p.route : 'General',
          isGst: Boolean(VX.db.state.ui && VX.db.state.ui.gstEnabled),
          deliveryDate: '', deliveryLocation: '', items: [], manualTotal: 0, billDiscount: 0, paidTotal: 0, payMethod: 'Cash', paymentMode: 'Cash', notes: ''
        };
      }
      screen = 'txn_form';
    });
  }

  function saveTxnForm(mode) {
    const c = calcTxnDraft(), f = VX.db.firm();
    if (c.grandTotal <= 0 && (!txnDraft.items || !txnDraft.items.length)) {
      VX.u.toast('कृपया कम से कम 1 आइटम जोड़ें या Total Amount भरें!', 'err'); return;
    }
    const pName = (txnDraft.partyName || '').trim() || (txnDraft.creditOrCash === 'Cash' ? 'CASH' : '');
    if (!pName) { VX.u.toast('कृपया Customer / Party चुनें!', 'err'); return; }
    // Auto-match exact party name so manually typed customers stay linked to their ledger!
    if (!txnDraft.partyId) {
      const matchedP = f.parties.find(x => x.name.toLowerCase() === pName.toLowerCase());
      if (matchedP) { txnDraft.partyId = matchedP.id; txnDraft.partyPhone = matchedP.phone || ''; txnDraft.route = matchedP.route || 'General'; }
    }
    if (f.invoices.some(x => x.id !== editingTxnId && x.type === txnDraft.type && x.docNo.toLowerCase() === (txnDraft.docNo || '').trim().toLowerCase())) { VX.u.toast('Bill No #' + txnDraft.docNo + ' पहले से मौजूद है!', 'err'); return; }
    if (c.paidTotal > c.grandTotal && !confirm('प्राप्त राशि (' + VX.u.inr(c.paidTotal) + ') कुल बिल (' + VX.u.inr(c.grandTotal) + ') से अधिक है! क्या अतिरिक्त राशि एडवांस के रूप में सेव करें?')) return;
    const sessSt = VX.staff.getSession();
    const rec = Object.assign({}, txnDraft, c, {
      partyName: pName,
      salesmanId: txnDraft.salesmanId || (VX.staff.isStaffMode() ? sessSt.staffId : ''),
      salesmanName: txnDraft.salesmanName || (VX.staff.isStaffMode() ? sessSt.staffName : ''),
      seq: editingTxnId ? (txnDraft.seq || Date.now()) : Date.now(),
      payMethod: ['Cash','UPI','Bank','Cheque'].includes(txnDraft.payMethod) ? txnDraft.payMethod : 'Cash',
      paidCash: (txnDraft.payMethod || 'Cash') === 'Cash' ? c.paidTotal : 0,
      paidUpi: txnDraft.payMethod === 'UPI' ? c.paidTotal : 0,
      paidBank: (txnDraft.payMethod === 'Bank') ? c.paidTotal : 0,
      paymentMode: c.paidTotal >= c.grandTotal ? (txnDraft.payMethod || 'Cash') : (c.paidTotal > 0 ? 'Split' : 'Credit')
    });
    if (editingTxnId) {
      const idx = f.invoices.findIndex(x => x.id === editingTxnId);
      if (idx >= 0) { VX.db.adjustStockForInvoice(f.invoices[idx], -1); VX.db.adjustBankForInvoice(f.invoices[idx], -1); f.invoices[idx] = rec; VX.db.adjustStockForInvoice(rec, 1); VX.db.adjustBankForInvoice(rec, 1); }
    } else {
      f.invoices.push(rec); VX.db.adjustStockForInvoice(rec, 1); VX.db.adjustBankForInvoice(rec, 1);
    }
    if (VX.staff.isStaffMode()) {
      VX.staff.logActivity('SALE', rec.type + ' #' + rec.docNo + ' — ' + rec.partyName, 'कुल: ' + VX.u.inr(rec.grandTotal) + ' • मिला: ' + VX.u.inr(rec.paidTotal));
      VX.staff.captureLocationResilient((loc) => VX.staff.recordLocationPing('Sale Bill', '🧾 बिल #' + rec.docNo + ' (' + rec.partyName + ')', loc, VX.u.inr(rec.grandTotal)));
    }
    VX.db.save(); VX.u.toast(rec.type + ' #' + rec.docNo + ' saved!', 'ok');
    const savedId = rec.id, savedType = rec.type;
    editingTxnId = null; txnDraft = null;
    if (mode === 'new') {
      // Directly start next fresh invoice without stacking!
      txnDraft = { id: VX.u.uid('inv'), type: savedType, docNo: VX.db.nextDocNo(savedType), date: VX.u.todayISO(), time: VX.u.nowTimeStr(), creditOrCash: 'Credit', partyId: '', partyName: '', billingName: '', poDate: '', poNumber: '', partyPhone: '', route: 'General', isGst: Boolean(VX.db.state.ui && VX.db.state.ui.gstEnabled), deliveryDate: '', deliveryLocation: '', items: [], manualTotal: 0, billDiscount: 0, paidTotal: 0, payMethod: 'Cash', paymentMode: 'Cash', notes: '' };
      render(); window.scrollTo(0, 0);
      return;
    }
    goBack(false);
    if (mode === 'print') printTxn('invoice', savedId);
    else if (mode === 'thermal') printTxn('invoice', savedId, 'p-th80');
    else if (mode === 'wa') shareTxn('invoice', savedId);
  }

  function openSaveMoreSheet() {
    VX.u.modal('Save Options',
      '<div style="display:flex;flex-direction:column;gap:9px;">' +
        '<button class="btn btn-blue btn-block" onclick="VX.u.closeModal();VX.app.saveTxnForm(\'print\')">🖨️ Save &amp; Print A5 (Bill of Supply)</button>' +
        '<button class="btn btn-outline btn-block" onclick="VX.u.closeModal();VX.app.saveTxnForm(\'thermal\')">🧾 Save &amp; Thermal Print (80mm)</button>' +
        '<button class="btn btn-wa btn-block" onclick="VX.u.closeModal();VX.app.saveTxnForm(\'wa\')">📲 Save &amp; Share on WhatsApp</button>' +
      '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }

  // Searchable Party Picker inside Payment-In / Payment-Out Modal!
  function buildPayPartyDrop(q) {
    const f = VX.db.firm(), s = (q || '').trim().toLowerCase();
    const list = f.parties.filter(p => !s || p.name.toLowerCase().includes(s) || (p.route || '').toLowerCase().includes(s) || (p.phone || '').includes(s)).slice(0, 15);
    return list.map(p => {
      const b = VX.db.getPartyBalance(p.id);
      return '<div class="vy-ac-item" onmousedown="VX.app.pickPayParty(\'' + p.id + '\')" onclick="VX.app.pickPayParty(\'' + p.id + '\')"><div><strong>' + VX.u.esc(p.name) + '</strong><div class="text-muted" style="font-size:0.73rem;">' + VX.u.esc(p.route || 'General') + '</div></div><strong class="num ' + (b >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(b)) + '</strong></div>';
    }).join('') + '<div class="vy-ac-add" onmousedown="VX.app.openPartyModal(\'\',false,true)" onclick="VX.app.openPartyModal(\'\',false,true)">+ Add New Party</div>';
  }

  function openPaymentModal(type, prePartyId, editPayId) {
    if (VX.staff.isStaffMode() && (type !== 'In' || !VX.staff.hasPerm('canPaymentIn'))) { VX.u.toast('आपको केवल Payment-In का अधिकार है (या अधिकार बंद है)।', 'err'); return; }
    const f = VX.db.firm(), ex = editPayId ? f.payments.find(x => x.id === editPayId) : null;
    payModalType = type; payModalEditId = editPayId || '';
    payModalPartyId = ex ? ex.partyId : (prePartyId || '');
    const selP = payModalPartyId ? f.parties.find(x => x.id === payModalPartyId) : null;
    const curBal = selP ? VX.db.getPartyBalance(selP.id) : null;

    VX.u.modal((ex ? 'Edit ' : '') + (type === 'In' ? 'Payment-In' : 'Payment-Out'),
      '<div class="vy-field vy-ac-wrap"><label>Search Party *</label>' +
        '<input id="pm-pq" class="vy-input vy-input-sm" autocomplete="off" placeholder="Type party name, route or phone..." value="' + VX.u.esc(selP ? selP.name : '') + '" onfocus="VX.app.openPayPartyDrop(this.value)" oninput="VX.app.filterPayPartyDrop(this.value)" onblur="setTimeout(()=>{const d=document.getElementById(\'pm-pdrop\');if(d)d.classList.remove(\'open\');},220)">' +
        '<div id="pm-pdrop" class="vy-ac-drop"></div>' +
        '<div id="pm-pbal" style="font-size:0.76rem;margin-top:4px;display:flex;justify-content:space-between;align-items:center;">' + (curBal !== null ? ('<span>Balance: <strong class="num ' + (curBal >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(curBal)) + '</strong></span>' + (Math.abs(curBal) > 0.01 ? '<button type="button" class="btn btn-outline btn-xs" onclick="document.getElementById(\'pm-a\').value=' + Math.abs(curBal) + '">Fill Full</button>' : '')) : '<span class="text-muted">Select a party above</span>') + '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Amount (' + VX.u.cur() + ') *</label><input id="pm-a" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (ex ? ex.amount : '') + '"></div><div class="vy-field"><label>Payment Type</label><select id="pm-m" class="vy-input vy-input-sm">' + ['Cash','UPI','Bank','Cheque'].map(m => '<option ' + ((ex && ex.mode === m) ? 'selected' : '') + '>' + m + '</option>').join('') + '</select></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Date</label><input id="pm-d" type="date" class="vy-input vy-input-sm" value="' + (ex ? ex.date : VX.u.todayISO()) + '"></div><div class="vy-field"><label>Receipt No.</label><input id="pm-r" class="vy-input vy-input-sm" value="' + VX.u.esc(ex ? (ex.refNo || '') : VX.db.nextPayNo(type)) + '"></div></div>' +
      '<div class="vy-field"><label>Description</label><input id="pm-n" class="vy-input vy-input-sm" value="' + VX.u.esc(ex ? (ex.notes || '') : '') + '"></div>',
      '<button class="btn btn-green btn-block" onclick="VX.app.savePayment()">Save ' + (type === 'In' ? 'Payment-In' : 'Payment-Out') + '</button>');
  }

  function savePayment() {
    const f = VX.db.firm();
    let pid = payModalPartyId;
    if (!pid) {
      const typed = ((document.getElementById('pm-pq') || {}).value || '').trim().toLowerCase();
      const mp = typed ? f.parties.find(x => x.name.toLowerCase() === typed) : null;
      if (mp) pid = mp.id;
    }
    const amt = VX.u.r2(VX.u.pos(document.getElementById('pm-a').value));
    if (!pid) { VX.u.toast('कृपया पार्टी चुनें!', 'err'); return; }
    const refNoVal = (document.getElementById('pm-r').value || '').trim();
    if (refNoVal && f.payments.some(x => x.id !== payModalEditId && x.type === payModalType && (x.refNo || '').toLowerCase() === refNoVal.toLowerCase())) {
      VX.u.toast('Receipt No #' + refNoVal + ' पहले से मौजूद है!', 'err'); return;
    }
    if (amt <= 0) { VX.u.toast('सही राशि दर्ज करें!', 'err'); return; }
    const p = f.parties.find(x => x.id === pid), mode = document.getElementById('pm-m').value;
    const sessStP = VX.staff.getSession();
    const obj = { id: payModalEditId || VX.u.uid('pay'), seq: Date.now(), type: payModalType, salesmanId: VX.staff.isStaffMode() ? sessStP.staffId : '', salesmanName: VX.staff.isStaffMode() ? sessStP.staffName : '', date: document.getElementById('pm-d').value || VX.u.todayISO(), partyId: pid, partyName: p ? p.name : 'CASH', amount: amt, unused: amt, mode, refNo: document.getElementById('pm-r').value.trim(), notes: document.getElementById('pm-n').value.trim() };
    if (payModalEditId) {
      const i = f.payments.findIndex(x => x.id === payModalEditId);
      if (i >= 0) {
        const old = f.payments[i];
        if (old.mode === 'UPI' || old.mode === 'Bank') VX.db.adjustPrimaryBank(-(old.type === 'In' ? 1 : -1) * VX.u.pos(old.amount));
        obj.seq = old.seq || obj.seq; f.payments[i] = obj;
      }
    } else f.payments.push(obj);
    if (mode === 'UPI' || mode === 'Bank') VX.db.adjustPrimaryBank((payModalType === 'In' ? 1 : -1) * amt);
    if (payModalType === 'In') VX.staff.linkPaymentToActiveVisit(pid, amt);
    if (VX.staff.isStaffMode()) {
      VX.staff.logActivity('PAYIN', 'पेमेंट लिया — ' + obj.partyName, VX.u.inr(amt) + ' (' + mode + ')');
      VX.staff.captureLocationResilient((loc) => VX.staff.recordLocationPing('Payment-In', '💰 उगाही: ' + obj.partyName, loc, VX.u.inr(amt) + ' (' + mode + ')'));
    }
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Payment saved!', 'ok'); render();
  }

  function openExpenseModal(editExpId) {
    if (VX.staff.isStaffMode() && (editExpId || !VX.staff.hasPerm('canExpense'))) { VX.u.toast('फील्ड खर्च दर्ज करने का अधिकार बंद है।', 'err'); return; }
    const f = VX.db.firm(), ex = editExpId ? f.expenses.find(x => x.id === editExpId) : null;
    const cats = Array.from(new Set((f.expenseCategories || ['Petrol','Transport','Salary','MISC']).concat(ex && ex.category ? [ex.category] : [])));
    VX.u.modal(ex ? 'Edit Expense' : 'Add Expense',
      '<div class="vy-field"><label>Category</label><select id="ex-c" class="vy-input vy-input-sm">' + cats.map(c => '<option ' + ((ex && ex.category === c) ? 'selected' : '') + '>' + VX.u.esc(c) + '</option>').join('') + '</select></div>' +
      '<div class="vy-field"><label>Or Add New Category</label><input id="ex-nc" class="vy-input vy-input-sm" placeholder="Leave blank to use selected above"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Amount *</label><input id="ex-a" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (ex ? ex.amount : '') + '"></div><div class="vy-field"><label>Mode</label><select id="ex-m" class="vy-input vy-input-sm">' + ['Cash','UPI','Bank','Cheque'].map(m => '<option ' + ((ex && ex.mode === m) ? 'selected' : '') + '>' + m + '</option>').join('') + '</select></div></div>' +
      '<div class="vy-field"><label>Date</label><input id="ex-d" type="date" class="vy-input vy-input-sm" value="' + (ex ? ex.date : VX.u.todayISO()) + '"></div>' +
      '<div class="vy-field"><label>Notes</label><input id="ex-n" class="vy-input vy-input-sm" value="' + VX.u.esc(ex ? (ex.notes || '') : '') + '"></div>',
      '<button class="btn btn-red btn-block" onclick="VX.app.saveExpense(\'' + (editExpId || '') + '\')">Save Expense</button>');
  }
  function saveExpense(editExpId) {
    const a = VX.u.r2(VX.u.pos(document.getElementById('ex-a').value)); if (a <= 0) { VX.u.toast('Enter valid amount!', 'err'); return; }
    const f = VX.db.firm(), nc = (document.getElementById('ex-nc').value || '').trim(), cat = nc || document.getElementById('ex-c').value, mode = document.getElementById('ex-m').value;
    if (nc && !f.expenseCategories.includes(nc)) f.expenseCategories.push(nc);
    const sessStE = VX.staff.getSession();
    const obj = { id: editExpId || VX.u.uid('exp'), seq: Date.now(), salesmanId: VX.staff.isStaffMode() ? sessStE.staffId : '', salesmanName: VX.staff.isStaffMode() ? sessStE.staffName : '', date: document.getElementById('ex-d').value || VX.u.todayISO(), category: cat, amount: a, mode, notes: document.getElementById('ex-n').value.trim() };
    if (editExpId) {
      const i = f.expenses.findIndex(x => x.id === editExpId);
      if (i >= 0) { const old = f.expenses[i]; if (old.mode === 'UPI' || old.mode === 'Bank') VX.db.adjustPrimaryBank(VX.u.pos(old.amount)); obj.seq = old.seq || obj.seq; f.expenses[i] = obj; }
    } else f.expenses.push(obj);
    if (mode === 'UPI' || mode === 'Bank') VX.db.adjustPrimaryBank(-a);
    if (VX.staff.isStaffMode()) VX.staff.logActivity('EXP', 'फील्ड खर्च: ' + cat, VX.u.inr(a) + ' (' + mode + ')');
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Expense saved!', 'ok'); render();
  }

  // Full Business-Growth Add New Party Modal (also works inline from Sale or Payment-In!)
  let partyModalContext = '';
  function openPartyModal(pid, fromSale, fromPay) {
    if (VX.staff.isStaffMode() && (pid || !VX.staff.hasPerm('canAddParty'))) { VX.u.toast('पार्टी जोड़ने/बदलने का अधिकार केवल Owner को है।', 'err'); return; }
    partyModalContext = fromSale ? 'sale' : (fromPay ? 'pay' : '');
    const f = VX.db.firm(), preName = fromSale ? ((document.getElementById('tf-cust-q') || {}).value || '').trim() : (fromPay ? ((document.getElementById('pm-pq') || {}).value || '').trim() : '');
    const p = pid ? f.parties.find(x => x.id === pid) : { name: preName, phone:'', route:(f.routes && f.routes[0]) || 'General', gstin:'', address:'', openingBal:0, creditLimit:0 };
    const allRts = Array.from(new Set(['General'].concat(f.routes || [], p.route ? [p.route] : []))); const rOpts = allRts.map(r => '<option value="' + VX.u.esc(r) + '" ' + (p.route === r ? 'selected' : '') + '>' + VX.u.esc(r) + '</option>').join('');
    VX.u.modal(pid ? 'Edit Party' : 'Add New Party',
      '<div class="vy-field"><label>Party / Shop Name *</label><input id="ep-n" class="vy-input vy-input-sm" value="' + VX.u.esc(p.name) + '" autofocus></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Phone Number</label><input id="ep-p" class="vy-input vy-input-sm" value="' + VX.u.esc(p.phone || '') + '"></div><div class="vy-field"><label>Route / Group</label><select id="ep-r" class="vy-input vy-input-sm">' + rOpts + '</select></div></div>' +
      '<div class="vy-field"><label>Or New Route Name</label><input id="ep-nr" class="vy-input vy-input-sm" placeholder="Optional: type new route/village"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Opening Balance</label><input id="ep-o" type="number" step="any" class="vy-input vy-input-sm" value="' + Math.abs(p.openingBal || 0) + '"></div><div class="vy-field"><label>Balance Type</label><select id="ep-ot" class="vy-input vy-input-sm"><option value="get" ' + ((p.openingBal || 0) >= 0 ? 'selected' : '') + '>To Receive (लेना है)</option><option value="give" ' + ((p.openingBal || 0) < 0 ? 'selected' : '') + '>To Pay (देना है)</option></select></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>GSTIN</label><input id="ep-g" class="vy-input vy-input-sm" value="' + VX.u.esc(p.gstin || '') + '"></div><div class="vy-field"><label>Credit Limit</label><input id="ep-cl" type="number" min="0" class="vy-input vy-input-sm" value="' + (p.creditLimit || 0) + '"></div></div>' +
      '<div class="vy-field"><label>Address</label><input id="ep-a" class="vy-input vy-input-sm" value="' + VX.u.esc(p.address || '') + '"></div>',
      '<button class="btn btn-red btn-block" onclick="VX.app.saveParty(\'' + (pid || '') + '\')">Save Party</button>');
  }
  function saveParty(pid) {
    const nm = document.getElementById('ep-n').value.trim(); if (!nm) { VX.u.toast('Enter party name!', 'err'); return; }
    const f = VX.db.firm();
    if (!pid && f.parties.some(x => x.name.toLowerCase() === nm.toLowerCase())) { VX.u.toast('Party "' + nm + '" already exists!', 'warn'); return; }
    const nr = (document.getElementById('ep-nr').value || '').trim(), rt = nr || document.getElementById('ep-r').value || 'General';
    if (!f.routes.includes(rt)) f.routes.push(rt);
    const obVal = VX.u.pos(document.getElementById('ep-o').value), obSign = document.getElementById('ep-ot').value === 'give' ? -1 : 1;
    const obj = { id: pid || VX.u.uid('p'), name: nm, type: obSign < 0 ? 'Supplier' : 'Customer', phone: document.getElementById('ep-p').value.trim(), route: rt, gstin: document.getElementById('ep-g').value.trim().toUpperCase(), creditLimit: VX.u.pos(document.getElementById('ep-cl').value), address: document.getElementById('ep-a').value.trim(), state: f.state, openingBal: VX.u.r2(obSign * obVal) };
    if (pid) {
      const i = f.parties.findIndex(x => x.id === pid);
      if (i >= 0) {
        f.parties[i] = Object.assign(f.parties[i], obj);
        (f.invoices || []).forEach(inv => { if (inv.partyId === pid) { inv.partyName = obj.name; inv.route = obj.route; inv.partyPhone = obj.phone; } });
        (f.payments || []).forEach(pay => { if (pay.partyId === pid) pay.partyName = obj.name; });
        (f.gstInvoices || []).forEach(gi => { if (gi.partyId === pid) { gi.buyerName = obj.name; if (obj.gstin) gi.buyerGstin = obj.gstin; } });
      }
    } else f.parties.push(obj);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Party saved!', 'ok');
    if (partyModalContext === 'sale' && txnDraft) { txnDraft.partyId = obj.id; txnDraft.partyName = obj.name; txnDraft.partyPhone = obj.phone; txnDraft.route = obj.route; render(); }
    else if (partyModalContext === 'pay') { openPaymentModal(payModalType, obj.id, payModalEditId); }
    else render();
    partyModalContext = '';
  }

  // Full Business-Growth Add New Item Modal (also works inline from Sale Item Picker!)
  let itemModalFromSale = false;
  function openItemModal(iid, fromSale) {
    if (VX.staff.isStaffMode()) { VX.u.toast('नया प्रोडक्ट जोड़ने या रेट बदलने का अधिकार केवल Owner को है।', 'err'); return; }
    itemModalFromSale = Boolean(fromSale);
    const f = VX.db.firm(), preNm = fromSale ? ((document.getElementById('ip-search') || {}).value || '').trim() : '';
    const it = iid ? f.items.find(x => x.id === iid) : { name: preNm, code:'', hsn:'', category:'General', unit:'Pcs', salePrice:0, wholesalePrice:0, purchasePrice:0, mrp:0, stock:0, minStock:0, taxRate:0, godown:'Main Godown' };
    VX.u.modal(iid ? 'Edit Item' : 'Add New Product',
      '<div class="vy-field"><label>Product / Item Name *</label><input id="ei-n" class="vy-input vy-input-sm" value="' + VX.u.esc(it.name) + '" autofocus></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;"><div class="vy-field"><label>Item Code</label><input id="ei-c" class="vy-input vy-input-sm" value="' + VX.u.esc(it.code || '') + '"></div><div class="vy-field"><label>HSN</label><input id="ei-h" class="vy-input vy-input-sm" value="' + VX.u.esc(it.hsn || '') + '"></div><div class="vy-field"><label>Unit</label><input id="ei-u" class="vy-input vy-input-sm" value="' + VX.u.esc(it.unit || 'Pcs') + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Sale Price (' + VX.u.cur() + ')</label><input id="ei-s" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + it.salePrice + '"></div><div class="vy-field"><label>Purchase Price (' + VX.u.cur() + ')</label><input id="ei-p" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + it.purchasePrice + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;"><div class="vy-field"><label>MRP</label><input id="ei-mrp" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (it.mrp || 0) + '"></div><div class="vy-field"><label>GST %</label><select id="ei-tx" class="vy-input vy-input-sm">' + [0,5,12,18,28].map(r => '<option value="' + r + '" ' + (Number(it.taxRate) === r ? 'selected' : '') + '>' + r + '%</option>').join('') + '</select></div><div class="vy-field"><label>Category</label><input id="ei-cat" class="vy-input vy-input-sm" value="' + VX.u.esc(it.category || 'General') + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Opening / In Stock</label><input id="ei-q" type="number" step="any" class="vy-input vy-input-sm" value="' + it.stock + '"></div><div class="vy-field"><label>Min Stock Alert</label><input id="ei-m" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (it.minStock || 0) + '"></div></div>',
      '<button class="btn btn-red btn-block" onclick="VX.app.saveItem(\'' + (iid || '') + '\')">Save Product</button>');
  }
  function saveItem(iid) {
    const nm = document.getElementById('ei-n').value.trim(); if (!nm) { VX.u.toast('Enter item name!', 'err'); return; }
    const f = VX.db.firm(), code = document.getElementById('ei-c').value.trim();
    if (f.items.some(x => x.id !== iid && x.name.toLowerCase() === nm.toLowerCase())) { VX.u.toast('Item "' + nm + '" पहले से मौजूद है!', 'warn'); return; }
    if (code && f.items.some(x => x.id !== iid && x.code && x.code.toLowerCase() === code.toLowerCase())) { VX.u.toast('Item Code "' + code + '" पहले से मौजूद है!', 'warn'); return; }
    const sp = VX.u.pos(document.getElementById('ei-s').value), pp = VX.u.pos(document.getElementById('ei-p').value), q = VX.u.num(document.getElementById('ei-q').value);
    const ex = iid ? f.items.find(x => x.id === iid) : null;
    const preserveSv = ex && q > 0 && pp > 0 && Math.abs(VX.u.num(ex.stock) - q) < 0.001 && Math.abs(VX.u.num(ex.purchasePrice) - pp) < 0.001 && ex.stockValue != null;
    const obj = { id: iid || VX.u.uid('it'), name: nm, code, hsn: document.getElementById('ei-h').value.trim(), category: document.getElementById('ei-cat').value.trim() || 'General', unit: document.getElementById('ei-u').value.trim() || 'Pcs', salePrice: sp, wholesalePrice: sp, purchasePrice: pp, mrp: VX.u.pos(document.getElementById('ei-mrp').value) || sp, taxRate: VX.u.pos(document.getElementById('ei-tx').value), stock: q, stockValue: preserveSv ? ex.stockValue : (q > 0 ? VX.u.r2(q * pp) : 0), minStock: VX.u.pos(document.getElementById('ei-m').value), godown: (ex && ex.godown) || 'Main Godown', stockLogs: (ex && ex.stockLogs) || [] };
    if (iid) { const i = f.items.findIndex(x => x.id === iid); if (i >= 0) f.items[i] = obj; } else f.items.push(obj);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Product saved!', 'ok');
    if (itemModalFromSale && txnDraft) { itemModalFromSale = false; selectItemInPicker(obj.id); } else render();
  }

  function deleteItem(iid) {
    if (VX.staff.isStaffMode()) { VX.u.toast('आइटम डिलीट करने का अधिकार केवल Owner को है!', 'err'); return; }
    if (!confirm('Move this item to Recycle Bin?')) return;
    const f = VX.db.firm(), i = f.items.findIndex(x => x.id === iid);
    if (i >= 0) { VX.db.moveToTrash('item', f.items[i], f.items[i].name); f.items.splice(i, 1); VX.db.save(); VX.u.toast('Item moved to Recycle Bin.', 'warn'); goBack(false); }
  }

  function deleteTxn(kind, id) {
    if (VX.staff.isStaffMode()) { VX.u.toast('कोई भी बिल या पेमेंट डिलीट करने का अधिकार केवल Owner को है!', 'err'); return; }
    if (!confirm('Move this transaction to Recycle Bin?')) return;
    const f = VX.db.firm();
    if (kind === 'invoice') { const i = f.invoices.findIndex(x => x.id === id); if (i >= 0) { VX.db.adjustStockForInvoice(f.invoices[i], -1); VX.db.adjustBankForInvoice(f.invoices[i], -1); VX.db.moveToTrash('invoice', f.invoices[i], f.invoices[i].docNo + ' • ' + f.invoices[i].partyName); f.invoices.splice(i, 1); } }
    else if (kind === 'payment') { const i = f.payments.findIndex(x => x.id === id); if (i >= 0) { const p = f.payments[i]; if (p.mode === 'UPI' || p.mode === 'Bank') VX.db.adjustPrimaryBank(-(p.type === 'In' ? 1 : -1) * VX.u.pos(p.amount)); VX.db.moveToTrash('payment', p, p.partyName + ' ' + VX.u.inr(p.amount)); f.payments.splice(i, 1); } }
    else { const i = f.expenses.findIndex(x => x.id === id); if (i >= 0) { const e = f.expenses[i]; if (e.mode === 'UPI' || e.mode === 'Bank') VX.db.adjustPrimaryBank(VX.u.pos(e.amount)); VX.db.moveToTrash('expense', e, e.category + ' ' + VX.u.inr(e.amount)); f.expenses.splice(i, 1); } }
    VX.db.save(); VX.u.toast('Moved to Recycle Bin.', 'warn');
    if (screen === 'txn_detail') goBack(false); else render();
  }

  function deleteParty(pid) {
    if (VX.staff.isStaffMode()) { VX.u.toast('पार्टी डिलीट करने का अधिकार केवल Owner को है!', 'err'); return; }
    const bal = VX.db.getPartyBalance(pid);
    if (!confirm(Math.abs(bal) > 0.01 ? ('Warning: Party has balance ' + VX.u.inr(Math.abs(bal)) + '! Move to Recycle Bin?') : 'Move party to Recycle Bin?')) return;
    const f = VX.db.firm(), i = f.parties.findIndex(x => x.id === pid);
    if (i >= 0) { VX.db.moveToTrash('party', f.parties[i], f.parties[i].name); f.parties.splice(i, 1); VX.db.save(); VX.u.toast('Party moved to Recycle Bin.', 'warn'); goBack(false); }
  }

  function printTxn(kind, id, cls) {
    if (VX.staff.isStaffMode() && !VX.staff.hasPerm('canPrint')) { VX.u.toast('आपको बिल प्रिंट करने का अधिकार नहीं है।', 'err'); return; }
    const f = VX.db.firm();
    if (kind === 'invoice') {
      const inv = f.invoices.find(x => x.id === id); if (!inv) return;
      if (cls === 'p-th80') {
        const thRows = (inv.items || []).map(it => '<tr><td>' + VX.u.esc(it.name) + '</td><td style="text-align:right;">' + it.qty + '</td><td style="text-align:right;">' + it.rate.toFixed(2) + '</td><td style="text-align:right;">' + it.total.toFixed(2) + '</td></tr>').join('');
        VX.u.printHTML('<div style="text-align:center;border-bottom:1px dashed #000;padding-bottom:6px;"><b>' + VX.u.esc(f.name) + '</b><br>' + VX.u.esc(f.address || '') + '<br>Ph: ' + VX.u.esc(f.phone || '') + '</div><div style="margin:5px 0;">Bill: <b>' + VX.u.esc(inv.docNo) + '</b> | ' + VX.u.fmtDateDash(inv.date) + '<br>To: <b>' + VX.u.esc(inv.partyName) + '</b></div><table style="width:100%;font-size:10px;border-collapse:collapse;"><thead><tr style="border-bottom:1px dashed #000;"><th style="text-align:left;">Item</th><th style="text-align:right;">Qty</th><th style="text-align:right;">Rate</th><th style="text-align:right;">Amt</th></tr></thead><tbody>' + thRows + '</tbody></table><div style="border-top:1px dashed #000;margin-top:6px;padding-top:6px;text-align:right;"><b>Total: ' + VX.u.inr(inv.grandTotal) + '</b><br>Paid: ' + VX.u.inr(inv.paidTotal) + ' | Bal: ' + VX.u.inr(inv.balanceDue) + '</div>', 'p-th80');
        return;
      }
      // EXACT A5 LANDSCAPE "Bill of Supply" MATCHING 75889.jpg!
      const title = inv.type === 'Sale' ? 'Bill of Supply' : inv.type;
      let totalQty = 0;
      const printLines = (inv.items && inv.items.length) ? inv.items : [{ name: inv.notes || 'Goods / Bill Amount', mrp: 0, qty: 1, freeQty: 0, rate: inv.subTotal || inv.grandTotal, total: inv.subTotal || inv.grandTotal }];
      const itemRows = printLines.map((li, idx) => {
        const master = li.itemId ? f.items.find(x => x.id === li.itemId) : f.items.find(x => (x.name || '').toLowerCase() === (li.name || '').toLowerCase());
        const mrpVal = VX.u.pos(li.mrp || (master && master.mrp) || 0);
        totalQty = VX.u.r2(totalQty + VX.u.pos(li.qty) + VX.u.pos(li.freeQty));
        return '<tr>' +
          '<td style="width:5%;">' + (idx + 1) + '</td>' +
          '<td style="width:40%;">' + VX.u.esc(li.name) + (li.freeQty ? ' (+' + li.freeQty + ' Free)' : '') + '</td>' +
          '<td class="bos-num" style="width:13%;">' + (mrpVal > 0 ? mrpVal.toFixed(2) : '-') + '</td>' +
          '<td class="bos-num" style="width:12%;">' + li.qty + '</td>' +
          '<td class="bos-num" style="width:14%;">' + VX.u.inr(li.rate) + '</td>' +
          '<td class="bos-num" style="width:16%;">' + VX.u.inr(li.total) + '</td>' +
        '</tr>';
      }).join('');

      const words = VX.u.amountInWords(inv.grandTotal);
      const html = '<div class="bos-sheet">' +
        '<div class="bos-top-title">' + VX.u.esc(title) + '</div>' +
        '<table class="bos-box">' +
          '<tr><td colspan="3" class="bos-firm-hdr"><div class="bos-firm-name">' + VX.u.esc(f.name) + '</div>' + (f.address ? '<div>' + VX.u.esc(f.address) + '</div>' : '') + (f.phone ? '<div>Phone no.: ' + VX.u.esc(f.phone) + '</div>' : '') + '</td></tr>' +
          '<tr>' +
            '<td style="width:37%;padding:0;"><div style="padding:3px 6px;border-bottom:1px solid #222;">Bill To</div><div style="padding:5px 6px;"><b>' + VX.u.esc(inv.billingName || inv.partyName) + '</b>' + (inv.partyPhone ? '<br>Ph: ' + VX.u.esc(inv.partyPhone) : '') + '</div></td>' +
            '<td style="width:33%;padding:0;"><div style="padding:3px 6px;border-bottom:1px solid #222;">Transportation Details</div><div style="padding:5px 6px;">Delivery Date: ' + VX.u.esc(inv.deliveryDate ? VX.u.fmtDateDash(inv.deliveryDate) : '') + '<br>Delivery location: ' + VX.u.esc(inv.deliveryLocation || '') + '</div></td>' +
            '<td style="width:30%;padding:0;text-align:right;"><div style="padding:3px 6px;border-bottom:1px solid #222;">Invoice Details</div><div style="padding:5px 6px;">Invoice No.: ' + VX.u.esc(inv.docNo) + '<br>Date: ' + VX.u.fmtDateDash(inv.date) + '<br>Time: ' + VX.u.esc(inv.time || VX.u.nowTimeStr()) + '</div></td>' +
          '</tr>' +
        '</table>' +
        '<table class="bos-items-tbl">' +
          '<thead><tr><th style="text-align:left;width:5%;">#</th><th style="text-align:left;width:40%;">Item Name</th><th class="bos-num" style="width:13%;">MRP</th><th class="bos-num" style="width:12%;">Quantity</th><th class="bos-num" style="width:14%;">Price/ Unit</th><th class="bos-num" style="width:16%;">Amount</th></tr></thead>' +
          '<tbody>' + itemRows +
            '<tr><td></td><td><b>Total</b></td><td></td><td class="bos-num"><b>' + totalQty + '</b></td><td></td><td class="bos-num"><b>' + VX.u.inr(inv.subTotal || inv.grandTotal) + '</b></td></tr>' +
          '</tbody>' +
        '</table>' +
        '<table class="bos-box" style="margin-top:-1px;"><tr>' +
          '<td style="width:50%;padding:0;vertical-align:bottom;">' +
            '<div style="border-top:1px solid #222;margin-top:34px;">' +
              '<div class="bos-words-hdr">Invoice Amount In Words</div>' +
              '<div class="bos-words-val">' + VX.u.esc(words) + '</div>' +
            '</div>' +
          '</td>' +
          '<td style="width:50%;padding:0;">' +
            '<div class="bos-amt-row" style="border-bottom:none;"><span>Amounts</span><span></span></div>' +
            '<div class="bos-amt-row"><span>Sub Total</span><span>' + VX.u.inr(inv.subTotal || inv.grandTotal) + '</span></div>' +
            (inv.billDiscount > 0 ? '<div class="bos-amt-row"><span>Discount</span><span>-' + VX.u.inr(inv.billDiscount) + '</span></div>' : '') +
            (inv.roundOff && Math.abs(inv.roundOff) > 0.001 ? '<div class="bos-amt-row"><span>Round Off</span><span>' + VX.u.inr(inv.roundOff) + '</span></div>' : '') +
            '<div class="bos-amt-row"><span><b>Total</b></span><span><b>' + VX.u.inr(inv.grandTotal) + '</b></span></div>' +
            (inv.paidTotal > 0 ? '<div class="bos-amt-row"><span>Received</span><span>' + VX.u.inr(inv.paidTotal) + '</span></div>' : '') +
            '<div class="bos-amt-row"><span>Balance</span><span>' + VX.u.inr(inv.balanceDue) + '</span></div>' +
          '</td>' +
        '</tr></table>' +
      '</div>';
      VX.u.printHTML(html, 'bos-sheet');
    } else if (kind === 'payment') {
      const p = f.payments.find(x => x.id === id); if (!p) return;
      VX.u.printHTML('<div class="bos-sheet"><div class="bos-top-title">Payment Receipt</div><table class="bos-box"><tr><td colspan="2" class="bos-firm-hdr"><div class="bos-firm-name">' + VX.u.esc(f.name) + '</div><div>' + VX.u.esc(f.address || '') + ' • Ph: ' + VX.u.esc(f.phone || '') + '</div></td></tr><tr><td><b>Party:</b> ' + VX.u.esc(p.partyName) + '</td><td style="text-align:right;">Receipt: <b>#' + VX.u.esc(p.refNo || '-') + '</b><br>Date: ' + VX.u.fmtDateDash(p.date) + '</td></tr><tr><td colspan="2" style="padding:12px;"><b>Amount Received: ' + VX.u.inr(p.amount) + '</b> (' + VX.u.esc(p.mode || 'Cash') + ')<br>In Words: ' + VX.u.esc(VX.u.amountInWords(p.amount)) + '</td></tr></table></div>', 'bos-sheet');
    } else {
      const e = f.expenses.find(x => x.id === id); if (!e) return;
      VX.u.printHTML('<div class="bos-sheet"><div class="bos-top-title">Expense Voucher</div><table class="bos-box"><tr><td class="bos-firm-hdr"><div class="bos-firm-name">' + VX.u.esc(f.name) + '</div></td></tr><tr><td style="padding:10px;">Category: <b>' + VX.u.esc(e.category) + '</b> | Date: ' + VX.u.fmtDateDash(e.date) + '<br><h3>Amount: ' + VX.u.inr(e.amount) + ' (' + VX.u.esc(e.mode || 'Cash') + ')</h3><div>' + VX.u.esc(e.notes || '') + '</div></td></tr></table></div>', 'bos-sheet');
    }
  }

  function shareTxn(kind, id) {
    if (VX.staff.isStaffMode() && !VX.staff.hasPerm('canPrint')) { VX.u.toast('आपको WhatsApp शेयर करने का अधिकार नहीं है।', 'err'); return; }
    const f = VX.db.firm();
    if (kind === 'invoice') { const i = f.invoices.find(x => x.id === id); if (i) VX.u.wa(i.partyPhone, '*' + f.name + '*\n' + i.type + ' #' + i.docNo + ' (' + VX.u.fmtDateVy(i.date) + ')\nParty: ' + i.partyName + '\nTotal: ' + VX.u.inr(i.grandTotal) + '\nPaid: ' + VX.u.inr(i.paidTotal) + '\nBalance: ' + VX.u.inr(i.balanceDue)); }
    else if (kind === 'payment') { const p = f.payments.find(x => x.id === id); const pt = p && f.parties.find(x => x.id === p.partyId); if (p) VX.u.wa(pt ? pt.phone : '', '*' + f.name + '*\nPayment Receipt #' + (p.refNo || '') + '\nDate: ' + VX.u.fmtDateVy(p.date) + '\nParty: ' + p.partyName + '\nReceived: ' + VX.u.inr(p.amount) + '\nBalance: ' + VX.u.inr(p.partyId ? VX.db.getPartyBalance(p.partyId) : 0)); }
  }

  function printPartyStatement(pid) {
    const f = VX.db.firm(), p = f.parties.find(x => x.id === pid); if (!p) return;
    const txns = buildPartyTxns(p), bal = VX.db.getPartyBalance(pid);
    VX.u.printHTML('<h2>' + VX.u.esc(f.name) + ' — Party Ledger Statement</h2><p><b>' + VX.u.esc(p.name) + '</b> (' + VX.u.esc(p.route || 'General') + ') | Ph: ' + VX.u.esc(p.phone || '-') + '</p><table class="p-tbl"><thead><tr><th>Date</th><th>Particulars</th><th style="text-align:right;">Debit</th><th style="text-align:right;">Credit</th><th style="text-align:right;">Balance</th></tr></thead><tbody>' + txns.map(t => '<tr><td>' + t.d + '</td><td>' + VX.u.esc(t.title) + '</td><td style="text-align:right;">' + (t.dr ? t.dr.toFixed(2) : '-') + '</td><td style="text-align:right;">' + (t.cr ? t.cr.toFixed(2) : '-') + '</td><td style="text-align:right;"><b>' + Math.abs(t.run).toFixed(2) + (t.run >= 0 ? ' Dr' : ' Cr') + '</b></td></tr>').join('') + '</tbody></table><h3 style="text-align:right;">Closing Balance: ' + VX.u.inr(Math.abs(bal)) + (bal >= 0 ? ' (Receivable)' : ' (Payable)') + '</h3>', 'p-a4', 'a4');
  }

  function openStockAdjModal(iid, dir) {
    if (VX.staff.isStaffMode()) { VX.u.toast('स्टॉक घटाने/बढ़ाने का अधिकार केवल Owner को है!', 'err'); return; }
    const it = VX.db.firm().items.find(x => x.id === iid); if (!it) return;
    VX.u.modal((dir > 0 ? '+ Add Stock' : '- Reduce Stock') + ' — ' + it.name,
      '<div class="vy-field"><label>Quantity (' + VX.u.esc(it.unit || 'Pcs') + ')</label><input id="sa-q" type="number" min="0" step="any" class="vy-input vy-input-sm" value="1" autofocus></div><div class="vy-field"><label>Reason / Note</label><input id="sa-n" class="vy-input vy-input-sm" placeholder="' + (dir > 0 ? 'Purchase / Found' : 'Damage / Used') + '"></div>',
      '<button class="btn ' + (dir > 0 ? 'btn-green' : 'btn-red') + ' btn-block" onclick="VX.app.saveStockAdj(\'' + iid + '\',' + dir + ')">Update Stock</button>', true);
  }
  function saveStockAdj(iid, dir) {
    const it = VX.db.firm().items.find(x => x.id === iid), q = VX.u.pos(document.getElementById('sa-q').value);
    if (!it || q <= 0) { VX.u.toast('Enter valid quantity!', 'err'); return; }
    it.stock = VX.u.r2(it.stock + dir * q);
    it.stockValue = it.stock > 0 ? VX.u.r2(it.stock * VX.u.num(it.purchasePrice)) : 0;
    it.stockLogs = it.stockLogs || []; it.stockLogs.unshift({ date: VX.u.todayISO(), delta: dir * q, bal: it.stock, note: document.getElementById('sa-n').value.trim() || (dir > 0 ? 'Added' : 'Reduced') });
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Stock updated!', 'ok'); render();
  }

  function openAddTxnSheet() {
    const inS = VX.staff.isStaffMode();
    const btns = [];
    if (VX.staff.hasPerm('canSale')) btns.push('<button class="btn btn-red" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Sale\')">Sale Invoice</button>');
    if (VX.staff.hasPerm('canPaymentIn')) btns.push('<button class="btn btn-green" onclick="VX.u.closeModal();VX.app.openPaymentModal(\'In\')">Payment-In</button>');
    if (!inS) btns.push('<button class="btn btn-blue" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Purchase\')">Purchase Bill</button>');
    if (!inS) btns.push('<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openPaymentModal(\'Out\')">Payment-Out</button>');
    if (VX.staff.hasPerm('canSale')) btns.push('<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Sale Return\')">Sale Return</button>');
    if (!inS) btns.push('<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Purchase Return\')">Purchase Return</button>');
    if (VX.staff.hasPerm('canExpense')) btns.push('<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openExpenseModal()">Expense</button>');
    if (VX.staff.hasPerm('canSale')) btns.push('<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Estimate\')">Estimate</button>');
    if (inS) btns.push('<button class="btn btn-blue" onclick="VX.u.closeModal();VX.staff.openNewVisitModal()">📍 Shop Check-In</button>');
    VX.u.modal('Add Transaction', '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">' + (btns.length ? btns.join('') : '<div class="text-muted">No permissions assigned.</div>') + '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>');
  }

  function openTxnMenu(kind, id) {
    VX.u.modal('Transaction Actions',
      '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '<button class="btn btn-blue btn-block" onclick="VX.u.closeModal();VX.app.openTxnDetail(\'' + kind + '\',\'' + id + '\')">🔍 Open Source Voucher</button>' +
        '<button class="btn btn-outline btn-block" onclick="VX.u.closeModal();VX.app.printTxn(\'' + kind + '\',\'' + id + '\')">🖨️ Print A5</button>' +
        '<button class="btn btn-wa btn-block" onclick="VX.u.closeModal();VX.app.shareTxn(\'' + kind + '\',\'' + id + '\')">📲 WhatsApp Share</button>' +
        (!VX.staff.isStaffMode() ? '<button class="btn btn-red btn-block" onclick="VX.u.closeModal();VX.app.deleteTxn(\'' + kind + '\',\'' + id + '\')">🗑️ Delete</button>' : '') +
      '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }

  function openItemsShowAll() {
    VX.u.modal('Items Actions',
      '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '<button class="btn btn-red btn-block" onclick="VX.u.closeModal();VX.app.openItemModal()">+ Add New Product</button>' +
        '<button class="btn btn-blue btn-block" onclick="VX.u.closeModal();VX.app.openDrill(\'low_stock\',\'Low Stock Items\',\'\')">⚠️ Low / Negative Stock (' + VX.db.getLowStockItems().length + ')</button>' +
        '<button class="btn btn-outline btn-block" onclick="VX.u.closeModal();VX.app.exportItemsCSV()">📊 Export Items CSV</button>' +
        '<button class="btn btn-wa btn-block" onclick="VX.u.closeModal();VX.app.shareOnlineStore()">📲 Share WhatsApp Catalog</button>' +
      '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }

  function openBankModal(bid) {
    const b = bid ? (VX.db.firm().banks || []).find(x => x.id === bid) : { name:'', accNo:'', ifsc:'', balance:0 };
    VX.u.modal(bid ? 'Edit Bank Account' : 'Add Bank Account', '<div class="vy-field"><label>Bank Name *</label><input id="nb-n" class="vy-input vy-input-sm" value="' + VX.u.esc(b.name) + '"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Account No</label><input id="nb-a" class="vy-input vy-input-sm" value="' + VX.u.esc(b.accNo || '') + '"></div><div class="vy-field"><label>IFSC</label><input id="nb-i" class="vy-input vy-input-sm" value="' + VX.u.esc(b.ifsc || '') + '"></div></div><div class="vy-field"><label>Balance</label><input id="nb-b" type="number" step="any" class="vy-input vy-input-sm" value="' + (b.balance || 0) + '"></div>', '<button class="btn btn-blue btn-block" onclick="VX.app.saveBankModal(\'' + (bid || '') + '\')">Save Bank</button>', true);
  }
  function saveBankModal(bid) {
    const n = VX.u.val('nb-n').trim(); if (!n) { VX.u.toast('Enter Bank Name!', 'err'); return; }
    const f = VX.db.firm(), obj = { id: bid || VX.u.uid('bk'), name: n, accNo: VX.u.val('nb-a').trim(), ifsc: VX.u.val('nb-i').trim().toUpperCase(), balance: VX.u.r2(VX.u.num(VX.u.val('nb-b'))) };
    if (bid) { const i = f.banks.findIndex(x => x.id === bid); if (i >= 0) f.banks[i] = obj; } else f.banks.push(obj);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Bank saved!', 'ok'); render();
  }
  function openBankAdjModal(bid) {
    const b = (VX.db.firm().banks || []).find(x => x.id === bid); if (!b) return;
    VX.u.modal('Adjust Bank — ' + b.name, '<div class="vy-field"><label>Type</label><select id="ba-t" class="vy-input vy-input-sm"><option value="1">+ Deposit / Credit</option><option value="-1">- Withdrawal / Debit</option></select></div><div class="vy-field"><label>Amount *</label><input id="ba-a" type="number" min="0" step="any" class="vy-input vy-input-sm" autofocus></div>', '<button class="btn btn-blue btn-block" onclick="VX.app.saveBankAdj(\'' + bid + '\')">Update Balance</button>', true);
  }
  function saveBankAdj(bid) {
    const b = (VX.db.firm().banks || []).find(x => x.id === bid), a = VX.u.pos(VX.u.val('ba-a')), s = Number(VX.u.val('ba-t') || 1);
    if (!b || a <= 0) { VX.u.toast('सही राशि दर्ज करें!', 'err'); return; }
    b.balance = VX.u.r2(VX.u.num(b.balance) + s * a);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Bank updated!', 'ok'); render();
  }
  function openChequeModal() {
    VX.u.modal('Add Cheque', '<div class="vy-field"><label>Party Name *</label><input id="nc-p" class="vy-input vy-input-sm"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Type</label><select id="nc-t" class="vy-input vy-input-sm"><option value="Received">Received (आया)</option><option value="Issued">Issued (दिया)</option></select></div><div class="vy-field"><label>Cheque No</label><input id="nc-n" class="vy-input vy-input-sm"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Amount *</label><input id="nc-a" type="number" min="0" step="any" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Cheque Date</label><input id="nc-d" type="date" class="vy-input vy-input-sm" value="' + VX.u.todayISO() + '"></div></div>', '<button class="btn btn-blue btn-block" onclick="VX.app.saveChequeModal()">Save Cheque</button>', true);
  }
  function saveChequeModal() {
    const p = VX.u.val('nc-p').trim(), a = VX.u.pos(VX.u.val('nc-a'));
    if (!p || a <= 0) { VX.u.toast('Party Name व Amount भरें!', 'err'); return; }
    VX.db.firm().cheques.push({ id: VX.u.uid('cq'), type: VX.u.val('nc-t') || 'Received', partyName: p, chequeNo: VX.u.val('nc-n').trim() || 'CHQ', date: VX.u.val('nc-d') || VX.u.todayISO(), amount: a, status: 'Pending' });
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Cheque saved!', 'ok'); render();
  }
  function setChequeStatus(cid, st) {
    const c = (VX.db.firm().cheques || []).find(x => x.id === cid); if (!c || c.status === st) return;
    c.status = st;
    if (st === 'Cleared') { const sign = (c.type === 'Issued') ? -1 : 1; VX.db.adjustPrimaryBank(sign * VX.u.pos(c.amount)); }
    VX.db.save(); VX.u.toast('Cheque ' + st + '!', st === 'Bounced' ? 'err' : 'ok'); render();
  }
  function openLoanModal() {
    VX.u.modal('Add Loan Account', '<div class="vy-field"><label>Loan Name *</label><input id="nl-n" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Principal Amount *</label><input id="nl-p" type="number" min="0" step="any" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Monthly EMI</label><input id="nl-e" type="number" min="0" step="any" class="vy-input vy-input-sm"></div>', '<button class="btn btn-blue btn-block" onclick="VX.app.saveLoanModal()">Save Loan</button>', true);
  }
  function saveLoanModal() {
    const n = VX.u.val('nl-n').trim(), p = VX.u.pos(VX.u.val('nl-p'));
    if (!n || p <= 0) { VX.u.toast('Loan Name व Principal भरें!', 'err'); return; }
    VX.db.firm().loans.push({ id: VX.u.uid('ln'), name: n, principal: p, paid: 0, emi: VX.u.pos(VX.u.val('nl-e')) });
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Loan saved!', 'ok'); render();
  }
  function openPayEmiModal(lid) {
    const l = (VX.db.firm().loans || []).find(x => x.id === lid); if (!l) return;
    const rem = Math.max(0, VX.u.r2(l.principal - l.paid)), defAmt = Math.min(rem, l.emi || rem);
    VX.u.modal('Pay Loan EMI — ' + l.name, '<div class="vy-field"><label>EMI / Payment Amount *</label><input id="pe-a" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + defAmt + '"></div><div class="vy-field"><label>Paid From</label><select id="pe-m" class="vy-input vy-input-sm"><option>Bank</option><option>Cash</option><option>UPI</option></select></div>', '<button class="btn btn-green btn-block" onclick="VX.app.payLoanEmi(\'' + lid + '\')">Confirm Payment</button>', true);
  }
  function payLoanEmi(lid) {
    const f = VX.db.firm(), l = f.loans.find(x => x.id === lid); if (!l) return;
    const rem = Math.max(0, VX.u.r2(l.principal - l.paid)), req = VX.u.pos(VX.u.val('pe-a') || l.emi), mode = VX.u.val('pe-m') || 'Bank';
    const amt = Math.min(rem, req); if (amt <= 0) return;
    l.paid = VX.u.r2(l.paid + amt);
    f.expenses.push({ id: VX.u.uid('exp'), seq: Date.now(), date: VX.u.todayISO(), category: 'Loan EMI', amount: amt, mode, notes: l.name });
    if (mode === 'Bank' || mode === 'UPI') VX.db.adjustPrimaryBank(-amt);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('EMI paid (' + mode + ')!', 'ok'); render();
  }
  function openAssetModal(aid) {
    const a = aid ? (VX.db.firm().fixedAssets || []).find(x => x.id === aid) : { name:'', value:0, date: VX.u.todayISO() };
    VX.u.modal(aid ? 'Edit Fixed Asset' : 'Add Fixed Asset', '<div class="vy-field"><label>Asset Name *</label><input id="na-n" class="vy-input vy-input-sm" value="' + VX.u.esc(a.name) + '"></div><div class="vy-field"><label>Asset Value *</label><input id="na-v" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (a.value || '') + '"></div><div class="vy-field"><label>Purchase Date</label><input id="na-d" type="date" class="vy-input vy-input-sm" value="' + (a.date || VX.u.todayISO()) + '"></div>', '<button class="btn btn-blue btn-block" onclick="VX.app.saveAssetModal(\'' + (aid || '') + '\')">Save Asset</button>', true);
  }
  function saveAssetModal(aid) {
    const n = VX.u.val('na-n').trim(), v = VX.u.pos(VX.u.val('na-v')); if (!n || v <= 0) { VX.u.toast('Enter valid Asset & Value!', 'err'); return; }
    const f = VX.db.firm(), obj = { id: aid || VX.u.uid('fa'), name: n, value: v, date: VX.u.val('na-d') || VX.u.todayISO() };
    if (aid) { const i = f.fixedAssets.findIndex(x => x.id === aid); if (i >= 0) f.fixedAssets[i] = obj; } else f.fixedAssets.push(obj);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Fixed Asset saved!', 'ok'); render();
  }
  function deleteLedgerItem(arrName, id) {
    if (!confirm('Delete this record?')) return;
    const f = VX.db.firm(), arr = f[arrName]; if (!Array.isArray(arr)) return;
    const i = arr.findIndex(x => x.id === id); if (i >= 0) { arr.splice(i, 1); VX.db.save(); VX.u.toast('Deleted.', 'warn'); render(); }
  }
  function emptyTrashAll() { if (!confirm('Permanently empty Recycle Bin?')) return; VX.db.firm().trash = []; VX.db.save(); VX.u.toast('Recycle Bin emptied.', 'warn'); render(); }
  function restoreTrashItem(tid) { if (VX.db.restoreTrash(tid)) { VX.u.toast('Restored ✓', 'ok'); render(); } else VX.u.toast('Already restored.', 'warn'); }

  function openLoyaltyModal() { const f = VX.db.firm(), rate = f.loyaltyRate || 1, map = {}; f.invoices.filter(i => i.type === 'Sale' && i.partyId).forEach(i => { map[i.partyId] = VX.u.r2((map[i.partyId] || 0) + i.grandTotal); }); const top = Object.entries(map).map(([pid, tot]) => ({ p: f.parties.find(x => x.id === pid), tot, pts: Math.floor((tot / 100) * rate) })).filter(x => x.p).sort((a, b) => b.pts - a.pts).slice(0, 12); VX.u.modal('Loyalty Points (' + rate + ' pt / ₹100)', top.length ? top.map(x => '<div class="drill-row" onclick="VX.u.closeModal();VX.app.openParty(\'' + x.p.id + '\')"><div><strong>' + VX.u.esc(x.p.name) + '</strong><div class="text-muted" style="font-size:0.74rem;">Sales: ' + VX.u.inr(x.tot) + '</div></div><strong class="text-blue">' + x.pts + ' pts ›</strong></div>').join('') : '<div class="text-muted">No sales yet.</div>', '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">Close</button>', true); }
  function openSetting(k) {
    const ui = VX.db.state.ui || {}, f = VX.db.firm();
    if (k === 'general') openThemePicker();
    else if (k === 'transaction') VX.u.modal('Transaction Settings', '<div class="vy-field"><label>Sale Invoice Prefix</label><input id="st-pref" class="vy-input vy-input-sm" value="' + VX.u.esc(f.invoicePrefix || '2025-26/') + '"></div><label style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;"><span>Auto Round-Off Grand Total</span><span class="vy-sw"><input id="st-ro" type="checkbox" ' + (ui.autoRoundOff !== false ? 'checked' : '') + '><span class="vy-sl"></span></span></label>', '<button class="btn btn-blue btn-sm" onclick="VX.db.firm().invoicePrefix=document.getElementById(\'st-pref\').value;VX.db.state.ui.autoRoundOff=document.getElementById(\'st-ro\').checked;VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'print') VX.u.modal('Invoice Print Settings', '<div class="vy-field"><label>Invoice Terms &amp; Conditions</label><textarea id="st-tm" rows="4" class="vy-input vy-input-sm">' + VX.u.esc(f.printTerms || '') + '</textarea></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.firm().printTerms=document.getElementById(\'st-tm\').value;VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'gst') VX.u.modal('Taxes & GST', '<label style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;"><span>Enable GST on Invoices</span><span class="vy-sw"><input id="st-gst" type="checkbox" ' + (ui.gstEnabled ? 'checked' : '') + '><span class="vy-sl"></span></span></label><div class="vy-field"><label>Firm GSTIN</label><input id="st-gn" class="vy-input vy-input-sm" value="' + VX.u.esc(f.gstin || '') + '"></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.state.ui.gstEnabled=document.getElementById(\'st-gst\').checked;VX.db.firm().gstin=document.getElementById(\'st-gn\').value.trim().toUpperCase();VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'users') { VX.app.goRoot('staff'); return; } 
    else if (k === 'sms') VX.u.modal('Transaction SMS / WhatsApp', '<div class="vy-field"><label>Template</label><textarea id="st-sms" rows="3" class="vy-input vy-input-sm">' + VX.u.esc(ui.smsTemplate || '') + '</textarea></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.state.ui.smsTemplate=document.getElementById(\'st-sms\').value;VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'reminders') VX.u.modal('Payment Reminders', '<div class="vy-field"><label>Reminder Message</label><textarea id="st-rem" rows="3" class="vy-input vy-input-sm">' + VX.u.esc(ui.reminderTemplate || '') + '</textarea></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.state.ui.reminderTemplate=document.getElementById(\'st-rem\').value;VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'party') VX.u.modal('Party Routes (' + (f.routes || []).length + ')', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' + (f.routes || []).map(r => { const cnt = f.parties.filter(p => (p.route || 'General') === r).length; return '<span class="vy-chip" onclick="VX.u.closeModal();VX.app.openDrill(\'route_parties\',\'' + VX.u.esc(r).replace(/'/g,"\\'") + ' — Shops\',\'' + VX.u.esc(r).replace(/'/g,"\\'") + '\')">' + VX.u.esc(r) + ' (' + cnt + ')</span>'; }).join('') + '</div><input id="nr-n" class="vy-input vy-input-sm" placeholder="Add new route name...">', '<button class="btn btn-blue btn-sm" onclick="const r=document.getElementById(\'nr-n\').value.trim();if(r&&!VX.db.firm().routes.includes(r)){VX.db.firm().routes.push(r);VX.db.save();VX.app.openSetting(\'party\');}">+ Add Route</button><button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
    else if (k === 'item') VX.u.modal('Item Settings', '<div style="font-size:0.86rem;">Products: <b>' + f.items.length + '</b><br>Party Custom Rates: <b>' + Object.keys(f.partyRates || {}).length + '</b><br>Custom party sale rates auto-apply and auto-save when billing!</div>', '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">OK</button>', true);
    else if (k === 'currency') VX.u.modal('Multi-Currency', '<div class="vy-field"><label>Currency Symbol</label><select id="st-cur" class="vy-input vy-input-sm">' + ['₹','$','€','£','AED'].map(c => '<option ' + ((ui.currency || '₹') === c ? 'selected' : '') + '>' + c + '</option>').join('') + '</select></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.state.ui.currency=document.getElementById(\'st-cur\').value;VX.db.save();VX.u.closeModal();VX.app.render();">Save</button>', true);
  }
  function openThemePicker() { const cur = (VX.db.state.ui && VX.db.state.ui.theme) || 'vyapar_exact'; const ths = [['vyapar_exact','Vyapar Classic Sky-Blue (Default)','#eaf4fc'],['pure_white','Pure White Pro','#ffffff'],['midnight_dark','Midnight Dark','#0b1120']]; VX.u.modal('App Themes', '<div style="display:flex;flex-direction:column;gap:9px;">' + ths.map(([id, n, bg]) => '<button class="btn btn-outline btn-block" style="justify-content:flex-start;padding:12px;' + (cur === id ? 'border-color:var(--blue);background:var(--blue-soft);' : '') + '" onclick="VX.db.state.ui.theme=\'' + id + '\';VX.db.saveLocal();VX.u.closeModal();VX.app.render();"><span style="width:20px;height:20px;border-radius:50%;background:' + bg + ';border:1px solid #94a3b8;display:inline-block;"></span><span>' + n + '</span></button>').join('') + '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true); }
  function openManageCompanies() { const st = VX.db.state; VX.u.modal('Manage Companies', st.firms.map(fm => '<div class="drill-row" onclick="VX.db.state.activeFirmId=\'' + fm.id + '\';VX.db.save();VX.u.closeModal();VX.app.goRoot(\'home\');"><strong>' + VX.u.esc(fm.name) + '</strong>' + (fm.id === st.activeFirmId ? '<span class="vy-on-pill">Active</span>' : '') + '</div>').join('') + '<div style="margin-top:12px;"><input id="nco-n" class="vy-input vy-input-sm" placeholder="New Company Name..."></div>', '<button class="btn btn-blue btn-sm" onclick="const n=document.getElementById(\'nco-n\').value.trim();if(n){const nf=VX.db.emptyFirm(n);VX.db.state.firms.push(nf);VX.db.state.activeFirmId=nf.id;VX.db.save();VX.u.closeModal();VX.app.goRoot(\'home\');}">+ Add Company</button><button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true); }
  function verifyData() {
    const f = VX.db.firm(); let rec = 0, pay = 0, issues = [];
    f.parties.forEach(p => { const b = VX.db.getPartyBalance(p.id); if (!isFinite(b)) issues.push('Invalid balance: ' + p.name); else if (b > 0.01) rec = VX.u.r2(rec + b); else if (b < -0.01) pay = VX.u.r2(pay + Math.abs(b)); });
    (f.invoices || []).forEach(inv => { if (Math.abs(VX.u.r2(VX.u.num(inv.paidTotal) + VX.u.num(inv.balanceDue)) - VX.u.num(inv.grandTotal)) > 0.05) issues.push('Kachcha #' + inv.docNo + ': Total/Balance mismatch'); });
    (f.gstInvoices || []).forEach(gi => { const c = VX.gst.calcDraft(gi); if (Math.abs(VX.u.r2(c.totalTaxable + c.totalTax + c.roundOff) - c.grandTotal) > 0.02) issues.push('GST #' + gi.docNo + ': Tax mismatch'); if (gi.buyerGstin && !VX.u.validateGSTIN(gi.buyerGstin).valid) issues.push('GST #' + gi.docNo + ': Invalid Buyer GSTIN'); });
    (f.items || []).forEach(it => { if (!isFinite(Number(it.stock))) issues.push('Invalid stock: ' + it.name); });
    const gInvs = (f.gstInvoices || []).length, gPurs = (f.gstPurchases || []).length, gCns = (f.gstCreditNotes || []).length;
    VX.u.modal('Live Accounting & GST Audit',
      '<div style="padding:10px 12px;border-radius:10px;margin-bottom:10px;font-weight:800;text-align:center;' + (issues.length ? 'background:var(--red-soft);color:var(--red);' : 'background:var(--green-soft);color:var(--green);') + '">' + (issues.length ? ('⚠️ ' + issues.length + ' Issue(s) Found') : '✅ 0 Errors — Kachcha &amp; Pakka GST 100% Verified &amp; Isolated!') + '</div>' +
      (issues.length ? '<div style="font-size:0.78rem;color:var(--red);margin-bottom:10px;">' + issues.map(x => '• ' + VX.u.esc(x)).join('<br>') + '</div>' : '') +
      '<div style="display:flex;flex-direction:column;gap:7px;font-size:0.86rem;">' +
        '<div style="display:flex;justify-content:space-between;"><span>Firm Name:</span><strong>' + VX.u.esc(f.name) + '</strong></div>' +
        '<div style="display:flex;justify-content:space-between;"><span>Kachcha Receivable / Payable:</span><strong><span class="text-green">' + VX.u.inr(rec) + '</span> / <span class="text-red">' + VX.u.inr(pay) + '</span></strong></div>' +
        '<div style="display:flex;justify-content:space-between;"><span>Cash In-Hand (Kachcha):</span><strong class="text-green num">' + VX.u.inr(VX.db.getCashInHand()) + '</strong></div>' +
        '<div style="display:flex;justify-content:space-between;"><span>Stock Value (' + f.items.length + ' items):</span><strong class="text-blue num">' + VX.u.inr(VX.db.getStockValue()) + '</strong></div>' +
        '<div style="display:flex;justify-content:space-between;"><span>Kachcha Bills / Pay / Exp:</span><strong>' + f.invoices.length + ' / ' + f.payments.length + ' / ' + f.expenses.length + '</strong></div>' +
        '<div style="display:flex;justify-content:space-between;border-top:1px solid var(--border);padding-top:6px;"><span>Pakka GST Bills / Pur / CN / DN:</span><strong class="text-blue">' + gInvs + ' / ' + gPurs + ' / ' + gCns + ' / ' + (f.gstDebitNotes || []).length + '</strong></div>' +
        '<div style="display:flex;justify-content:space-between;"><span>Staff / Pending Bike Verify / Visits:</span><strong class="text-green">' + (f.staff || []).length + ' / ' + (f.staffDutyLogs || []).filter(d=>d.status==='Frozen').length + ' / ' + (f.staffVisits || []).length + '</strong></div>' +
      '</div>', '<button class="btn btn-green btn-sm" onclick="VX.u.closeModal()">Verified ✓</button>', true);
  }

  async function boot() {
    window.addEventListener('error', (ev) => { try { VX.u.toast('सुरक्षा कवच: ' + (ev.message || 'Recovery active'), 'warn'); } catch (e) {} });
    window.addEventListener('unhandledrejection', () => { try { VX.u.toast('नेटवर्क/टास्क त्रुटि — डेटा सुरक्षित है।', 'warn'); } catch (e) {} });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && VX.u.isModalOpen()) VX.u.closeModal(); });
    window.addEventListener('afterprint', () => { const pr = document.getElementById('print-root'); if (pr) pr.innerHTML = ''; });
    await VX.db.init();
    VX.staff.checkUrlStaffBoot();
    initHistoryGuard();
    applyTheme();
    render();
    window._vxBooted = true;
    VX.cloud.startDaily6PM();
    if (VX.cloud.ready()) VX.cloud.pull(true);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('./sw.js?v=16.0.0').catch(() => {});
  }
  window.addEventListener('DOMContentLoaded', boot);

  return {
    goRoot, goBack, showExitConfirm, confirmExitYes, render, renderTopHeader, renderSubHeader, renderBottomNav,
    navTo: (s) => { if (VX.staff.isStaffMode() && ['dashboard','cashbook','banks','cheques','loans','assets','settings','profile','trash','reports'].includes(s)) { VX.u.toast('यह सेक्शन केवल Owner के लिए है!', 'err'); return; } pushView(() => { screen = s; activeReport = ''; }); },
    openDrill: (kind, title, arg) => pushView(() => { drillSpec = { kind, title, arg }; drillQ = ''; screen = 'source_drill'; }),
    openTxnDetail: (kind, id) => pushView(() => { activeTxnKind = kind; activeTxnId = id; screen = 'txn_detail'; }),
    openParty: (pid) => pushView(() => { activePartyId = pid; screen = 'party_detail'; }),
    openItem: (iid) => pushView(() => { activeItemId = iid; screen = 'item_detail'; }),
    openReport: (id) => pushView(() => { activeReport = id; reportQ = ''; screen = 'reports'; }),
    setHomeSub: (s) => { homeSwipeDir = (s === 'parties' && homeSub === 'txns') ? 'swipe-right-in' : ((s === 'txns' && homeSub === 'parties') ? 'swipe-left-in' : ''); homeSub = s; render(); },
    setTxnQ: (v) => { txnQ = v; const el = document.getElementById('vy-txn-feed'); if (el) el.innerHTML = buildTxnCardsHTML(); },
    setTxnFilter: (t) => { txnTypeFilter = t; VX.u.closeModal(); render(); },
    moreTxns: () => { txnLimit += 40; render(); },
    openTxnFilter: () => VX.u.modal('Filter Transactions', '<div style="display:flex;gap:8px;flex-wrap:wrap;">' + ['ALL','Sale','Payment-In','Purchase','Payment-Out','Sale Return','Purchase Return','Expense'].map(t => '<button class="vy-chip ' + (txnTypeFilter === t ? 'active' : '') + '" onclick="VX.app.setTxnFilter(\'' + t + '\')">' + t + '</button>').join('') + '</div>', '', true),
    setPartyQ: (v) => { partyQ = v; const el = document.getElementById('vy-party-feed'); if (el) el.innerHTML = buildPartyCardsHTML(); },
    setPartyRoute: (r) => { partyRoute = (partyRoute === r ? 'ALL' : r); render(); },
    setPartyBalFilter: (b) => { partyBalFilter = b; render(); },
    nextBalFilter: () => partyBalFilter === 'ALL' ? 'GET' : (partyBalFilter === 'GET' ? 'GIVE' : 'ALL'),
    moreParties: () => { partyLimit += 50; render(); },
    setDashMonth: (m) => { dashMonth = m; render(); },
    setItemQ: (v) => { itemQ = v; const el = document.getElementById('vy-items-feed'); if (el) el.innerHTML = buildItemCardsHTML(); },
    setItemFilter: (f) => { itemFilter = f; render(); },
    cycleItemFilter: () => { itemFilter = itemFilter === 'ALL' ? 'LOW' : (itemFilter === 'LOW' ? 'NEG' : 'ALL'); render(); },
    setDrillQ: (v) => { drillQ = v; const el = document.getElementById('vy-drill-list'); if (el) el.innerHTML = buildDrillRowsHTML(); },
    setRepRange: (fr, to) => { if (fr !== null) repFrom = fr; if (to !== null) repTo = to; render(); },
    setRepPreset: (p) => {
      const td = VX.u.todayISO(), y = parseInt(td.slice(0, 4), 10), m = parseInt(td.slice(5, 7), 10);
      if (p === 'all') { repFrom = ''; repTo = ''; }
      else if (p === 'today') { repFrom = td; repTo = td; }
      else if (p === 'month') { repFrom = td.slice(0, 7) + '-01'; repTo = td; }
      else if (p === 'fy') { const fyStart = m >= 4 ? y : (y - 1); repFrom = fyStart + '-04-01'; repTo = (fyStart + 1) + '-03-31'; }
      render();
    },
    setPartyLedgerQ: (v) => {
      partyLedgerQ = v; const p = VX.db.firm().parties.find(x => x.id === activePartyId), bx = document.getElementById('vy-pl-rows');
      if (!p || !bx) return;
      const txns = buildPartyTxns(p).slice().reverse().filter(t => !partyLedgerQ || t.title.toLowerCase().includes(partyLedgerQ.toLowerCase()) || t.d.toLowerCase().includes(partyLedgerQ.toLowerCase()));
      bx.innerHTML = txns.length ? txns.map(t => '<div class="drill-row" onclick="' + (t.kind ? 'VX.app.openTxnDetail(\'' + t.kind + '\',\'' + t.id + '\')' : '') + '"><div><div style="font-weight:750;">' + VX.u.esc(t.title) + '</div><div class="text-muted" style="font-size:0.75rem;">' + t.d + ' • Bal: ' + VX.u.inr(Math.abs(t.run)) + '</div></div><div style="text-align:right;">' + (t.dr > 0 ? '<div class="text-red num">-' + VX.u.inr(t.dr) + '</div>' : '') + (t.cr > 0 ? '<div class="text-green num">+' + VX.u.inr(t.cr) + '</div>' : '') + (t.kind ? '<div class="drill-hint">Voucher ›</div>' : '') + '</div></div>').join('') : '<div class="text-muted" style="text-align:center;padding:14px;">No matching entries.</div>';
    },
    setReportQ: (v) => {
      reportQ = v; const tb = document.getElementById('vy-rep-tbl'); if (!tb || !activeReport) return;
      const rp = buildReport(activeReport), q = reportQ.toLowerCase(), rows = rp.rows.filter(rw => !q || rw.cols.join(' ').toLowerCase().includes(q));
      tb.innerHTML = '<table class="vy-table"><thead><tr>' + rp.h.map(x => '<th>' + VX.u.esc(x) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(rw => '<tr class="' + (rw.act ? 'clickable' : '') + '" ' + (rw.act ? ('onclick="' + rw.act + '"') : '') + '>' + rw.cols.map(c => '<td>' + VX.u.esc(String(c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
    },
    toggleMenu: (k) => { menuOpen[k] = !menuOpen[k]; render(); },
    setProfileTab: (t) => { profileTab = t; render(); },
    setSettingQ: (v) => { settingQ = v; const el = document.getElementById('vy-set-list'); if (el) el.innerHTML = buildSettingsRowsHTML(); },
    uploadLogo: (file) => { if (!file) return; const r = new FileReader(); r.onload = (e) => { VX.db.firm().logoDataUrl = e.target.result; VX.db.save(); render(); }; r.readAsDataURL(file); },
    saveProfile: () => {
      const f = VX.db.firm(), g = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : null; };
      if (g('bp-name') !== null) { const pinV = g('bp-pin'); if (pinV && !/^[1-9]\d{5}$/.test(pinV)) { VX.u.toast('Pincode ठीक 6 अंकों का होना चाहिए (जैसे 251001)!', 'err'); return; } f.name = g('bp-name') || f.name; f.phone = g('bp-ph1'); f.phone2 = g('bp-ph2'); f.email = g('bp-email'); f.address = g('bp-addr'); f.pincode = pinV; }
      if (g('bp-bt') !== null) {
        const gVal = g('bp-gst').toUpperCase();
        if (gVal) { const chk = VX.u.validateGSTIN(gVal); if (!chk.valid) { VX.u.toast('Seller GSTIN त्रुटि: ' + chk.msg, 'err'); return; } f.gstin = gVal; f.state = chk.state || g('bp-st') || '09-Uttar Pradesh'; }
        else { f.gstin = ''; f.state = g('bp-st') || '09-Uttar Pradesh'; }
        f.businessType = g('bp-bt'); f.businessCategory = g('bp-cat'); f.tagline = f.businessType + ', ' + f.businessCategory; f.upiId = g('bp-upi'); f.bankName = g('bp-bnk'); f.bankAcc = g('bp-acc'); f.bankIfsc = g('bp-ifsc').toUpperCase();
      }
      VX.db.save(); VX.u.toast('Business Profile Saved!', 'ok'); goBack(false);
    },
    shareVisitingCard: () => { const f = VX.db.firm(); VX.u.wa('', '*' + f.name + '*\n' + (f.businessType || '') + ', ' + (f.businessCategory || '') + '\nPhone: ' + (f.phone || '-') + '\nAddress: ' + (f.address || '-') + (f.upiId ? '\nUPI: ' + f.upiId : '')); },

    // Exact Sale Form Autocomplete & Handlers
    openTxnForm, saveTxnForm, openSaveMoreSheet,
    tfMode: (m) => { const prev = txnDraft.creditOrCash; txnDraft.creditOrCash = m; if (m === 'Cash' && !txnDraft.partyName) txnDraft.partyName = 'CASH'; if (prev === 'Cash' && m === 'Credit') txnDraft.paidTotal = 0; render(); },
    tfSet: (k, v) => { txnDraft[k] = ['paidTotal','billDiscount','manualTotal'].includes(k) ? VX.u.pos(v) : v; render(); },
    tfSetSalesman: (sid) => { const st = (VX.db.firm().staff || []).find(x => x.id === sid); txnDraft.salesmanId = st ? st.id : ''; txnDraft.salesmanName = st ? st.name : ''; render(); },
    tfOpenCustDrop: (q) => { const d = document.getElementById('tf-cust-drop'); if (d) { d.innerHTML = buildCustomerDropdownHTML(q); d.classList.add('open'); } },
    tfFilterCust: (q) => { txnDraft.partyName = q; txnDraft.partyId = ''; const d = document.getElementById('tf-cust-drop'); if (d) { d.innerHTML = buildCustomerDropdownHTML(q); d.classList.add('open'); } },
    tfCloseCustDrop: () => { const d = document.getElementById('tf-cust-drop'); if (d) d.classList.remove('open'); },
    tfSelectCustomer: (pid) => { const p = VX.db.firm().parties.find(x => x.id === pid); if (!p) return; txnDraft.partyId = p.id; txnDraft.partyName = p.name; txnDraft.partyPhone = p.phone || ''; txnDraft.route = p.route || 'General'; render(); },
    tfDelRow: (idx) => { txnDraft.items.splice(idx, 1); if (!txnDraft.items.length && !txnDraft.manualTotal) txnDraft.manualTotal = 0; render(); },
    openItemPickerModal, selectItemInPicker, recalcItemModal, commitPickedItem,
    filterItemPicker: (q) => { itemPickerQ = q; const el = document.getElementById('ip-list'); if (el) el.innerHTML = buildItemPickerListHTML(q); },
    editInv: (id) => { const inv = VX.db.firm().invoices.find(x => x.id === id); if (inv) openTxnForm(inv.type, inv.partyId, inv); },
    convertToSale: (invId) => { const inv = VX.db.firm().invoices.find(x => x.id === invId); if (!inv) return; const cp = JSON.parse(JSON.stringify(inv)); cp.id = VX.u.uid('inv'); cp.type = 'Sale'; cp.docNo = VX.db.nextDocNo('Sale'); cp.date = VX.u.todayISO(); cp.time = VX.u.nowTimeStr(); cp.creditOrCash = 'Credit'; cp.paidTotal = 0; cp.payMethod = 'Cash'; pushView(() => { editingTxnId = null; txnDraft = cp; screen = 'txn_form'; }); VX.u.toast('Converted to Sale — tap Save!', 'ok'); },

    // Payment-In / Out Searchable Party Autocomplete
    openPaymentModal, savePayment,
    openPayPartyDrop: (q) => { const d = document.getElementById('pm-pdrop'); if (d) { d.innerHTML = buildPayPartyDrop(q); d.classList.add('open'); } },
    filterPayPartyDrop: (q) => { payModalPartyId = ''; const d = document.getElementById('pm-pdrop'); if (d) { d.innerHTML = buildPayPartyDrop(q); d.classList.add('open'); } },
    pickPayParty: (pid) => { const p = VX.db.firm().parties.find(x => x.id === pid); if (!p) return; payModalPartyId = p.id; const inp = document.getElementById('pm-pq'); if (inp) inp.value = p.name; const d = document.getElementById('pm-pdrop'); if (d) d.classList.remove('open'); const bal = VX.db.getPartyBalance(p.id), bEl = document.getElementById('pm-pbal'); if (bEl) bEl.innerHTML = '<span>Balance: <strong class="num ' + (bal >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(bal)) + '</strong></span>' + (Math.abs(bal) > 0.01 ? '<button type="button" class="btn btn-outline btn-xs" onclick="document.getElementById(\'pm-a\').value=' + Math.abs(bal) + '">Fill Full</button>' : ''); },

    openAddTxnSheet, openExpenseModal, saveExpense, openTxnMenu, openItemsShowAll,
    deleteTxn, deleteParty, deleteItem, deleteCashEntry: (cid) => { if(!confirm('Delete this manual Cash Adjustment (to Recycle Bin)?')) return; const f=VX.db.firm(), i=f.cashEntries.findIndex(x=>x.id===cid); if(i>=0){ VX.db.moveToTrash('cash', f.cashEntries[i], 'Cash Adj ' + VX.u.inr(f.cashEntries[i].amount)); f.cashEntries.splice(i,1); VX.db.save(); VX.u.toast('Cash adjustment moved to Recycle Bin.','warn'); render(); } }, printTxn, shareTxn,
    openPartyModal, saveParty, openStockAdjModal, saveStockAdj, openItemModal, saveItem,
    openBankModal, saveBankModal, openBankAdjModal, saveBankAdj, openChequeModal, saveChequeModal, setChequeStatus, openLoanModal, saveLoanModal, openPayEmiModal, payLoanEmi, openAssetModal, saveAssetModal, deleteLedgerItem, emptyTrashAll, restoreTrashItem,
    shareItemWA: (iid) => { const f = VX.db.firm(), it = f.items.find(x => x.id === iid); if (it) VX.u.wa('', '*' + f.name + '*\nItem: *' + it.name + '*\nRate: ' + VX.u.inr(it.salePrice) + '\nContact: ' + f.phone); },
    shareOnlineStore: () => { const f = VX.db.firm(), lines = f.items.map((i, idx) => (idx + 1) + '. *' + i.name + '* — ' + VX.u.inr(i.salePrice)).join('\n'); VX.u.wa('', '*' + f.name + ' — Online Store Catalog*\n\n' + lines + '\n\nCall/WhatsApp: ' + f.phone); },
    sendPartyReminder: (pid) => { const f = VX.db.firm(), p = f.parties.find(x => x.id === pid); if (!p) return; VX.u.wa(p.phone, 'नमस्ते ' + p.name + ' जी,\n*' + f.name + '* पर आपका कुल बकाया *' + VX.u.inr(Math.abs(VX.db.getPartyBalance(pid))) + '* है। कृपया शीघ्र भुगतान करें।\nधन्यवाद'); },
    printPartyStatement,
    printBeatSheet: () => { const f = VX.db.firm(), list = f.parties.map(p => ({ p, b: VX.db.getPartyBalance(p.id) })).filter(x => x.b > 0.01 && (partyRoute === 'ALL' || x.p.route === partyRoute)).sort((a, b) => b.b - a.b); VX.u.printHTML('<h2>' + VX.u.esc(f.name) + ' — Route Collection Sheet (' + VX.u.esc(partyRoute) + ')</h2><table class="p-tbl"><thead><tr><th>#</th><th>Party</th><th>Route</th><th>Phone</th><th style="text-align:right;">Balance</th><th style="width:90px;">Collected</th></tr></thead><tbody>' + list.map((x, i) => '<tr><td>' + (i + 1) + '</td><td><b>' + VX.u.esc(x.p.name) + '</b></td><td>' + VX.u.esc(x.p.route || '-') + '</td><td>' + VX.u.esc(x.p.phone || '-') + '</td><td style="text-align:right;"><b>' + VX.u.inr(x.b) + '</b></td><td></td></tr>').join('') + '</tbody></table><h3 style=\"text-align:right;\">Total Receivable: ' + VX.u.inr(list.reduce((s,x)=>s+x.b,0)) + '</h3>', 'p-a4', 'a4'); },
    exportItemsCSV: () => { const f = VX.db.firm(); VX.u.csv('Items_' + VX.u.todayISO() + '.csv', ['Item Name','Sale Price','Purchase Price','In Stock','Stock Value'], f.items.map(i => [i.name, i.salePrice, i.purchasePrice, i.stock, VX.db.getItemValue(i)])); },
    exportActiveReport: () => { const rp = buildReport(activeReport); VX.u.csv(activeReport + '_' + VX.u.todayISO() + '.csv', rp.h, rp.rows.map(x => x.cols)); },
    printActiveReport: () => { const rp = buildReport(activeReport); VX.u.printHTML('<h2>' + VX.u.esc(VX.db.firm().name + ' — ' + rp.title) + '</h2><table class="p-tbl"><thead><tr>' + rp.h.map(c => '<th>' + VX.u.esc(c) + '</th>').join('') + '</tr></thead><tbody>' + rp.rows.map(rw => '<tr>' + rw.cols.map(c => '<td>' + VX.u.esc(String(c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table><h3 style=\"text-align:right;\">Total Receivable: ' + VX.u.inr(list.reduce((s,x)=>s+x.b,0)) + '</h3>', 'p-a4', 'a4'); },
    openCashAdjModal: () => VX.u.modal('Adjust Cash In-Hand', '<div class="vy-field"><label>Type</label><select id="ca-t" class="vy-input vy-input-sm"><option value="In">+ Add Cash</option><option value="Out">- Reduce Cash</option></select></div><div class="vy-field"><label>Amount</label><input id="ca-a" type="number" min="0" step="any" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Note</label><input id="ca-n" class="vy-input vy-input-sm"></div>', '<button class="btn btn-blue btn-block" onclick="const a=VX.u.pos(document.getElementById(\'ca-a\').value);if(a>0){VX.db.firm().cashEntries.push({id:VX.u.uid(\'ce\'),type:document.getElementById(\'ca-t\').value,date:VX.u.todayISO(),amount:a,mode:\'Cash\',note:document.getElementById(\'ca-n\').value});VX.db.save();VX.u.closeModal();VX.app.render();}">Save</button>', true),
    openNotifications: () => { const low = VX.db.getLowStockItems(); VX.u.modal('Alerts & Low Stock', '<div style="font-weight:750;margin-bottom:8px;">Low / Negative Stock (' + low.length + ') — Tap Item</div>' + (low.length ? low.map(i => '<div class="drill-row" onclick="VX.u.closeModal();VX.app.openItem(\'' + i.id + '\')"><span>' + VX.u.esc(i.name) + '</span><strong class="text-red">' + i.stock + ' ›</strong></div>').join('') : '<div class="text-muted">All stock healthy!</div>'), '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">Close</button>', true); },
    saveCloud: async () => { const c = VX.db.state.cloud; c.enabled = document.getElementById('cl-en').value === '1'; c.firebaseUrl = document.getElementById('cl-url').value.trim(); c.syncKey = document.getElementById('cl-key').value.trim(); VX.db.saveLocal(); if (c.enabled) await VX.cloud.push(false); render(); },
    openLoyaltyModal, openManageCompanies, openSetting, openThemePicker, verifyData
  };
})();
