(function(){
  const STORAGE_KEY = "khetimarket_manipur_warm_v2";

  const CROPS = [
    { name:"Sirarakhong Hathei Chilli", nameMni:"ꯁꯤꯔꯥꯔꯥꯈꯣꯡ ꯍꯥꯊꯩ ꯃꯣꯔꯣꯛ", nameRom:"Sirarakhong Hathei Morok", tag:"GI • Ukhrul", emoji:"🌶️", cat:"Spices", origin:"Sirarakhong, Ukhrul", v:260, m:320, c:395, r:520, retailCity:"Imphal / Guwahati Retail", chg:11 },
    { name:"Chak-Hao Black Rice", nameMni:"ꯆꯛ-ꯍꯥꯎ ꯑꯃꯨꯕꯥ ꯆꯦꯡ", nameRom:"Chak-Hao Amuba Cheng", tag:"GI • Thoubal", emoji:"🍚", cat:"Grains", origin:"Wangjing, Thoubal", v:125, m:155, c:205, r:250, retailCity:"Imphal / Metro Organic Store", chg:8 },
    { name:"Kachai Lemon", nameMni:"ꯀꯆꯥꯏ ꯆꯝꯄ꯭ꯔꯥ", nameRom:"Kachai Champra", tag:"GI • Ukhrul", emoji:"🍋", cat:"Fruits", origin:"Kachai, Ukhrul", v:55, m:78, c:104, r:125, retailCity:"Imphal / Dimapur Retail", chg:6 },
    { name:"Tamenglong Orange", nameMni:"ꯇꯥꯃꯦꯡꯂꯣꯡ ꯀꯣꯝꯂꯥ", nameRom:"Tamenglong Komla", tag:"GI • Tamenglong", emoji:"🍊", cat:"Fruits", origin:"Tamenglong Hills", v:48, m:70, c:96, r:120, retailCity:"Imphal / Silchar Retail", chg:9 },
    { name:"Andro Kew Pineapple", nameMni:"ꯑꯟꯗ꯭ꯔꯣ ꯀꯤꯎ ꯀꯤꯍꯣꯝ", nameRom:"Andro Kew Kihom", tag:"Imphal East", emoji:"🍍", cat:"Fruits", origin:"Andro, Imphal East", v:28, m:42, c:60, r:75, retailCity:"Imphal / Guwahati Retail", chg:4 },
    { name:"Nadia Ginger", nameMni:"ꯅꯥꯗꯤꯌꯥ ꯁꯤꯡ", nameRom:"Nadia Sing", tag:"Senapati", emoji:"🫚", cat:"Spices", origin:"Maram, Senapati", v:68, m:92, c:118, r:148, retailCity:"Imphal / Siliguri Retail", chg:7 },
    { name:"U-Morok (King Chilli)", nameMni:"ꯎ-ꯃꯣꯔꯣꯛ", nameRom:"U-Morok", tag:"Bhut Jolokia", emoji:"🔥", cat:"Spices", origin:"Churachandpur", v:380, m:465, c:580, r:760, retailCity:"Imphal / Delhi Gourmet", chg:14 },
    { name:"Mao Heirloom Tomato", nameMni:"ꯃꯥꯎ ꯈꯥꯃꯦꯟ ꯑꯁꯤꯟꯕꯥ", nameRom:"Mao Khamen Asinba", tag:"Senapati", emoji:"🍅", cat:"Vegetables", origin:"Mao Gate, Senapati", v:24, m:35, c:48, r:64, retailCity:"Imphal / Kohima Retail", chg:5 },
    { name:"Black Turmeric (Yaimu)", nameMni:"ꯌꯥꯏꯃꯨ (ꯌꯥꯏꯉꯪ ꯑꯃꯨꯕꯥ)", nameRom:"Yaimu (Yaingang Amuba)", tag:"Chandel", emoji:"🟡", cat:"Spices", origin:"Chandel & Tengnoupal", v:115, m:148, c:192, r:260, retailCity:"Guwahati / Ayush Retail", chg:6 },
    { name:"Bishnupur Cabbage", nameMni:"ꯕꯤꯁ꯭ꯅꯨꯄꯨꯔ ꯀꯣꯕꯤ", nameRom:"Bishnupur Kobi", tag:"Bishnupur", emoji:"🥬", cat:"Vegetables", origin:"Moirang, Bishnupur", v:14, m:22, c:30, r:40, retailCity:"Imphal Bazar Retail", chg:-4 }
  ];

  const DISTRICTS = [
    "Imphal West","Imphal East","Thoubal","Bishnupur","Kakching",
    "Ukhrul","Senapati","Tamenglong","Churachandpur","Chandel",
    "Kangpokpi","Noney","Kamjong","Tengnoupal","Pherzawl","Jiribam","Other India"
  ];
  const DISTRICT_CORRIDOR = {
    "Senapati":"nh2_mao", "Kangpokpi":"nh2_mao",
    "Noney":"nh37_jiribam", "Jiribam":"nh37_jiribam",
    "Thoubal":"nh102_moreh", "Kakching":"nh102_moreh", "Tengnoupal":"nh102_moreh", "Imphal East":"nh102_moreh", "Chandel":"nh102_moreh",
    "Ukhrul":"nh202_ukhrul", "Kamjong":"nh202_ukhrul",
    "Bishnupur":"tiddim_ccpur", "Churachandpur":"tiddim_ccpur", "Pherzawl":"tiddim_ccpur",
    "Tamenglong":"tamenglong_link"
  };
  const HILL_DISTRICTS = new Set(["Ukhrul","Senapati","Tamenglong","Churachandpur","Chandel","Kangpokpi","Noney","Kamjong","Tengnoupal","Pherzawl"]);

  const BASE_CORRIDORS = [
    { id:"nh2_mao", name:"NH-2 Imphal – Mao – Kohima", terrain:"HILL", distKm:108, feederFee:1.6, scope:"Senapati • Kangpokpi", status:"OPEN", note:"Two-lane traffic smooth at Mao Gate", updated:"35m ago" },
    { id:"nh37_jiribam", name:"NH-37 Imphal – Jiribam – Silchar", terrain:"HILL", distKm:145, feederFee:2.2, scope:"Noney • Tamenglong • Jiribam", status:"SLOW", note:"Single-lane convoy near Noney bridge", updated:"1h ago" },
    { id:"nh102_moreh", name:"NH-102 Imphal – Thoubal – Moreh", terrain:"VALLEY", distKm:52, feederFee:0.0, scope:"Thoubal • Kakching • Tengnoupal", status:"OPEN", note:"Flat valley highway clear for 407 trucks", updated:"25m ago" },
    { id:"nh202_ukhrul", name:"NH-202 Imphal – Ukhrul – Jessami", terrain:"HILL", distKm:84, feederFee:1.9, scope:"Ukhrul • Kamjong", status:"SLOW", note:"Surface repairs near Litan; hill pickup advised", updated:"2h ago" },
    { id:"tiddim_ccpur", name:"Tiddim Rd (Imphal – Churachandpur)", terrain:"VALLEY", distKm:63, feederFee:0.4, scope:"Bishnupur • Churachandpur", status:"OPEN", note:"Smooth valley-to-foothill road", updated:"50m ago" },
    { id:"tamenglong_link", name:"Khongsang – Tamenglong Link Road", terrain:"HILL", distKm:135, feederFee:2.8, scope:"Tamenglong", status:"BLOCKED", note:"Hill landslide clearance underway", updated:"3h ago" }
  ];

  const SEED_LISTINGS = [
    { id:"s1", crop:"Sirarakhong Hathei Chilli", cropMni:"ꯁꯤꯔꯥꯔꯥꯈꯣꯡ ꯍꯥꯊꯩ ꯃꯣꯔꯣꯛ", cropRom:"Sirarakhong Hathei Morok", cat:"Spices", emoji:"🌶️", qty:180, price:265, village:"Sirarakhong", district:"Ukhrul", corridorId:"nh202_ukhrul", farmer:"Wungreingam A.", phone:"9862140210", notes:"Sun-dried GI-tagged Grade A whole pods.", verified:true, mine:false, sold:false },
    { id:"s2", crop:"Chak-Hao Black Rice", cropMni:"ꯆꯛ-ꯍꯥꯎ ꯑꯃꯨꯕꯥ ꯆꯦꯡ", cropRom:"Chak-Hao Amuba Cheng", cat:"Grains", emoji:"🍚", qty:600, price:128, village:"Wangjing", district:"Thoubal", corridorId:"nh102_moreh", farmer:"Thoiba Laishram", phone:"9612458890", notes:"Poireiton aromatic variety in 25 kg sacks.", verified:true, mine:false, sold:false },
    { id:"s3", crop:"Kachai Lemon", cropMni:"ꯀꯆꯥꯏ ꯆꯝꯄ꯭ꯔꯥ", cropRom:"Kachai Champra", cat:"Fruits", emoji:"🍋", qty:320, price:56, village:"Kachai", district:"Ukhrul", corridorId:"nh202_ukhrul", farmer:"Lungmila K.", phone:"9436081234", notes:"Fresh orchard harvest, high juice yield.", verified:true, mine:false, sold:false },
    { id:"s4", crop:"Tamenglong Orange", cropMni:"ꯇꯥꯃꯦꯡꯂꯣꯡ ꯀꯣꯝꯂꯥ", cropRom:"Tamenglong Komla", cat:"Fruits", emoji:"🍊", qty:450, price:48, village:"Dailong", district:"Tamenglong", corridorId:"tamenglong_link", farmer:"Gaikhonlung P.", phone:"9862994511", notes:"Pre-book harvest; dispatch on clearance.", verified:true, mine:false, sold:false },
    { id:"s5", crop:"Andro Kew Pineapple", cropMni:"ꯑꯟꯗ꯭ꯔꯣ ꯀꯤꯎ ꯀꯤꯍꯣꯝ", cropRom:"Andro Kew Kihom", cat:"Fruits", emoji:"🍍", qty:750, price:28, village:"Andro", district:"Imphal East", corridorId:"nh102_moreh", farmer:"Memcha Devi", phone:"9774123901", notes:"Sweet hill-slope Kew pineapples.", verified:true, mine:false, sold:false },
    { id:"s6", crop:"Nadia Ginger", cropMni:"ꯅꯥꯗꯤꯌꯥ ꯁꯤꯡ", cropRom:"Nadia Sing", cat:"Spices", emoji:"🫚", qty:500, price:70, village:"Maram", district:"Senapati", corridorId:"nh2_mao", farmer:"Daili Mao", phone:"9436201188", notes:"Washed mature rhizomes ready on NH-2.", verified:true, mine:false, sold:false },
    { id:"s7", crop:"Mao Heirloom Tomato", cropMni:"ꯃꯥꯎ ꯈꯥꯃꯦꯟ ꯑꯁꯤꯟꯕꯥ", cropRom:"Mao Khamen Asinba", cat:"Vegetables", emoji:"🍅", qty:400, price:24, village:"Songsong", district:"Senapati", corridorId:"nh2_mao", farmer:"Kaisii P.", phone:"9862503312", notes:"Crate-packed valley transport grade.", verified:false, mine:false, sold:false },
    { id:"s8", crop:"U-Morok (King Chilli)", cropMni:"ꯎ-ꯃꯣꯔꯣꯛ", cropRom:"U-Morok", cat:"Spices", emoji:"🔥", qty:95, price:385, village:"Tuibong", district:"Churachandpur", corridorId:"tiddim_ccpur", farmer:"Lianthang Z.", phone:"9612770044", notes:"Fresh red & smoked batches ready.", verified:true, mine:false, sold:false },
    { id:"s9", crop:"Bishnupur Cabbage", cropMni:"ꯕꯤꯁ꯭ꯅꯨꯄꯨꯔ ꯀꯣꯕꯤ", cropRom:"Bishnupur Kobi", cat:"Vegetables", emoji:"🥬", qty:650, price:14, village:"Moirang", district:"Bishnupur", corridorId:"tiddim_ccpur", farmer:"Biren Singh", phone:"9856112233", notes:"Harvested fresh along Tiddim Road.", verified:false, mine:false, sold:false }
  ];

  const ROAD_META = {
    OPEN:    { label:"Road open",    labelMni:"ꯂꯝꯕꯤ ꯍꯥꯡꯂꯤ",        labelRom:"Lambi hangli",        cls:"t-ok", ratePer100:1.8, spoil:3 },
    SLOW:    { label:"Road slow",    labelMni:"ꯂꯝꯕꯤ ꯇꯞꯅꯥ ꯆꯠꯂꯤ",   labelRom:"Lambi tapna chatli",  cls:"t-sl", ratePer100:3.6, spoil:11 },
    BLOCKED: { label:"Road blocked", labelMni:"ꯂꯝꯕꯤ ꯊꯤꯡꯂꯤ",       labelRom:"Lambi thingli",       cls:"t-bl", ratePer100:6.8, spoil:25 }
  };

  const ICONS = {
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    browse: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    calc: '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="8" x2="8.01" y1="10" y2="10"/><line x1="12" x2="12.01" y1="10" y2="10"/><line x1="16" x2="16.01" y1="10" y2="10"/><line x1="8" x2="8.01" y1="14" y2="14"/><line x1="12" x2="12.01" y1="14" y2="14"/><line x1="16" x2="16" y1="14" y2="18"/>',
    road: '<path d="M4 19 8 5"/><path d="M16 5l4 14"/><path d="M12 6v3"/><path d="M12 13v4"/>',
    edit: '<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    lang: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    sms: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    save: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'
  };

  function esc(str){
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function icon(name, cls){
    const p = ICONS[name] || "";
    return `<svg class="km-ico${cls ? " " + cls : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  const I18N = {
    EN: {
      nav_browse:"Browse", nav_prices:"Prices & Calc", nav_roads:"Roads & Guide", nav_sell:"Sell",
      hero_badge:"Manipur & India · Direct Farm Market · No Login",
      hero_h1:"See the real retail price. Keep more of every rupee.",
      hero_sub:"Compare village farmgate, Mandi modal price, and final shop retail price — with Manipur hill vs. valley transport costs, road blockages, Meiteilon support, and 1-tap WhatsApp deals.",
      search_ph:"Search Hathei chilli, Chak-Hao, Ukhrul, Thoubal…", search_btn:"Search",
      stat_batches_t:"Active batches", stat_batches_s:"Hill & valley districts",
      stat_share_t:"Avg. retail share", stat_share_s:"At farmgate vs. ~72% direct",
      stat_roads_t:"Highways open", stat_roads_s_pre:"blocked · affects spoilage",
      h_browse:"Fresh from farmers", wa_board_btn:"WhatsApp today’s prices",
      cat_All:"All", cat_Spices:"Spices", cat_Grains:"Grains", cat_Fruits:"Fruits", cat_Vegetables:"Vegetables",
      rf_ALL:"All Roads", rf_OPEN:"Road Open", rf_VERIFIED:"Verified", rf_MINE:"My Listings",
      sort_label:"Sort:", sort_featured:"Featured & Road Open", sort_price_asc:"Lowest ₹/kg", sort_qty_desc:"Largest Quantity",
      empty_list:"No produce found. Try clearing search or switching to All Roads.",
      verified:"Verified", yours:"Yours", sold:"Sold", reopen:"Re-open", del:"Delete", contact_btn:"Contact", wa_btn:"WhatsApp",
      hill_tag:"Hill", valley_tag:"Valley",
      h_prices:"Real retail prices & farmer’s share",
      th_crop:"Crop", th_village:"Farmgate", th_mandi:"Mandi modal", th_retail:"Final retail", th_share:"Farmer share", th_trend:"Trend",
      price_note:"Tap any row to inspect the farmer’s exact share of the shop retail price and load it into the transport calculator.",
      share_title:"Where does the final retail rupee go?",
      share_farm_lbl:"Farmer gets (farmgate)", share_mid_lbl:"Transport + Mandi + Spoilage", share_ret_lbl:"Retail & wholesaler markup",
      share_direct_note:"Selling direct to shops/hotels or grouped buyers lifts farmer share from",
      h_calc:"Hill vs. Valley transport & profit calculator",
      lbl_crop:"Crop", lbl_qty:"Quantity (kg)", lbl_corridor:"Manipur Highway Corridor (Hill / Valley)", lbl_road:"Road disruption & spoilage", lbl_veh:"Vehicle & terrain mode",
      road_opt_live:"Use Live Corridor Status", road_opt_open:"Clear highway (3% spoilage)", road_opt_slow:"Landslide / single-lane convoy (11% spoilage)", road_opt_blocked:"Bandh / road blocked detour (25% spoilage)",
      veh_1:"Bolero Pickup (Hill feeder + highway)", veh_2:"407 Mini Truck (Direct valley/highway)", veh_3:"Farmer Group Shared Truck (Lowest cost)",
      calc_est:"Net profit after transport & spoilage", wa_calc_btn:"WhatsApp", calc_save:"Save",
      best_market:"Best net route", more_than_farm:"more than farmgate sale", after_spoil:"After spoilage, fees & freight",
      farmgate:"Village farmgate", imphal_mandi:"Imphal / District Mandi", direct_retail:"Direct to retail shop", city_mandi:"Outside-state wholesale",
      gross:"Gross", transport:"Freight", spoilage:"Spoilage", mandi_fee:"Mandi fee",
      hv_title:"Hill vs. Valley cost gap on this route",
      hv_hill_tpl:"Hill feeder + steep terrain adds +{extra} ({total} total) vs. Imphal Valley route (~{base}). Shared 407 truck cuts freight ~38%.",
      hv_val_tpl:"Flat valley highway keeps freight low at {total} with minimal delay.",
      saved_empty:"Save a comparison above to keep your best mandi calculations.", saved_hdr:"Saved comparisons",
      h_roads:"Manipur hill & valley road disruptions",
      tr_ALL:"All Corridors", tr_HILL:"Hill Routes", tr_VALLEY:"Valley Routes",
      road_rep_title:"Report a road update", lbl_corridor_short:"Corridor", lbl_status:"Status",
      rs_open:"Open / Smooth traffic", rs_slow:"Slow / Single-lane convoy", rs_blocked:"Blocked / Landslide / Bandh",
      lbl_rnote:"Short note", rnote_ph:"e.g. Single-lane convoy near Noney bridge", road_btn:"Update road status", reset_roads:"Reset defaults", updated_msg:"Updated!",
      h_guide:"Plain guide: “Modal Price” & how a mandi works",
      modal_title:"What does “Modal Price” mean?",
      modal_body:"A mandi reports three prices every day: Minimum (lowest damaged/late lot), Maximum (top graded lot), and Modal (the single price at which most sacks actually sold).",
      modal_ex_title:"Example: 10 sacks of Hathei Chilli at Imphal Mandi",
      modal_min:"2 sacks @ ₹285 (Min)", modal_mod:"6 sacks @ ₹320 (Modal ✓)", modal_max:"2 sacks @ ₹355 (Max)",
      modal_why:"Always benchmark your deal against the Modal price (₹320/kg) — not a rare Max price or a lowball middleman offer.",
      mandi_how_t:"How a Manipur / Indian Mandi works in 4 steps",
      ms1_t:"Gate entry & grading", ms1_b:"Your sacks are weighed and separated by moisture, size, and grade before buyers inspect them.",
      ms2_t:"Open bidding / negotiation", ms2_b:"Commission agents (arhatiyas) and shop buyers bid per kg; the most repeated winning bid becomes today’s Modal Price.",
      ms3_t:"Mandi fees & unloading", ms3_b:"Expect ~2–4% for market fee, weighing, and hamali (loading). Confirm who pays before unloading.",
      ms4_t:"Why direct sales earn more", ms4_b:"Selling straight to hotels, retail shops, or grouped buyers skips 2 middleman markups and captures 60–75% of retail price.",
      h_tips:"Sell smarter: marketing tips",
      tip1_t:"Grade your produce", tip1_b:"Separate GI Grade-A Hathei chillies or Tamenglong oranges by size. Graded lots earn 15–25% more.",
      tip2_t:"Pack to protect", tip2_b:"Use ventilated plastic crates for Mao tomatoes and Andro pineapples instead of tight sacks to cut transit spoilage.",
      tip3_t:"Time your harvest", tip3_b:"Harvest early morning so loads cross NH-2, NH-37, or NH-202 before midday heat and reach Imphal mandis fresh.",
      tip4_t:"Sell in groups", tip4_b:"Pool Chak-Hao rice sacks or ginger bags with nearby farmers to fill a shared 407 truck and cut hill freight cost by 38%.",
      cta_h2:"Ready to sell direct?", cta_p:"List your Manipur or Indian farm batch below in under a minute — or send it straight to WhatsApp groups with zero data overhead.",
      form_title:"Post your harvest listing", lbl_ask:"Asking price per kg (₹)", lbl_village:"Village / Locality", lbl_district:"District", lbl_fcor:"Highway corridor",
      lbl_phone:"Phone / WhatsApp (optional)", lbl_notes:"Grade / packing notes (optional)",
      fv_ph:"e.g. Sirarakhong", fph_ph:"10-digit Indian mobile number", fnt_ph:"e.g. Sun-dried GI batch in 25 kg sacks",
      publish_btn:"Publish listing", wa_draft_btn:"Share draft on WhatsApp", published_msg:"Published! View on Browse →", my_posts_hdr:"Your posted harvests",
      err_qty:"Enter quantity between 1 and 100,000 kg.", err_price:"Enter valid price per kg (₹1 - ₹20,000).", err_village:"Enter your village or locality name.", err_phone:"Enter a valid 10-digit phone number or leave blank.",
      footer_txt:"Kangleipak Keithel Manipur & India · Works offline · Call · WhatsApp · SMS · EN / ꯃꯩꯇꯩ ꯃꯌꯦꯛ / Meiteilon",
      deal_qty:"Order quantity (kg)", deal_total:"Estimated order total", deal_wa:"WhatsApp", deal_call:"Call", deal_sms:"SMS",
      selected_badge:"Selected", best_badge:"Best"
    },
    MNI: {
      nav_browse:"ꯌꯦꯡꯕꯥ", nav_prices:"ꯃꯃꯜ ꯑꯃꯁꯨꯡ ꯄꯥꯕꯥ", nav_roads:"ꯂꯝꯕꯤ ꯑꯃꯁꯨꯡ ꯃꯟꯗꯤ", nav_sell:"ꯌꯣꯟꯕꯥ",
      hero_badge:"ꯃꯅꯤꯄꯨꯔ ꯑꯃꯁꯨꯡ ꯏꯟꯗꯤꯌꯥ · ꯂꯧꯃꯤꯒꯤ ꯀꯩꯊꯦꯜ · ꯂꯣꯒꯏꯟ ꯆꯪꯗꯦ",
      hero_h1:"ꯑꯁꯦꯡꯕꯥ ꯔꯤꯇꯦꯜ ꯃꯃꯜ ꯌꯦꯡꯕꯤꯌꯨ꯫ ꯂꯨꯄꯥ ꯈꯨꯗꯤꯡꯒꯤ ꯍꯦꯟꯅꯥ ꯁꯦꯟꯗꯣꯡ ꯐꯪꯕꯤꯌꯨ꯫",
      hero_sub:"ꯈꯨꯡꯒꯪꯒꯤ ꯃꯃꯜ, ꯃꯟꯗꯤ ꯃꯣꯗꯦꯜ ꯃꯃꯜ ꯑꯃꯁꯨꯡ ꯗꯨꯀꯥꯟꯒꯤ ꯔꯤꯇꯦꯜ ꯃꯃꯜ ꯆꯥꯡꯗꯝꯅꯕꯤꯌꯨ — ꯆꯤꯡ ꯑꯃꯁꯨꯡ ꯇꯝꯒꯤ ꯒꯥꯔꯤ ꯚꯥꯔꯥ, ꯂꯝꯕꯤ ꯊꯤꯡꯕꯥ, ꯃꯩꯇꯩꯂꯣꯟ ꯑꯃꯁꯨꯡ WhatsApp ꯒꯥ ꯂꯣꯏꯅꯅꯥ꯫",
      search_ph:"ꯍꯥꯊꯩ ꯃꯣꯔꯣꯛ, ꯆꯛ-ꯍꯥꯎ, ꯎꯈ꯭ꯔꯨꯜ, ꯊꯧꯕꯥꯜ ꯊꯤꯌꯨ…", search_btn:"ꯊꯤꯌꯨ",
      stat_batches_t:"ꯂꯩꯔꯤꯕꯥ ꯕꯦꯠꯆꯁꯤꯡ", stat_batches_s:"ꯆꯤꯡ ꯑꯃꯁꯨꯡ ꯇꯝꯒꯤ ꯖꯤꯂꯥꯁꯤꯡ",
      stat_share_t:"ꯂꯧꯃꯤꯒꯤ ꯁꯔꯨꯛ", stat_share_s:"ꯈꯨꯡꯒꯪꯗꯥ ~50% · ꯍꯛꯊꯦꯡꯅꯅꯥ ~72%",
      stat_roads_t:"ꯍꯥꯏꯋꯦ ꯍꯥꯡꯂꯤ", stat_roads_s_pre:"ꯊꯤꯡꯂꯤ · ꯃꯥꯡ-ꯇꯥꯛꯄꯥ ꯍꯦꯟꯒꯠꯍꯜꯂꯤ",
      h_browse:"ꯂꯧꯃꯤꯁꯤꯡꯗꯒꯤ ꯑꯅꯧꯕꯥ ꯄꯣꯠ-ꯆꯩ", wa_board_btn:"ꯉꯁꯤꯒꯤ ꯃꯃꯜ WhatsApp ꯇꯧꯕꯥ",
      cat_All:"ꯄꯨꯝꯅꯃꯛ", cat_Spices:"ꯃꯁꯂꯥ", cat_Grains:"ꯆꯦꯡ-ꯍꯋꯥꯏ", cat_Fruits:"ꯎꯍꯩ-ꯋꯥꯍꯩ", cat_Vegetables:"ꯃꯅꯥ-ꯃꯁꯤꯡ",
      rf_ALL:"ꯂꯝꯕꯤ ꯄꯨꯝꯅꯃꯛ", rf_OPEN:"ꯂꯝꯕꯤ ꯍꯥꯡꯂꯤ", rf_VERIFIED:"ꯆꯨꯝꯕꯥ ꯁꯣꯏꯗꯅꯥ", rf_MINE:"ꯑꯩꯒꯤ ꯂꯤꯁ꯭ꯠ",
      sort_label:"ꯁꯦꯝꯗꯣꯛꯄꯥ:", sort_featured:"ꯃꯔꯨꯑꯣꯏꯕꯥ ꯑꯃꯁꯨꯡ ꯂꯝꯕꯤ ꯍꯥꯡꯕꯥ", sort_price_asc:"₹/kg ꯈ꯭ꯋꯥꯏꯗꯒꯤ ꯅꯦꯝꯕꯥ", sort_qty_desc:"ꯈ꯭ꯋꯥꯏꯗꯒꯤ ꯌꯥꯝꯕꯥ",
      empty_list:"ꯃꯍꯩ-ꯃꯔꯣꯡ ꯐꯪꯗꯦ꯫ ꯊꯤꯕꯥ ꯃꯌꯦꯛ ꯂꯧꯊꯣꯛꯄꯤꯌꯨ ꯅꯠꯇ꯭ꯔꯒꯥ 'ꯂꯝꯕꯤ ꯄꯨꯝꯅꯃꯛ' ꯈꯟꯕꯤꯌꯨ꯫",
      verified:"ꯆꯨꯝꯕꯥ ꯁꯣꯏꯗꯅꯥ", yours:"ꯅꯍꯥꯛꯀꯤ", sold:"ꯌꯣꯟꯈ꯭ꯔꯦ", reopen:"ꯑꯃꯨꯛ ꯍꯥꯡꯗꯣꯛꯄꯥ", del:"ꯂꯧꯊꯣꯛꯄꯥ", contact_btn:"ꯄꯥꯎ ꯐꯥꯎꯕꯥ", wa_btn:"WhatsApp",
      hill_tag:"ꯆꯤꯡ", valley_tag:"ꯇꯝ",
      h_prices:"ꯑꯁꯦꯡꯕꯥ ꯔꯤꯇꯦꯜ ꯃꯃꯜ ꯑꯃꯁꯨꯡ ꯂꯧꯃꯤꯒꯤ ꯁꯔꯨꯛ",
      th_crop:"ꯃꯍꯩ-ꯃꯔꯣꯡ", th_village:"ꯈꯨꯡꯒꯪ", th_mandi:"ꯃꯟꯗꯤ ꯃꯣꯗꯦꯜ", th_retail:"ꯔꯤꯇꯦꯜ ꯃꯃꯜ", th_share:"ꯂꯧꯃꯤꯒꯤ ꯁꯔꯨꯛ", th_trend:"ꯆꯠꯅꯕꯤ",
      price_note:"ꯔꯤꯇꯦꯜ ꯃꯃꯜꯗꯒꯤ ꯂꯧꯃꯤꯅꯥ ꯀꯌꯥ ꯐꯪꯕꯒꯦ ꯌꯦꯡꯅꯕꯥ ꯑꯃꯁꯨꯡ ꯒꯥꯔꯤ ꯚꯥꯔꯥ ꯄꯥꯅꯕꯥ ꯄꯔꯤꯡ ꯑꯃꯗꯥ ꯅꯝꯕꯤꯌꯨ꯫",
      share_title:"ꯔꯤꯇꯦꯜ ꯃꯃꯜꯒꯤ ꯂꯨꯄꯥ ꯀꯗꯥꯏꯗꯥ ꯆꯠꯂꯤ?",
      share_farm_lbl:"ꯂꯧꯃꯤꯅꯥ ꯐꯪꯕꯥ (ꯈꯨꯡꯒꯪ)", share_mid_lbl:"ꯒꯥꯔꯤ ꯚꯥꯔꯥ + ꯃꯟꯗꯤ + ꯃꯥꯡꯕꯥ", share_ret_lbl:"ꯔꯤꯇꯦꯜ ꯑꯃꯁꯨꯡ ꯃꯌꯥꯏ ꯆꯜꯂꯤꯕꯥ",
      share_direct_note:"ꯗꯨꯀꯥꯟ ꯅꯠꯇ꯭ꯔꯒꯥ ꯍꯣꯇꯦꯜꯗꯥ ꯍꯛꯊꯦꯡꯅꯅꯥ ꯌꯣꯟꯕꯗꯥ ꯂꯧꯃꯤꯒꯤ ꯁꯔꯨꯛ ꯍꯦꯟꯒꯠꯂꯤ:",
      h_calc:"ꯆꯤꯡ ꯑꯃꯁꯨꯡ ꯇꯝꯒꯤ ꯒꯥꯔꯤ ꯚꯥꯔꯥ ꯑꯃꯁꯨꯡ ꯁꯦꯟꯗꯣꯡ ꯄꯥꯕꯥ",
      lbl_crop:"ꯃꯍꯩ-ꯃꯔꯣꯡ", lbl_qty:"ꯑꯔꯨꯝꯕꯥ (kg)", lbl_corridor:"ꯃꯅꯤꯄꯨꯔ ꯍꯥꯏꯋꯦ ꯂꯝꯕꯤ (ꯆꯤꯡ / ꯇꯝ)", lbl_road:"ꯂꯝꯕꯤ ꯊꯤꯡꯕꯥ ꯑꯃꯁꯨꯡ ꯃꯥꯡ-ꯇꯥꯛꯄꯥ", lbl_veh:"ꯒꯥꯔꯤ ꯃꯈꯜ",
      road_opt_live:"ꯍꯧꯖꯤꯛꯀꯤ ꯂꯝꯕꯤ ꯐꯤꯚꯝ ꯁꯤꯖꯤꯟꯅꯕꯥ", road_opt_open:"ꯂꯝꯕꯤ ꯍꯥꯡꯂꯤ (3% ꯃꯥꯡꯕꯥ)", road_opt_slow:"ꯆꯤꯡ ꯈꯣꯡꯕꯥ / ꯂꯦꯟ ꯑꯃꯥ (11% ꯃꯥꯡꯕꯥ)", road_opt_blocked:"ꯕꯟꯙ / ꯂꯝꯕꯤ ꯊꯤꯡꯕꯥ (25% ꯃꯥꯡꯕꯥ)",
      veh_1:"ꯕꯣꯂꯦꯔꯣ ꯄꯤꯛꯑꯞ (ꯆꯤꯡ + ꯍꯥꯏꯋꯦ)", veh_2:"407 ꯃꯤꯅꯤ ꯇ꯭ꯔꯛ (ꯇꯝ/ꯍꯥꯏꯋꯦ)", veh_3:"ꯂꯧꯃꯤ ꯀꯥꯡꯕꯨ ꯄꯨꯟꯅꯥ ꯄꯨꯕꯥ",
      calc_est:"ꯒꯥꯔꯤ ꯚꯥꯔꯥ ꯀꯛꯂꯕꯥ ꯃꯇꯨꯡꯒꯤ ꯁꯦꯟꯗꯣꯡ", wa_calc_btn:"WhatsApp", calc_save:"ꯁꯦꯚ",
      best_market:"ꯈ꯭ꯋꯥꯏꯗꯒꯤ ꯐꯕꯥ ꯂꯝꯕꯤ", more_than_farm:"ꯈꯨꯡꯒꯪ ꯃꯃꯜꯗꯒꯤ ꯍꯦꯟꯅꯥ", after_spoil:"ꯃꯥꯡꯕꯥ, ꯐꯤꯁ ꯑꯃꯁꯨꯡ ꯒꯥꯔꯤ ꯚꯥꯔꯥ ꯀꯛꯂꯕꯥ ꯃꯇꯨꯡꯗꯥ",
      farmgate:"ꯈꯨꯡꯒꯪꯒꯤ ꯂꯧꯕꯨꯛ ꯃꯃꯜ", imphal_mandi:"ꯏꯝꯐꯥꯜ / ꯖꯤꯂꯥ ꯃꯟꯗꯤ", direct_retail:"ꯗꯨꯀꯥꯟꯗꯥ ꯍꯛꯊꯦꯡꯅꯅꯥ", city_mandi:"ꯃꯄꯥꯟ ꯔꯥꯖ꯭ꯌ ꯀꯩꯊꯦꯜ",
      gross:"ꯑꯄꯨꯟꯕꯥ", transport:"ꯒꯥꯔꯤ ꯚꯥꯔꯥ", spoilage:"ꯃꯥꯡ-ꯇꯥꯛꯄꯥ", mandi_fee:"ꯃꯟꯗꯤ ꯐꯤꯁ",
      hv_title:"ꯂꯝꯕꯤ ꯑꯁꯤꯗꯥ ꯆꯤꯡ ꯑꯃꯁꯨꯡ ꯇꯝꯒꯤ ꯚꯥꯔꯥ ꯈꯦꯠꯅꯕꯥ",
      hv_hill_tpl:"ꯆꯤꯡꯒꯤ ꯂꯝꯕꯤꯅꯥ +{extra} (ꯑꯄꯨꯟꯕꯥ {total}) ꯍꯦꯟꯅꯥ ꯆꯪꯏ, ꯏꯝꯐꯥꯜ ꯇꯝꯒꯤ ꯂꯝꯕꯤ (~{base}) ꯗꯒꯤ꯫ 407 ꯇ꯭ꯔꯛ ꯄꯨꯟꯅꯥ ꯄꯨꯕꯗꯥ ~38% ꯍꯟꯊꯩ꯫",
      hv_val_tpl:"ꯇꯝꯒꯤ ꯂꯝꯕꯤ ꯑꯁꯤꯗꯥ ꯒꯥꯔꯤ ꯚꯥꯔꯥ {total} ꯈꯛꯇꯃꯛ ꯆꯪꯏ꯫",
      saved_empty:"ꯃꯊꯛꯇꯥ ꯁꯦꯚ ꯇꯧꯕꯤꯌꯨ꯫", saved_hdr:"ꯁꯦꯚ ꯇꯧꯔꯕꯥ ꯃꯥꯟꯅꯕꯥꯁꯤꯡ",
      h_roads:"ꯃꯅꯤꯄꯨꯔ ꯆꯤꯡ ꯑꯃꯁꯨꯡ ꯇꯝꯒꯤ ꯂꯝꯕꯤ ꯐꯤꯚꯝ",
      tr_ALL:"ꯂꯝꯕꯤ ꯄꯨꯝꯅꯃꯛ", tr_HILL:"ꯆꯤꯡꯒꯤ ꯂꯝꯕꯤ", tr_VALLEY:"ꯇꯝꯒꯤ ꯂꯝꯕꯤ",
      road_rep_title:"ꯂꯝꯕꯤꯒꯤ ꯐꯤꯚꯝ ꯈꯪꯍꯟꯕꯤꯌꯨ", lbl_corridor_short:"ꯍꯥꯏꯋꯦ ꯂꯝꯕꯤ", lbl_status:"ꯐꯤꯚꯝ",
      rs_open:"ꯂꯝꯕꯤ ꯍꯥꯡꯂꯤ / ꯅꯤꯡꯊꯤꯅꯥ ꯆꯠꯂꯤ", rs_slow:"ꯇꯞꯅꯥ ꯆꯠꯂꯤ / ꯂꯦꯟ ꯑꯃꯈꯛꯇꯥ", rs_blocked:"ꯂꯝꯕꯤ ꯊꯤꯡꯂꯤ / ꯆꯤꯡ ꯈꯣꯡꯕꯥ / ꯕꯟꯙ",
      lbl_rnote:"ꯑꯇꯦꯟꯕꯥ ꯋꯥꯔꯣꯜ", rnote_ph:"ꯈꯨꯗꯝ: ꯅꯣꯅꯦ ꯊꯣꯡ ꯃꯅꯥꯛꯇꯥ ꯒꯥꯔꯤ ꯇꯞꯅꯥ ꯆꯠꯂꯤ", road_btn:"ꯂꯝꯕꯤ ꯐꯤꯚꯝ ꯑꯞꯗꯦꯠ ꯇꯧꯕꯥ", reset_roads:"ꯑꯔꯤꯕꯗꯥ ꯍꯜꯂꯛꯄꯥ", updated_msg:"ꯑꯞꯗꯦꯠ ꯇꯧꯔꯦ!",
      h_guide:"ꯑꯔꯥꯏꯕꯥ ꯋꯥꯍꯩꯅꯥ: “ꯃꯣꯗꯦꯜ ꯃꯃꯜ” ꯑꯃꯁꯨꯡ ꯃꯟꯗꯤ ꯀꯔꯝꯅꯥ ꯆꯠꯂꯤ",
      modal_title:"“ꯃꯣꯗꯦꯜ ꯃꯃꯜ” ꯍꯥꯏꯕꯁꯤ ꯀꯔꯤꯅꯣ?",
      modal_body:"ꯃꯟꯗꯤ ꯑꯃꯅꯥ ꯅꯨꯃꯤꯠ ꯈꯨꯗꯤꯡ ꯃꯃꯜ ꯑꯍꯨꯝ ꯐꯣꯡꯏ: Minimum (ꯈ꯭ꯋꯥꯏꯗꯒꯤ ꯅꯦꯝꯕꯥ), Maximum (ꯈ꯭ꯋꯥꯏꯗꯒꯤ ꯋꯥꯡꯕꯥ), ꯑꯃꯁꯨꯡ Modal (ꯕꯣꯔꯥ ꯑꯌꯥꯝꯕꯥ ꯇꯁꯦꯡꯅꯥ ꯌꯣꯟꯈꯤꯕꯥ ꯃꯃꯜ)꯫",
      modal_ex_title:"ꯈꯨꯗꯝ: ꯏꯝꯐꯥꯜ ꯃꯟꯗꯤꯗꯥ ꯍꯥꯊꯩ ꯃꯣꯔꯣꯛ ꯕꯣꯔꯥ ꯱꯰",
      modal_min:"ꯕꯣꯔꯥ ꯲ @ ₹285 (Min)", modal_mod:"ꯕꯣꯔꯥ ꯶ @ ₹320 (Modal ✓)", modal_max:"ꯕꯣꯔꯥ ꯲ @ ₹355 (Max)",
      modal_why:"ꯃꯇꯝ ꯄꯨꯝꯅꯃꯛꯇꯥ ꯃꯣꯗꯦꯜ ꯃꯃꯜ (₹320/kg) ꯑꯁꯤ ꯌꯦꯡꯂꯒꯥ ꯌꯣꯟꯕꯤꯌꯨ — ꯃꯌꯥꯏ ꯆꯜꯂꯤꯕꯥ ꯃꯤꯑꯣꯏꯒꯤ ꯅꯦꯝꯕꯥ ꯃꯃꯜꯗꯥ ꯊꯥꯖꯕꯤꯒꯅꯨ꯫",
      mandi_how_t:"ꯃꯅꯤꯄꯨꯔ / ꯏꯟꯗꯤꯌꯥꯒꯤ ꯃꯟꯗꯤ ꯀꯔꯝꯅꯥ ꯆꯠꯂꯤ (ꯈꯣꯡꯊꯥꯡ ꯴)",
      ms1_t:"ꯒꯦꯠꯇꯥ ꯆꯪꯕꯥ ꯑꯃꯁꯨꯡ ꯒ꯭ꯔꯦꯗ ꯈꯥꯏꯕꯥ", ms1_b:"ꯂꯩꯕꯥ ꯃꯤꯑꯣꯏꯁꯤꯡꯅꯥ ꯌꯦꯡꯗ꯭ꯔꯤꯉꯩꯗꯥ ꯅꯍꯥꯛꯀꯤ ꯕꯣꯔꯥ ꯑꯔꯨꯝꯕꯥ ꯑꯣꯜꯂꯒꯥ ꯃꯆꯥ-ꯑꯆꯧ ꯈꯥꯏꯗꯣꯛꯏ꯫",
      ms2_t:"ꯍꯥꯡꯅꯥ ꯃꯃꯜ ꯇꯥꯟꯅꯕꯥ", ms2_b:"ꯑꯔꯍꯇꯤꯌꯥ ꯑꯃꯁꯨꯡ ꯗꯨꯀꯥꯟꯒꯤ ꯕꯥꯌꯔꯁꯤꯡꯅꯥ ꯀꯤ.ꯒ꯭ꯔꯥ. ꯑꯃꯒꯤ ꯃꯃꯜ ꯍꯥꯏ; ꯈ꯭ꯋꯥꯏꯗꯒꯤ ꯌꯥꯝꯅꯥ ꯇꯥꯟꯅꯕꯥ ꯃꯃꯜ ꯑꯗꯨ ꯃꯣꯗꯦꯜ ꯃꯃꯜ ꯑꯣꯏ꯫",
      ms3_t:"ꯃꯟꯗꯤ ꯐꯤꯁ ꯑꯃꯁꯨꯡ ꯊꯥꯡꯕꯥ", ms3_b:"ꯃꯥꯔꯀꯦꯠ ꯐꯤꯁ ꯑꯃꯁꯨꯡ ꯍꯃꯥꯂꯤ (꯲–꯴%) ꯆꯪꯏ꯫ ꯕꯣꯔꯥ ꯊꯥꯗ꯭ꯔꯤꯉꯩꯗꯥ ꯀꯅꯥꯅꯥ ꯄꯤꯒꯗꯒꯦ ꯍꯪꯕꯤꯌꯨ꯫",
      ms4_t:"ꯍꯛꯊꯦꯡꯅꯅꯥ ꯌꯣꯟꯕꯗꯥ ꯀꯔꯤꯒꯤ ꯍꯦꯟꯅꯥ ꯐꯪꯕꯒꯦ", ms4_b:"ꯗꯨꯀꯥꯟ ꯅꯠꯇ꯭ꯔꯒꯥ ꯍꯣꯇꯦꯜꯗꯥ ꯍꯛꯊꯦꯡꯅꯅꯥ ꯌꯣꯟꯕꯗꯥ ꯃꯌꯥꯏ ꯆꯜꯂꯤꯕꯥ ꯃꯤꯑꯣꯏ ꯲ꯒꯤ ꯁꯦꯟꯗꯣꯡ ꯂꯧꯊꯣꯛꯇꯨꯅꯥ ꯔꯤꯇꯦꯜ ꯃꯃꯜꯒꯤ ꯶꯰–꯷꯵% ꯐꯪꯏ꯫",
      h_tips:"ꯂꯧꯁꯤꯡꯅꯥ ꯌꯣꯟꯕꯥ: ꯀꯩꯊꯦꯜ ꯄꯥꯎꯇꯥꯛ",
      tip1_t:"ꯃꯍꯩ-ꯃꯔꯣꯡ ꯃꯊꯛ-ꯃꯈꯥ ꯈꯥꯏꯗꯣꯛꯄꯤꯌꯨ", tip1_b:"ꯖꯤ.ꯑꯥꯏ. ꯒ꯭ꯔꯦꯗ-ꯑꯦ ꯍꯥꯊꯩ ꯃꯣꯔꯣꯛ ꯅꯠꯇ꯭ꯔꯒꯥ ꯇꯥꯃꯦꯡꯂꯣꯡ ꯀꯣꯝꯂꯥ ꯆꯥꯎꯕꯥ-ꯄꯤꯛꯄꯥ ꯈꯥꯏꯗꯣꯛꯄꯤꯌꯨ꯫ ꯱꯵–꯲꯵% ꯃꯃꯜ ꯍꯦꯟꯅꯥ ꯐꯪꯏ꯫",
      tip2_t:"ꯃꯥꯡ-ꯇꯥꯛꯇꯅꯕꯥ ꯄꯦꯛ ꯇꯧꯕꯤꯌꯨ", tip2_b:"ꯃꯥꯎ ꯈꯥꯃꯦꯟ ꯑꯁꯤꯟꯕꯥ ꯑꯃꯁꯨꯡ ꯑꯟꯗ꯭ꯔꯣ ꯀꯤꯍꯣꯝ ꯕꯣꯔꯥꯗꯥ ꯅꯝꯁꯤꯟꯗꯨꯅꯥ ꯊꯝꯕꯒꯤ ꯃꯍꯨꯠꯇꯥ ꯄ꯭ꯂꯥꯁ꯭ꯇꯤꯛ ꯀ꯭ꯔꯦꯠꯇꯥ ꯍꯥꯞꯄꯤꯌꯨ꯫",
      tip3_t:"ꯑꯌꯨꯛ ꯉꯟꯅꯥ ꯂꯧꯊꯣꯛꯄꯤꯌꯨ", tip3_b:"ꯅꯨꯡꯊꯤꯜꯒꯤ ꯃꯩꯁꯥ ꯍꯦꯟꯒꯠꯇ꯭ꯔꯤꯉꯩꯗꯥ ꯑꯌꯨꯛ ꯉꯟꯅꯥ NH-2, NH-37 ꯅꯠꯇ꯭ꯔꯒꯥ NH-202 ꯂꯥꯟꯗꯨꯅꯥ ꯏꯝꯐꯥꯜ ꯀꯩꯊꯦꯜ ꯌꯧꯍꯟꯕꯤꯌꯨ꯫",
      tip4_t:"ꯄꯨꯟꯅꯥ ꯌꯣꯟꯃꯤꯟꯅꯕꯤꯌꯨ", tip4_b:"ꯃꯅꯥꯛ-ꯅꯀꯄꯥ ꯂꯧꯃꯤꯁꯤꯡꯒꯥ ꯄꯨꯟꯅꯥ ꯆꯛ-ꯍꯥꯎ ꯅꯠꯇ꯭ꯔꯒꯥ ꯁꯤꯡ 407 ꯇ꯭ꯔꯛ ꯑꯃꯗꯥ ꯊꯥꯔꯒꯥ ꯆꯤꯡꯒꯤ ꯒꯥꯔꯤ ꯚꯥꯔꯥ ꯳꯸% ꯍꯟꯊꯍꯟꯕꯤꯌꯨ꯫",
      cta_h2:"ꯍꯛꯊꯦꯡꯅꯅꯥ ꯌꯣꯟꯕꯥ ꯍꯧꯒꯗ꯭ꯔꯥ?", cta_p:"ꯃꯤꯅꯤꯠ ꯱ꯒꯤ ꯃꯅꯨꯡꯗꯥ ꯄꯣꯠ-ꯆꯩ ꯂꯤꯁ꯭ꯠ ꯇꯧꯕꯤꯌꯨ — ꯅꯠꯇ꯭ꯔꯒꯥ ꯗꯦꯇꯥ ꯆꯪꯗꯅꯥ WhatsApp ꯒ꯭ꯔꯨꯞꯇꯥ ꯍꯛꯊꯦꯡꯅꯅꯥ ꯊꯥꯕꯤꯌꯨ꯫",
      form_title:"ꯅꯍꯥꯛꯀꯤ ꯃꯍꯩ-ꯃꯔꯣꯡ ꯂꯤꯁ꯭ꯠ ꯄꯣꯁ꯭ꯠ ꯇꯧꯕꯤꯌꯨ", lbl_ask:"kg ꯑꯃꯒꯤ ꯃꯃꯜ (₹)", lbl_village:"ꯈꯨꯡꯒꯪ / ꯃꯐꯝ", lbl_district:"ꯖꯤꯂꯥ", lbl_fcor:"ꯍꯥꯏꯋꯦ ꯂꯝꯕꯤ",
      lbl_phone:"ꯐꯣꯟ / WhatsApp (ꯑꯣꯞꯁꯅꯦꯜ)", lbl_notes:"ꯃꯈꯜ / ꯄꯦꯀꯤꯡ ꯋꯥꯔꯣꯜ (ꯑꯣꯞꯁꯅꯦꯜ)",
      fv_ph:"ꯈꯨꯗꯝ: ꯁꯤꯔꯥꯔꯥꯈꯣꯡ", fph_ph:"ꯗꯤꯖꯤꯠ ꯱꯰ꯒꯤ ꯃꯣꯕꯥꯏꯜ ꯅꯝꯕꯔ", fnt_ph:"ꯈꯨꯗꯝ: ꯅꯨꯃꯤꯠꯇꯥ ꯐꯧꯕꯥ ꯖꯤ.ꯑꯥꯏ. ꯒ꯭ꯔꯦꯗ ꯲꯵ kg ꯕꯣꯔꯥ",
      publish_btn:"ꯂꯤꯁ꯭ꯠ ꯐꯣꯡꯕꯤꯌꯨ", wa_draft_btn:"ꯗ꯭ꯔꯥꯐ꯭ꯠ WhatsApp ꯇꯧꯕꯥ", published_msg:"ꯐꯣꯡꯂꯦ! ꯌꯦꯡꯕꯥ ꯂꯃꯥꯏꯗꯥ ꯌꯦꯡꯕꯤꯌꯨ →", my_posts_hdr:"ꯅꯍꯥꯛꯅꯥ ꯐꯣꯡꯂꯕꯥ ꯂꯤꯁ꯭ꯠꯁꯤꯡ",
      err_qty:"ꯑꯔꯨꯝꯕꯥ kg ꯱ ꯗꯒꯤ ꯱꯰꯰,꯰꯰꯰ ꯐꯥꯎꯕꯒꯤ ꯃꯅꯨꯡꯗꯥ ꯏꯕꯤꯌꯨ꯫", err_price:"kg ꯑꯃꯒꯤ ꯃꯃꯜ (₹1 - ₹20,000) ꯆꯨꯝꯅꯥ ꯏꯕꯤꯌꯨ꯫", err_village:"ꯅꯍꯥꯛꯀꯤ ꯈꯨꯡꯒꯪ ꯅꯠꯇ꯭ꯔꯒꯥ ꯃꯐꯝꯒꯤ ꯃꯃꯤꯡ ꯏꯕꯤꯌꯨ꯫", err_phone:"ꯗꯤꯖꯤꯠ ꯱꯰ꯒꯤ ꯐꯣꯟ ꯅꯝꯕꯔ ꯏꯕꯤꯌꯨ ꯅꯠꯇ꯭ꯔꯒꯥ ꯍꯥꯡꯍꯧꯕꯤꯌꯨ꯫",
      footer_txt:"ꯀꯪꯂꯩꯄꯥꯛ ꯀꯩꯊꯦꯜ ꯃꯅꯤꯄꯨꯔ ꯑꯃꯁꯨꯡ ꯏꯟꯗꯤꯌꯥ · ꯑꯣꯐꯂꯥꯏꯟ ꯆꯠꯂꯤ · ꯀꯣꯜ · WhatsApp · SMS · EN / ꯃꯩꯇꯩ ꯃꯌꯦꯛ / Meiteilon",
      deal_qty:"ꯑꯣꯔꯗꯔ ꯑꯔꯨꯝꯕꯥ (kg)", deal_total:"ꯑꯄꯨꯟꯕꯥ ꯃꯃꯜ", deal_wa:"WhatsApp", deal_call:"ꯀꯣꯜ", deal_sms:"SMS",
      selected_badge:"ꯈꯟꯂꯕꯥ", best_badge:"ꯈ꯭ꯋꯥꯏꯗꯒꯤ ꯐꯕꯥ"
    },
    ROM: {
      nav_browse:"Yengbiyu", nav_prices:"Mamal & Calc", nav_roads:"Lambi & Guide", nav_sell:"Yonbiyu",
      hero_badge:"Manipur & India · Loumigi Keithel · Login Changde",
      hero_h1:"Asengba retail mamal yengbiyu. Lupa khudinggi henna sendong fangbiyu.",
      hero_sub:"Khunggang mamal, Mandi modal mamal amasung dukan retail mamal changdamnani — Manipur ching amasung tam gari bhara, lambi thingba, Meiteilon amasung WhatsApp ga loinana.",
      search_ph:"Hathei morok, Chak-Hao, Ukhrul, Thoubal thiyu…", search_btn:"Thiyu",
      stat_batches_t:"Leiriba batchsing", stat_batches_s:"Ching amasung tam districtsingda",
      stat_share_t:"Loumigi saruk", stat_share_s:"Khunggangda ~50% · Hakthengnana ~72%",
      stat_roads_t:"Highway hangli", stat_roads_s_pre:"thingli · mang-takpa hengathalli",
      h_browse:"Loumisingdagi anouba pot-chei", wa_board_btn:"Ngasigi mamal WhatsApp touba",
      cat_All:"Pumnamak", cat_Spices:"Masala", cat_Grains:"Cheng-Hawai", cat_Fruits:"Uhei-Wahei", cat_Vegetables:"Mana-Masing",
      rf_ALL:"Lambi Pumnamak", rf_OPEN:"Lambi Hangli", rf_VERIFIED:"Verified", rf_MINE:"Eigi List",
      sort_label:"Semdokpa:", sort_featured:"Maruoiba & Lambi Hangba", sort_price_asc:"Khwaidagi nemba ₹/kg", sort_qty_desc:"Khwaidagi yamba",
      empty_list:"Pot-chei fangde. Thiba mayek louthokpiyu nattraga 'Lambi Pumnamak' khanbiyu.",
      verified:"Verified", yours:"Nahakki", sold:"Yonkhre", reopen:"Amuk hangdokpa", del:"Louthokpa", contact_btn:"Pau faoba", wa_btn:"WhatsApp",
      hill_tag:"Ching", valley_tag:"Tam",
      h_prices:"Asengba retail mamal amasung loumigi saruk",
      th_crop:"Mahei-Marong", th_village:"Khunggang", th_mandi:"Mandi modal", th_retail:"Retail mamal", th_share:"Loumi saruk", th_trend:"Trend",
      price_note:"Retail mamaldagi loumina kaya fangbage yengnaba amasung gari bhara panaba paring amada nambiyu.",
      share_title:"Retail mamalgi lupa kadaida chatli?",
      share_farm_lbl:"Loumina fangba (Khunggang)", share_mid_lbl:"Gari bhara + Mandi + Mangba", share_ret_lbl:"Retail & mayai challiba",
      share_direct_note:"Dukan nattraga hotelda hakthengnana yonbada loumigi saruk hengatli:",
      h_calc:"Ching amasung Tam gari bhara & sendong calculator",
      lbl_crop:"Mahei-Marong", lbl_qty:"Arumba (kg)", lbl_corridor:"Manipur Highway Lambi (Ching / Tam)", lbl_road:"Lambi thingba amasung mang-takpa", lbl_veh:"Gari makhal",
      road_opt_live:"Houjikki lambi phibam sijinnaba", road_opt_open:"Lambi hangli (3% mangba)", road_opt_slow:"Ching khongba / single-lane (11% mangba)", road_opt_blocked:"Bandh / lambi thingba (25% mangba)",
      veh_1:"Bolero Pickup (Ching feeder + highway)", veh_2:"407 Mini Truck (Tam/highway)", veh_3:"Loumi Kangbu Punna Puba",
      calc_est:"Gari bhara kaklaba matunggi sendong", wa_calc_btn:"WhatsApp", calc_save:"Save",
      best_market:"Khwaidagi phaba lambi", more_than_farm:"khunggang mamaldagi henna", after_spoil:"Mangba, fees & gari bhara kaklaba matungda",
      farmgate:"Khunggang loubuk mamal", imphal_mandi:"Imphal / District Mandi", direct_retail:"Dukanda hakthengnana", city_mandi:"Mapan rajya wholesale",
      gross:"Apunba", transport:"Bhara", spoilage:"Mangba", mandi_fee:"Mandi fee",
      hv_title:"Lambi asida Ching amasung Tam bhara khetanaba",
      hv_hill_tpl:"Ching lambina +{extra} ({total} apunba) henna chang-i, Imphal Tam lambi (~{base}) dagi. Shared 407 truck-ta bhara ~38% hanthai.",
      hv_val_tpl:"Tam lambi asida gari bhara {total} khaktamak chang-i.",
      saved_empty:"Mathakta Save toubiyu.", saved_hdr:"Save touraba mannaba",
      h_roads:"Manipur ching & tam lambi phibam",
      tr_ALL:"Lambi Pumnamak", tr_HILL:"Ching Lambi", tr_VALLEY:"Tam Lambi",
      road_rep_title:"Lambi phibam khanghanbiyu", lbl_corridor_short:"Highway Lambi", lbl_status:"Phibam",
      rs_open:"Hangli / Ningthina chatli", rs_slow:"Tapna chatli / Single-lane", rs_blocked:"Thingli / Ching khongba / Bandh",
      lbl_rnote:"Atenba warol", rnote_ph:"Khudam: Noney thong manakta gari tapna chatli", road_btn:"Lambi update touba", reset_roads:"Reset touba", updated_msg:"Update toure!",
      h_guide:"Araiba waheina: “Modal Price” & Mandi karamna chatli",
      modal_title:"“Modal Price” haibasi karino?",
      modal_body:"Mandi amana numit khuding mamal ahum phong-i: Minimum (khwaidagi nemba), Maximum (khwaidagi wangba), amasung Modal (bora ayamba tasengna yonkhiba mamal).",
      modal_ex_title:"Khudam: Imphal Mandida Hathei Morok bora 10",
      modal_min:"Bora 2 @ ₹285 (Min)", modal_mod:"Bora 6 @ ₹320 (Modal ✓)", modal_max:"Bora 2 @ ₹355 (Max)",
      modal_why:"Matam pumnamakta Modal mamal (₹320/kg) asi yenglaga yonbiyu — mayai challiba mioigi nemba mamalda thajabiganu.",
      mandi_how_t:"Manipur / India Mandi karamna chatli (Khointhang 4)",
      ms1_t:"Gate changba amasung grade khaiba", ms1_b:"Leiba mioisingna yengdringeida nahakki bora arumba ollaga macha-achou khaidok-i.",
      ms2_t:"Hangna mamal tannaba", ms2_b:"Arhatiya amasung dukan buyersingna kg amagi mamal hai; khwaidagi yamna tannaba mamal adu Modal Price oii.",
      ms3_t:"Mandi fees amasung thangba", ms3_b:"Market fee amasung hamali (2–4%) chang-i. Bora thadringeida kanana pigadage hangbiyu.",
      ms4_t:"Hakthengnana yonbada karigi henna fangbage", ms4_b:"Dukan nattraga hotelda hakthengnana yonbada mayai challiba 2gi sendong louthoktuna retail mamalgi 60–75% fang-i.",
      h_tips:"Lousingna yonba: keithel pautak",
      tip1_t:"Grade khaidokpiyu", tip1_b:"GI Grade-A Hathei morok nattraga Tamenglong komla chaoba-pikpa khaidokpiyu. 15–25% henna fang-i.",
      tip2_t:"Mang-taktanaba pack toubiyu", tip2_b:"Mao khamen amasung Andro kihom borada namsinduna thambagi mahutta plastic crate-ta happiyu.",
      tip3_t:"Ayuk nganna louthokpiyu", tip3_b:"Nungthil meisa hengattringeida ayuk nganna NH-2, NH-37 nattraga NH-202 landuna Imphal keithel youhanbiyu.",
      tip4_t:"Punna yonminnabiyu", tip4_b:"Manak-nakpa loumisingga punna Chak-Hao nattraga sing 407 truck amada tharaga ching bhara 38% hanthahanbiyu.",
      cta_h2:"Hakthengnana yonba hougadra?", cta_p:"Minute 1gi manungda list toubiyu — nattraga data changdana WhatsApp groupta hakthengnana thabiyu.",
      form_title:"Nahakki mahei-marong list post toubiyu", lbl_ask:"kg amagi mamal (₹)", lbl_village:"Khunggang / Mapham", lbl_district:"District", lbl_fcor:"Highway Lambi",
      lbl_phone:"Phone / WhatsApp (optional)", lbl_notes:"Grade / packing warol (optional)",
      fv_ph:"Khudam: Sirarakhong", fph_ph:"Digit 10gi mobile number", fnt_ph:"Khudam: Numitta phouba GI grade 25 kg bora",
      publish_btn:"List phongbiyu", wa_draft_btn:"Draft WhatsApp touba", published_msg:"Phongle! Browse page da yengbiyu →", my_posts_hdr:"Nahakna post touraba list-sing",
      err_qty:"Arumba kg 1 dagi 100,000 faobagi manungda ibiyu.", err_price:"kg amagi mamal (₹1 - ₹20,000) chumna ibiyu.", err_village:"Nahakki khunggang nattraga maphamgi maming ibiyu.", err_phone:"Digit 10gi phone number ibiyu nattraga hanghoubiyu.",
      footer_txt:"Kangleipak Keithel Manipur & India · Offline chatli · Call · WhatsApp · SMS · EN / ꯃꯩꯇꯩ ꯃꯌꯦꯛ / Meiteilon",
      deal_qty:"Order arumba (kg)", deal_total:"Apunba mamal", deal_wa:"WhatsApp", deal_call:"Call", deal_sms:"SMS",
      selected_badge:"Khanlaba", best_badge:"Khwaidagi phaba"
    }
  };

  function loadState(){
    let saved = {};
    try {
      const r = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("khetimarket_manipur_warm_v1");
      if (r) saved = JSON.parse(r);
    } catch(_){}
    return {
      theme: saved.theme === "dark" ? "dark" : "light",
      lang: (saved.lang === "MNI" || saved.lang === "ROM" || saved.lang === "EN") ? saved.lang : "EN",
      userListings: Array.isArray(saved.userListings) ? saved.userListings : [],
      roadOverrides: (saved.roadOverrides && typeof saved.roadOverrides === "object") ? saved.roadOverrides : {},
      savedCalcs: Array.isArray(saved.savedCalcs) ? saved.savedCalcs : []
    };
  }

  const state = loadState();

  function persist(){
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch(_){}
  }

  function dict(){ return I18N[state.lang] || I18N.EN; }
  function cropName(c){ return state.lang === "MNI" ? c.nameMni : (state.lang === "ROM" ? c.nameRom : c.name); }
  function itemCropName(i){
    if (state.lang === "MNI" && i.cropMni) return i.cropMni;
    if (state.lang === "ROM" && i.cropRom) return i.cropRom;
    return i.crop;
  }
  function roadLabel(rm){ return state.lang === "MNI" ? rm.labelMni : (state.lang === "ROM" ? rm.labelRom : rm.label); }
  function inr(n){ return "₹" + Math.round(n).toLocaleString("en-IN"); }

  function getCorridors(){
    return BASE_CORRIDORS.map(c => {
      const ov = state.roadOverrides[c.id];
      return ov ? { ...c, status: ov.status, note: ov.note, updated: "Just updated", custom: true } : c;
    });
  }

  function getAllListings(){
    const cors = getCorridors();
    const byId = Object.fromEntries(cors.map(c => [c.id, c]));
    return [...state.userListings, ...SEED_LISTINGS].map(i => {
      const cor = byId[i.corridorId] || cors[0];
      const terrain = HILL_DISTRICTS.has(i.district) ? "HILL" : cor.terrain;
      return { ...i, corridorName: cor.name, roadStatus: cor.status, terrain };
    });
  }

  function openWhatsAppText(txt){
    const a = document.createElement("a");
    a.href = `https://wa.me/?text=${encodeURIComponent(txt)}`;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function applyShellI18n(){
    const d = dict();
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang === "MNI" ? "mni" : "en";

    const tb = document.getElementById("themeBtn");
    const lb = document.getElementById("langBtn");
    if (tb) tb.innerHTML = state.theme === "light" ? `${icon("moon")} Dark` : `${icon("sun")} Light`;
    if (lb) lb.innerHTML = `${icon("lang")} ${state.lang === "EN" ? "ꯃꯩꯇꯩ ꯃꯌꯦꯛ" : (state.lang === "MNI" ? "Meiteilon" : "EN")}`;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      const k = el.getAttribute("data-i18n-ph");
      if (d[k]) el.placeholder = d[k];
    });
    document.querySelectorAll("[data-ico]").forEach(el => {
      const name = el.getAttribute("data-ico");
      el.innerHTML = icon(name, el.classList.contains("ico-pill") ? "km-ico-y" : "");
    });
  }

  function initShell(activeKey, onRefresh){
    document.getElementById("siteHeader").innerHTML = `
      <a class="logo" href="index.html">${icon("leaf", "km-ico-y")} Kangleipak Keithel</a>
      <nav aria-label="Primary navigation">
        <a href="index.html" class="${activeKey === "browse" ? "active" : ""}">${icon("browse")} <span data-i18n="nav_browse">Browse</span></a>
        <a href="calculator.html" class="${activeKey === "prices" ? "active" : ""}">${icon("calc")} <span data-i18n="nav_prices">Prices &amp; Calc</span></a>
        <a href="roads.html" class="${activeKey === "roads" ? "active" : ""}">${icon("road")} <span data-i18n="nav_roads">Roads &amp; Guide</span></a>
        <a href="sell.html" class="${activeKey === "sell" ? "active" : ""}">${icon("edit")} <span data-i18n="nav_sell">Sell</span></a>
      </nav>
      <div class="hdr-right">
        <button type="button" class="hdr-btn" id="langBtn" title="Switch language"></button>
        <button type="button" class="hdr-btn" id="themeBtn" title="Toggle theme"></button>
      </div>
    `;
    document.getElementById("siteFooter").setAttribute("data-i18n", "footer_txt");

    const mainEl = document.querySelector("main");
    if (mainEl && !document.getElementById("pageBar")){
      const bar = document.createElement("div");
      bar.id = "pageBar";
      bar.className = "page-bar";
      bar.setAttribute("role", "navigation");
      bar.setAttribute("aria-label", "Page sections");
      bar.innerHTML = `
        <a href="index.html" class="${activeKey === "browse" ? "active" : ""}">${icon("browse")} 1. <span data-i18n="nav_browse">Browse</span></a>
        <a href="calculator.html" class="${activeKey === "prices" ? "active" : ""}">${icon("calc")} 2. <span data-i18n="nav_prices">Prices &amp; Calc</span></a>
        <a href="roads.html" class="${activeKey === "roads" ? "active" : ""}">${icon("road")} 3. <span data-i18n="nav_roads">Roads &amp; Guide</span></a>
        <a href="sell.html" class="${activeKey === "sell" ? "active" : ""}">${icon("edit")} 4. <span data-i18n="nav_sell">Sell</span></a>
      `;
      mainEl.prepend(bar);
    }

    applyShellI18n();

    document.getElementById("themeBtn").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      persist();
      applyShellI18n();
    });
    document.getElementById("langBtn").addEventListener("click", () => {
      state.lang = state.lang === "EN" ? "MNI" : (state.lang === "MNI" ? "ROM" : "EN");
      persist();
      applyShellI18n();
      if (onRefresh) onRefresh();
    });
  }

  window.KM = {
    CROPS, DISTRICTS, DISTRICT_CORRIDOR, HILL_DISTRICTS, BASE_CORRIDORS, ROAD_META,
    state, persist, dict, cropName, itemCropName, roadLabel, inr, esc,
    icon, getCorridors, getAllListings, openWhatsAppText, initShell
  };
})();
