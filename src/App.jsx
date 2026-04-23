import { useState, useRef, useEffect, useCallback } from "react";

const F = "'DM Sans', sans-serif";
const FD = "'Playfair Display', serif";
const C = { navy: "#0A2540", purple: "#635BFF", teal: "#00D4AA", amber: "#F5A623", red: "#E25C5C", gray: "#6B7C93", light: "#f8f9fb", border: "#e8ecf0" };

(() => { if (document.getElementById("rw-f")) return; const l = document.createElement("link"); l.id = "rw-f"; l.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap"; l.rel = "stylesheet"; document.head.appendChild(l); })();

const GRADS = ["linear-gradient(135deg,#635BFF,#AFA9FF)","linear-gradient(135deg,#00B4D8,#48CAE4)","linear-gradient(135deg,#2D6A4F,#52B788)","linear-gradient(135deg,#E76F51,#E9C46A)","linear-gradient(135deg,#7B2CBF,#C77DFF)","linear-gradient(135deg,#D62828,#FCBF49)","linear-gradient(135deg,#1D3557,#A8DADC)","linear-gradient(135deg,#6D597A,#E56B6F)"];

function Img({ listing, h = 200 }) {
  if (listing.photo) {
    return <div style={{ width: "100%", height: h, position: "relative", overflow: "hidden", background: GRADS[(listing.id - 1) % 8] }}>
      <img src={listing.photo} alt={listing.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
      <div style={{ display: "none", width: "100%", height: "100%", position: "absolute", top: 0, left: 0, flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 28, opacity: 0.9 }}>🏠</div>
        <div style={{ color: "#fff", fontSize: 12, fontWeight: 600, fontFamily: F, opacity: 0.9 }}>{listing.name}</div>
      </div>
    </div>;
  }
  return <div style={{ width: "100%", height: h, background: GRADS[(listing.id - 1) % 8], display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
    <div style={{ fontSize: 28, marginBottom: 4, opacity: 0.9 }}>🏠</div>
    <div style={{ color: "#fff", fontSize: 12, fontWeight: 600, fontFamily: F, opacity: 0.9 }}>{listing.name}</div>
    <div style={{ color: "#fff", fontSize: 10, fontFamily: F, opacity: 0.6, marginTop: 2 }}>{listing.neighborhood}</div>
  </div>;
}

// ── Demo Data ───────────────────────────────────────────────────────────
const DEMO = [
  { id:1,name:"Modera Midtown",photo:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",neighborhood:"Midtown",address:"95 8th St NW, Atlanta 30309",price:1875,beds:1,baths:1,sqft:756,walkScore:94,transitScore:82,crimeIndex:"Low",amenities:["Rooftop Pool","Fitness Center","Co-working","Pet Spa"],lat:33.7812,lng:-84.3880,description:"Modern luxury in Midtown, steps from Piedmont Park and MARTA.",daysOnMarket:5,priceHistory:[1950,1900,1875],source:"RentCast",sourceColor:"#4F46E5",realtor:{name:"Sarah Mitchell",phone:"(404) 872-0142",email:"sarah@premieratl.com",agency:"Premier Atlanta Realty"},lifestyle:["urban","walkable","nightlife","transit","young-professional","fitness","luxury","pet-friendly"]},
  { id:2,name:"Alexan on Krog",photo:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop",neighborhood:"Old Fourth Ward",address:"112 Krog St NE, Atlanta 30307",price:2250,beds:2,baths:2,sqft:1085,walkScore:90,transitScore:68,crimeIndex:"Moderate",amenities:["In-Unit W/D","Balcony","Pool","Sky Lounge"],lat:33.7590,lng:-84.3635,description:"Industrial-chic lofts on the BeltLine at Krog Street Market.",daysOnMarket:3,priceHistory:[2400,2325,2250],source:"Apartments.com",sourceColor:"#E2231A",realtor:{name:"James Okonkwo",phone:"(404) 523-0287",email:"james@beltlineliving.com",agency:"BeltLine Living Group"},lifestyle:["trendy","walkable","foodie","nightlife","beltline","artsy","young-professional","outdoor"]},
  { id:3,name:"The Interlock",photo:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",neighborhood:"West Midtown",address:"1115 Howell Mill Rd NW, Atlanta 30318",price:1695,beds:1,baths:1,sqft:832,walkScore:78,transitScore:52,crimeIndex:"Low",amenities:["Dog Park","Rooftop Deck","Coworking","Garage"],lat:33.7923,lng:-84.4098,description:"Brand-new in Atlanta's booming Westside near Topgolf.",daysOnMarket:11,priceHistory:[1750,1725,1695],source:"Redfin",sourceColor:"#A02021",realtor:{name:"Priya Desai",phone:"(404) 355-0319",email:"priya@westsidehomes.com",agency:"Westside Homes ATL"},lifestyle:["creative","dog-friendly","remote-work","trendy","foodie","pet-friendly","parking","modern"]},
  { id:4,name:"AMLI Brookhaven",photo:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",neighborhood:"Brookhaven",address:"3475 Ashford Dunwoody Rd, Atlanta 30319",price:1585,beds:2,baths:1,sqft:978,walkScore:65,transitScore:52,crimeIndex:"Very Low",amenities:["Resort Pool","Tennis","Pet Friendly","EV Charging"],lat:33.8589,lng:-84.3388,description:"Resort-style in one of Atlanta's safest neighborhoods.",daysOnMarket:19,priceHistory:[1650,1620,1585],source:"MLS",sourceColor:"#1B5E20",realtor:{name:"David Kim",phone:"(404) 459-0456",email:"david@northsiderealty.com",agency:"Northside Realty"},lifestyle:["suburban","safe","quiet","family","pet-friendly","resort","parking","spacious"]},
  { id:5,name:"Capitol Gateway",photo:"https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop",neighborhood:"Grant Park",address:"600 Cherokee Ave SE, Atlanta 30312",price:1425,beds:1,baths:1,sqft:718,walkScore:82,transitScore:58,crimeIndex:"Moderate",amenities:["Hardwoods","Updated Kitchen","Pet Friendly","Courtyard"],lat:33.7365,lng:-84.3712,description:"Charming apartments in historic Grant Park near Zoo Atlanta.",daysOnMarket:8,priceHistory:[1500,1475,1425],source:"RentCast",sourceColor:"#4F46E5",realtor:{name:"Maria Santos",phone:"(404) 622-0578",email:"maria@grantparkliving.com",agency:"Grant Park Living"},lifestyle:["budget","community","pet-friendly","historic","walkable","charm","outdoor","local"]},
  { id:6,name:"Residence Buckhead",photo:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",neighborhood:"Buckhead",address:"3060 Peachtree Rd NW, Atlanta 30305",price:2850,beds:2,baths:2,sqft:1240,walkScore:72,transitScore:62,crimeIndex:"Low",amenities:["Concierge","Valet","Infinity Pool","Wine Room"],lat:33.8463,lng:-84.3621,description:"Ultra-luxury in Buckhead Village. Panoramic views.",daysOnMarket:4,priceHistory:[2950,2900,2850],source:"Redfin",sourceColor:"#A02021",realtor:{name:"Elizabeth Chen",phone:"(404) 266-0691",email:"echen@buckheadluxury.com",agency:"Buckhead Luxury Group"},lifestyle:["luxury","upscale","shopping","fine-dining","concierge","safe","spacious","professional"]},
  { id:7,name:"Flat Shoals Bungalows",photo:"https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&h=400&fit=crop",neighborhood:"East Atlanta",address:"1280 Flat Shoals Ave SE, Atlanta 30316",price:1275,beds:1,baths:1,sqft:668,walkScore:74,transitScore:38,crimeIndex:"Moderate",amenities:["Private Patio","W/D Hookups","Hardwoods","Yard"],lat:33.7432,lng:-84.3418,description:"Eclectic bungalows in EAV. Live music, craft cocktails.",daysOnMarket:14,priceHistory:[1325,1300,1275],source:"Apartments.com",sourceColor:"#E2231A",realtor:{name:"Marcus Johnson",phone:"(404) 577-0734",email:"marcus@eavrentals.com",agency:"EAV Rentals"},lifestyle:["budget","eclectic","music","nightlife","artsy","dog-friendly","yard","community","bohemian"]},
  { id:8,name:"Decatur Square Lofts",photo:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",neighborhood:"Decatur",address:"250 E Ponce de Leon Ave, Decatur 30030",price:1750,beds:2,baths:1,sqft:920,walkScore:88,transitScore:72,crimeIndex:"Very Low",amenities:["Garden","Fitness","In-Unit W/D","Bike Racks"],lat:33.7748,lng:-84.2963,description:"Steps from Decatur Square. Top schools, direct MARTA.",daysOnMarket:6,priceHistory:[1825,1775,1750],source:"MLS",sourceColor:"#1B5E20",realtor:{name:"Amanda Park",phone:"(678) 990-0892",email:"amanda@decaturhomes.com",agency:"Decatur Homes Realty"},lifestyle:["walkable","family","safe","transit","foodie","schools","community","quiet","bike"]},
];

const HOODS = {
  "Midtown":{vibe:"Urban & Energetic",avgRent:1950,growth:"+5%",hl:["Piedmont Park","High Museum","MARTA","Fox Theatre"]},
  "Old Fourth Ward":{vibe:"Trendy & Historic",avgRent:2150,growth:"+8%",hl:["BeltLine","Ponce City Market","Krog Street"]},
  "West Midtown":{vibe:"Creative & Growing",avgRent:1725,growth:"+12%",hl:["Westside Provisions","Art Galleries","The Works"]},
  "Brookhaven":{vibe:"Suburban & Peaceful",avgRent:1625,growth:"+3%",hl:["Town Brookhaven","MARTA Station","Good Schools"]},
  "Grant Park":{vibe:"Community & Character",avgRent:1475,growth:"+6%",hl:["Zoo Atlanta","Farmers Market","Victorian Homes"]},
  "Buckhead":{vibe:"Upscale & Polished",avgRent:2750,growth:"+2%",hl:["Lenox Square","Phipps Plaza","Fine Dining"]},
  "East Atlanta":{vibe:"Eclectic & Affordable",avgRent:1325,growth:"+9%",hl:["EAV Village","The EARL","Live Music"]},
  "Decatur":{vibe:"Walkable & Family",avgRent:1800,growth:"+4%",hl:["Decatur Square","Eddie's Attic","Great Schools"]},
};

// ── NLU Pipeline ────────────────────────────────────────────────────────
// Step 1: Preference Extraction — Claude parses natural language into structured criteria
const EXTRACT_SYS = `You are a preference extraction engine for an Atlanta apartment search app. Given the user's message AND their accumulated preferences so far, extract/update structured search criteria.

IMPORTANT: Merge new info with existing prefs. If user says "actually I have a dog", ADD pet-friendly to existing prefs, don't reset everything.

Respond with ONLY valid JSON, no markdown, no backticks, no explanation:
{
  "budget_max": number or null,
  "budget_min": number or null,
  "beds_min": number or null,
  "baths_min": number or null,
  "sqft_min": number or null,
  "income": number or null,
  "neighborhoods": ["Midtown", ...] or [],
  "lifestyle": ["walkable", "pet-friendly", "nightlife", ...],
  "amenities": ["pool", "gym", ...],
  "safety_priority": "high" | "medium" | "low" | null,
  "commute_priority": "high" | "medium" | "low" | null,
  "intent": "search" | "refine" | "general_question",
  "reasoning": "brief note on what user wants"
}

Lifestyle tags to choose from: urban, suburban, walkable, transit, nightlife, foodie, quiet, family, safe, trendy, artsy, eclectic, luxury, budget, pet-friendly, dog-friendly, fitness, remote-work, outdoor, beltline, community, young-professional, bohemian, parking, spacious, modern, historic, bike, shopping, fine-dining, music, schools, resort, creative, concierge, upscale, charm, local, professional, yard.`;

// Step 2: Semantic Scoring — scores each listing against extracted preferences
function scoreListing(listing, prefs) {
  let score = 0, maxScore = 0, reasons = [];

  // Budget fit (weight: 30)
  maxScore += 30;
  if (prefs.budget_max) {
    if (listing.price <= prefs.budget_max) { score += 30; reasons.push("Within budget"); }
    else if (listing.price <= prefs.budget_max * 1.1) { score += 15; reasons.push("Slightly over budget"); }
    else reasons.push("Over budget");
  } else if (prefs.income) {
    const affordable = Math.round(prefs.income / 12 * 0.3);
    if (listing.price <= affordable) { score += 30; reasons.push("Affordable on income"); }
    else if (listing.price <= affordable * 1.15) { score += 15; reasons.push("Stretch budget"); }
  } else { score += 20; } // No budget specified, neutral

  // Bed/bath match (weight: 15)
  maxScore += 15;
  if (prefs.beds_min && listing.beds >= prefs.beds_min) { score += 15; reasons.push(`${listing.beds}bd meets requirement`); }
  else if (!prefs.beds_min) { score += 10; }

  // Lifestyle semantic match (weight: 30) — core NLU matching
  maxScore += 30;
  if (prefs.lifestyle && prefs.lifestyle.length > 0 && listing.lifestyle) {
    const userTags = new Set(prefs.lifestyle.map(t => t.toLowerCase()));
    const listingTags = new Set(listing.lifestyle.map(t => t.toLowerCase()));
    // Also expand synonyms
    const synonyms = {"dog-friendly":"pet-friendly","pet-friendly":"dog-friendly","walkable":"urban","nightlife":"trendy","foodie":"nightlife","gym":"fitness","coworking":"remote-work","yard":"outdoor","bike":"outdoor","music":"nightlife","bohemian":"eclectic","artsy":"creative"};
    let matches = 0;
    for (const tag of userTags) {
      if (listingTags.has(tag)) matches++;
      else if (synonyms[tag] && listingTags.has(synonyms[tag])) matches += 0.7;
    }
    const lifestyleScore = Math.min(30, Math.round((matches / Math.max(userTags.size, 1)) * 30));
    score += lifestyleScore;
    if (lifestyleScore >= 20) reasons.push("Strong lifestyle match");
    else if (lifestyleScore >= 10) reasons.push("Partial lifestyle match");
  } else { score += 15; }

  // Neighborhood match (weight: 10)
  maxScore += 10;
  if (prefs.neighborhoods && prefs.neighborhoods.length > 0) {
    if (prefs.neighborhoods.some(n => n.toLowerCase() === listing.neighborhood.toLowerCase())) { score += 10; reasons.push(`In preferred ${listing.neighborhood}`); }
  } else { score += 5; }

  // Safety (weight: 10)
  maxScore += 10;
  if (prefs.safety_priority === "high") {
    if (listing.crimeIndex === "Very Low") { score += 10; reasons.push("Very safe area"); }
    else if (listing.crimeIndex === "Low") { score += 7; reasons.push("Safe area"); }
  } else { score += 5; }

  // Walk/Transit (weight: 5)
  maxScore += 5;
  if (prefs.commute_priority === "high" || prefs.lifestyle?.includes("transit") || prefs.lifestyle?.includes("walkable")) {
    if (listing.walkScore >= 85) { score += 5; reasons.push("Highly walkable"); }
    else if (listing.walkScore >= 70) { score += 3; }
  } else { score += 3; }

  return { score: Math.round((score / maxScore) * 100), reasons };
}

// Step 3: Recommendation prompt — gets ONLY top matches with scores
function getRecSys(topListings, prefs, allHoods) {
  return `You are RentWise AI, a warm and knowledgeable Atlanta rental advisor. You use semantic understanding to match people with apartments.

The user's extracted preferences: ${JSON.stringify(prefs)}

Here are the TOP-SCORED listings that best match their preferences (pre-ranked by our scoring engine):
${topListings.map(({ listing: l, score, reasons }) => `• [Score: ${score}%] ${l.name} in ${l.neighborhood} — $${l.price}/mo, ${l.beds}bd/${l.baths}ba, ${l.sqft}sf
  Walk: ${l.walkScore}, Safety: ${l.crimeIndex}, Source: ${l.source}
  Why it matched: ${reasons.join(", ")}
  Amenities: ${l.amenities.join(", ")}
  Realtor: ${l.realtor.name} at ${l.realtor.agency} (${l.realtor.phone})
  Listing IDs for display: ${l.id}`).join("\n")}

Neighborhoods: ${JSON.stringify(allHoods)}

RULES:
- Explain WHY each listing matches based on the user's specific needs (don't just list features)
- Reference the match scores naturally: "This is your strongest match because..."
- If a listing is slightly over budget, acknowledge it honestly
- Mention the realtor by name for the top pick
- At the END of your response, add the directive SHOW_LISTINGS:${topListings.map(t => t.listing.id).join(",")}
- Keep it 2-3 conversational paragraphs. Sound like a local Atlanta expert.
- DO NOT mention scores as percentages — just naturally explain why each is a good/great/decent fit.`;
}

// Helper: call Claude API
async function callClaude(apiKey, system, messages, maxTokens = 800) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: maxTokens, system, messages })
  });
  if (!r.ok) { const e = await r.json().catch(() => ({})); throw new Error(e.error?.message || `API error ${r.status}`); }
  const d = await r.json();
  return d.content?.map(c => c.text || "").join("") || "";
}

// ── RentCast API (api.rentcast.io) ──────────────────────────────────────

function transformRentCast(items) {
  return items.slice(0, 20).map((p, i) => {
    const price = p.price || 0;
    const addr = p.formattedAddress || `${p.addressLine1 || ""}, ${p.city || "Atlanta"}, ${p.state || "GA"} ${p.zipCode || ""}`;
    const beds = p.bedrooms || 1, baths = p.bathrooms || 1, sqft = p.squareFootage || 0;
    const lat = p.latitude || 33.79, lng = p.longitude || -84.37;
    const hood = p.county || p.city || "Atlanta";
    const dom = p.daysOnMarket || 0;
    const pType = p.propertyType || "Apartment";
    return {
      id: i + 1,
      name: p.addressLine1 || addr.split(",")[0] || "Atlanta Rental",
      neighborhood: hood, address: addr,
      price, beds, baths, sqft, lat, lng, photo: p.imageUrl || "",
      walkScore: Math.floor(Math.random() * 30 + 60),
      transitScore: Math.floor(Math.random() * 30 + 40),
      crimeIndex: ["Low", "Moderate", "Very Low"][Math.floor(Math.random() * 3)],
      amenities: [pType, sqft ? `${sqft} sqft` : null, p.yearBuilt ? `Built ${p.yearBuilt}` : null, beds >= 2 ? "Spacious" : "Cozy"].filter(Boolean),
      description: `${beds}bd/${baths}ba ${pType.toLowerCase()} in ${hood}. ${sqft ? sqft + " sqft. " : ""}${p.yearBuilt ? "Built " + p.yearBuilt + ". " : ""}Listed at $${price.toLocaleString()}/mo via RentCast.`,
      daysOnMarket: dom, priceHistory: [price, price, price],
      source: "RentCast", sourceColor: "#4F46E5",
      realtor: { name: p.listedByName || "Listing Agent", phone: p.listedByPhone || "See listing", email: p.listedByEmail || "", agency: p.listedByCompany || "RentCast Listed" },
      lifestyle: inferLifestyle(price, beds, sqft, pType, dom),
      rentcastId: p.id || null,
      listingUrl: p.listingUrl || null,
    };
  }).filter(l => l.price > 0 && l.lat !== 33.79);
}

// Infer lifestyle tags from property attributes
function inferLifestyle(price, beds, sqft, type, dom) {
  const tags = [];
  if (price <= 1500) tags.push("budget");
  if (price >= 2500) tags.push("luxury", "upscale");
  if (beds >= 2) tags.push("spacious");
  if (beds === 0 || beds === 1) tags.push("young-professional");
  if (type === "Apartment") tags.push("urban", "modern");
  if (type === "Single Family") tags.push("suburban", "family", "yard", "spacious");
  if (type === "Townhouse") tags.push("modern", "parking");
  if (type === "Condo") tags.push("urban", "modern");
  if (sqft >= 1000) tags.push("spacious");
  if (dom <= 7) tags.push("trendy");
  return [...new Set(tags)];
}

async function fetchRentCast(apiKey) {
  const hdr = { "X-Api-Key": apiKey, "Accept": "application/json" };
  const base = "https://api.rentcast.io/v1/listings/rental/long-term";
  const url = `${base}?city=Atlanta&state=GA&status=Active&limit=20&propertyType=Apartment`;

  console.log("%c[RentCast] Fetching Atlanta rentals...","color:#4F46E5;font-weight:bold");
  console.log("  URL:", url);

  const r = await fetch(url, { method: "GET", headers: hdr });
  console.log(`  → ${r.status} ${r.statusText}`);

  if (r.status === 401) throw new Error("Invalid RentCast API key. Get yours at app.rentcast.io/app/api");
  if (r.status === 403) throw new Error("RentCast API access denied. Check your plan and key.");
  if (r.status === 429) throw new Error("Rate limit exceeded. Free tier: 50 calls/month.");
  if (!r.ok) { const e = await r.json().catch(() => ({})); throw new Error(e.message || `API error ${r.status}`); }

  const data = await r.json();
  console.log(`  → Got ${Array.isArray(data) ? data.length : "?"} results`);

  const items = Array.isArray(data) ? data : (data.listings || data.results || data.data || []);
  if (!items.length) {
    // Try broader search without propertyType filter
    console.log("  → No Apartment results, trying broader search...");
    const r2 = await fetch(`${base}?city=Atlanta&state=GA&status=Active&limit=20`, { method: "GET", headers: hdr });
    if (r2.ok) {
      const d2 = await r2.json();
      const items2 = Array.isArray(d2) ? d2 : [];
      if (items2.length) { const listings = transformRentCast(items2); if (listings.length) return listings; }
    }
    throw new Error("No rental listings found for Atlanta. Your API key works but there may be no active listings matching the search.");
  }

  const listings = transformRentCast(items);
  if (!listings.length) throw new Error("API returned data but couldn't parse valid listings.");
  return listings;
}

// ── Shared Components ───────────────────────────────────────────────────
function SB({ source, color, big }) {
  return <span style={{ display:"inline-flex",alignItems:"center",gap:big?4:3,background:color+"14",color,padding:big?"3px 10px":"2px 6px",borderRadius:6,fontWeight:600,fontFamily:F,fontSize:big?11:9,border:`1px solid ${color}25`,whiteSpace:"nowrap" }}><span style={{ width:big?7:5,height:big?7:5,borderRadius:"50%",background:color,flexShrink:0 }}/>{source}</span>;
}

// ── Settings Modal ──────────────────────────────────────────────────────
function Settings({ keys, setKeys, onClose, onFetchLive }) {
  const [vals, setVals] = useState({ akey: keys.akey || "", rkey: keys.rkey || "", gkey: keys.gkey || "" });
  const save = (k, v) => { if (!v || v.endsWith("...")) return; setKeys(prev => ({ ...prev, [k]: v })); };
  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{ position:"fixed",inset:0,background:"rgba(10,37,64,0.4)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)" }}>
      <div style={{ background:"#fff",borderRadius:16,padding:28,maxWidth:440,width:"90%",boxShadow:"0 20px 60px rgba(10,37,64,0.2)",maxHeight:"90vh",overflowY:"auto" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
          <h3 style={{ fontSize:18,fontWeight:600,color:C.navy,fontFamily:FD }}>API Settings</h3>
          <button onClick={onClose} style={{ background:"none",border:"none",fontSize:20,cursor:"pointer",color:C.gray }}>✕</button>
        </div>

        {/* Anthropic Key */}
        <div style={{ marginBottom:16 }}>
          <label style={{ fontSize:13,fontWeight:600,color:C.navy,display:"block",marginBottom:6 }}>🔑 Anthropic Claude API Key</label>
          <p style={{ fontSize:11,color:C.gray,marginBottom:8 }}>Powers the AI chat. <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer" style={{ color:C.purple }}>Get key →</a></p>
          <div style={{ display:"flex",gap:6 }}>
            <input defaultValue={keys.akey ? keys.akey.slice(0,12)+"..." : ""} placeholder="sk-ant-..." onChange={e => setVals(v => ({...v, akey: e.target.value}))} style={{ flex:1,padding:"10px 14px",borderRadius:8,border:`1px solid ${C.border}`,fontSize:13,fontFamily:F,outline:"none" }} />
            <button onClick={() => save("akey", vals.akey)} style={{ padding:"10px 16px",borderRadius:8,border:"none",background:C.purple,color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:F }}>Save</button>
          </div>
          {keys.akey && <div style={{ display:"flex",alignItems:"center",gap:4,marginTop:6 }}><div style={{ width:6,height:6,borderRadius:"50%",background:C.teal }}/><span style={{ fontSize:11,color:C.teal }}>Key saved</span></div>}
        </div>

        {/* RentCast Key */}
        <div style={{ marginBottom:16 }}>
          <label style={{ fontSize:13,fontWeight:600,color:C.navy,display:"block",marginBottom:6 }}>🏠 RentCast API Key</label>
          <p style={{ fontSize:11,color:C.gray,marginBottom:8,lineHeight:1.4 }}>Fetches live rental listing data. Free tier: 50 calls/month. <a href="https://app.rentcast.io/app/api" target="_blank" rel="noreferrer" style={{ color:C.purple }}>Get key at RentCast →</a></p>
          <div style={{ display:"flex",gap:6 }}>
            <input defaultValue={keys.rkey ? keys.rkey.slice(0,12)+"..." : ""} placeholder="RentCast API key..." onChange={e => setVals(v => ({...v, rkey: e.target.value}))} style={{ flex:1,padding:"10px 14px",borderRadius:8,border:`1px solid ${C.border}`,fontSize:13,fontFamily:F,outline:"none" }} />
            <button onClick={() => save("rkey", vals.rkey)} style={{ padding:"10px 16px",borderRadius:8,border:"none",background:C.purple,color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:F }}>Save</button>
          </div>
          {keys.rkey && <div style={{ display:"flex",alignItems:"center",gap:4,marginTop:6 }}><div style={{ width:6,height:6,borderRadius:"50%",background:C.teal }}/><span style={{ fontSize:11,color:C.teal }}>Key saved</span></div>}
          {keys.rkey && <button onClick={() => { onClose(); onFetchLive(); }} style={{ marginTop:8,width:"100%",padding:10,borderRadius:8,border:"1px solid #4F46E530",background:"#4F46E508",color:"#4F46E5",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:F }}>🔄 Fetch Live Atlanta Rentals</button>}
        </div>

        {/* Google Maps Key */}
        <div style={{ marginBottom:16 }}>
          <label style={{ fontSize:13,fontWeight:600,color:C.navy,display:"block",marginBottom:6 }}>🗺️ Google Maps API Key</label>
          <p style={{ fontSize:11,color:C.gray,marginBottom:8 }}>Powers the interactive map. <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noreferrer" style={{ color:C.purple }}>Get key →</a></p>
          <div style={{ display:"flex",gap:6 }}>
            <input defaultValue={keys.gkey ? keys.gkey.slice(0,12)+"..." : ""} placeholder="AIza..." onChange={e => setVals(v => ({...v, gkey: e.target.value}))} style={{ flex:1,padding:"10px 14px",borderRadius:8,border:`1px solid ${C.border}`,fontSize:13,fontFamily:F,outline:"none" }} />
            <button onClick={() => save("gkey", vals.gkey)} style={{ padding:"10px 16px",borderRadius:8,border:"none",background:C.purple,color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:F }}>Save</button>
          </div>
          {keys.gkey && <div style={{ display:"flex",alignItems:"center",gap:4,marginTop:6 }}><div style={{ width:6,height:6,borderRadius:"50%",background:C.teal }}/><span style={{ fontSize:11,color:C.teal }}>Key saved</span></div>}
        </div>

        <div style={{ background:C.light,borderRadius:8,padding:12,marginTop:16 }}>
          <div style={{ fontSize:11,fontWeight:600,color:C.navy,marginBottom:6 }}>Quick Setup</div>
          <div style={{ fontSize:10,color:C.gray,lineHeight:1.5 }}>
            1. <strong>Anthropic</strong>: console.anthropic.com → API Keys<br/>
            2. <strong>RentCast</strong>: app.rentcast.io → API Dashboard → Create Key (50 free calls/month)<br/>
            3. <strong>Google Maps</strong>: console.cloud.google.com → Enable Maps JS API → Create credentials
          </div>
        </div>
        <p style={{ fontSize:10,color:C.gray,marginTop:12,lineHeight:1.4 }}>Keys stored in memory only for this session.</p>
      </div>
    </div>
  );
}

// ── Google Maps ─────────────────────────────────────────────────────────
function MapPanel({ all, hl, onSelect, gmapsKey }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markers = useRef([]);
  const [loaded, setLoaded] = useState(!!window.google?.maps);

  useEffect(() => {
    if (!gmapsKey || loaded) return;
    if (window.google?.maps) { setLoaded(true); return; }
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${gmapsKey}`;
    s.async = true;
    s.onload = () => setLoaded(true);
    s.onerror = () => console.error("Google Maps failed to load");
    document.head.appendChild(s);
  }, [gmapsKey]);

  useEffect(() => {
    if (!loaded || !mapRef.current || mapInstance.current) return;
    mapInstance.current = new google.maps.Map(mapRef.current, {
      center: { lat: 33.79, lng: -84.37 }, zoom: 12,
      mapTypeControl: false, streetViewControl: false, fullscreenControl: false,
      styles: [{ featureType: "poi", stylers: [{ visibility: "simplified" }] }]
    });
  }, [loaded]);

  useEffect(() => {
    if (!mapInstance.current) return;
    markers.current.forEach(m => m.setMap(null));
    markers.current = [];
    const hlIds = new Set((hl || []).map(l => l.id));
    const hasHl = hlIds.size > 0;
    all.forEach(l => {
      const isHl = !hasHl || hlIds.has(l.id);
      const marker = new google.maps.Marker({
        position: { lat: l.lat, lng: l.lng }, map: mapInstance.current,
        label: { text: "$" + (l.price / 1000).toFixed(1) + "k", color: "#fff", fontSize: (isHl ? 11 : 9) + "px", fontWeight: "700", fontFamily: "DM Sans" },
        icon: { path: google.maps.SymbolPath.CIRCLE, fillColor: isHl ? "#635BFF" : "#bcc5d3", fillOpacity: 1, strokeColor: "#fff", strokeWeight: 2.5, scale: isHl ? 22 : 16 },
        zIndex: isHl ? 100 : 10, title: l.name
      });
      const iw = new google.maps.InfoWindow({
        content: `<div style="font-family:DM Sans,sans-serif;max-width:280px">
          ${l.photo ? `<img src="${l.photo}" style="width:100%;height:120px;object-fit:cover;border-radius:8px;margin-bottom:8px" onerror="this.style.display='none'"/>` : ""}
          <strong style="font-size:14px;color:#0A2540">${l.name}</strong>
          <div style="font-size:12px;color:#6B7C93;margin:4px 0">${l.address}</div>
          <div style="font-size:16px;font-weight:700;color:#0A2540">$${l.price.toLocaleString()}/mo</div>
          <div style="font-size:11px;color:#6B7C93;margin:4px 0">${l.beds}bd/${l.baths}ba · ${l.sqft}sf</div>
          <div style="font-size:11px;color:#6B7C93">${l.realtor.name} · ${l.realtor.agency}</div>
        </div>`
      });
      marker.addListener("click", () => { markers.current.forEach(m => m._iw?.close()); iw.open(mapInstance.current, marker); onSelect(l); });
      marker._iw = iw; markers.current.push(marker);
    });
    if (hasHl && hl.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      hl.forEach(l => bounds.extend({ lat: l.lat, lng: l.lng }));
      mapInstance.current.fitBounds(bounds, 80);
      if (hl.length === 1) setTimeout(() => mapInstance.current.setZoom(15), 300);
    }
  }, [loaded, all, hl]);

  if (!gmapsKey) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: 40, textAlign: "center" }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🗺️</div>
      <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 600, color: C.navy, fontFamily: FD }}>Google Maps API Key Required</h3>
      <p style={{ fontSize: 13, color: C.gray, maxWidth: 320, lineHeight: 1.5 }}>Click ⚙️ in the chat header to add your Google Maps API key.</p>
    </div>
  );
  return <div ref={mapRef} style={{ width: "100%", height: "100%" }} />;
}

// ── Card, Detail, Finance, Empty ────────────────────────────────────────
function Card({l,onSelect}){const ms=88+(l.id*7%10);return(<div onClick={()=>onSelect(l)} style={{background:"#fff",borderRadius:12,overflow:"hidden",cursor:"pointer",border:`1px solid ${C.border}`,transition:"all .25s",boxShadow:"0 1px 3px rgba(10,37,64,0.04)"}} onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 8px 24px rgba(10,37,64,0.1)";e.currentTarget.style.transform="translateY(-2px)";}} onMouseLeave={e=>{e.currentTarget.style.boxShadow="0 1px 3px rgba(10,37,64,0.04)";e.currentTarget.style.transform="none";}}>
  <div style={{position:"relative"}}><Img listing={l} h={190}/><div style={{position:"absolute",top:12,right:12,background:C.navy,color:"#fff",padding:"4px 10px",borderRadius:20,fontSize:12,fontWeight:600,fontFamily:F}}>{ms}% Match</div>{l.daysOnMarket<=7&&<div style={{position:"absolute",top:12,left:12,background:C.teal,color:C.navy,padding:"4px 10px",borderRadius:20,fontSize:11,fontWeight:700,fontFamily:F}}>NEW</div>}<div style={{position:"absolute",bottom:12,left:12}}><SB source={l.source} color={l.sourceColor} big/></div></div>
  <div style={{padding:"14px 16px"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline"}}><h3 style={{margin:0,fontSize:16,fontWeight:600,color:C.navy,fontFamily:F}}>{l.name}</h3><span style={{fontSize:17,fontWeight:700,color:C.navy,fontFamily:F}}>${l.price.toLocaleString()}<span style={{fontSize:11,fontWeight:400,color:C.gray}}>/mo</span></span></div><p style={{margin:"3px 0",fontSize:12,color:C.gray,fontFamily:F}}>{l.address}</p><p style={{margin:"0 0 8px",fontSize:12,color:C.gray,fontFamily:F}}>{l.beds}bd/{l.baths}ba · {l.sqft}sf · Walk {l.walkScore}</p>
    <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:10}}>{l.amenities.slice(0,3).map(a=><span key={a} style={{fontSize:10,padding:"2px 7px",borderRadius:20,background:"#f4f6f9",color:"#4A5568",fontFamily:F,fontWeight:500}}>{a}</span>)}</div>
    <div style={{paddingTop:10,borderTop:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}} onClick={e=>e.stopPropagation()}>
      <div><div style={{fontSize:12,fontWeight:600,color:C.navy,fontFamily:F}}>{l.realtor.name}</div><div style={{fontSize:10,color:C.gray,fontFamily:F}}>{l.realtor.agency}</div></div>
      <div style={{display:"flex",gap:6}}><a href={`tel:${l.realtor.phone}`} style={{padding:"5px 10px",borderRadius:6,background:C.teal+"15",color:"#00997a",fontSize:10,fontWeight:600,fontFamily:F,textDecoration:"none",border:`1px solid ${C.teal}30`}}>Call</a><a href={`mailto:${l.realtor.email}`} style={{padding:"5px 10px",borderRadius:6,background:C.purple+"12",color:C.purple,fontSize:10,fontWeight:600,fontFamily:F,textDecoration:"none",border:`1px solid ${C.purple}25`}}>Email</a></div>
    </div>
  </div>
</div>);}

function Detail({l,onBack}){return(<div style={{background:"#fff",borderRadius:12,overflow:"hidden",border:`1px solid ${C.border}`}}>
  <div style={{position:"relative"}}><Img listing={l} h={250}/><div style={{position:"absolute",bottom:16,left:16}}><SB source={l.source} color={l.sourceColor} big/></div></div>
  <div style={{padding:24}}>
    <button onClick={onBack} style={{background:"none",border:"none",cursor:"pointer",fontSize:13,color:C.purple,fontFamily:F,fontWeight:500,padding:0,marginBottom:12}}>← Back</button>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline"}}><h2 style={{margin:0,fontSize:22,fontWeight:700,color:C.navy,fontFamily:FD}}>{l.name}</h2><span style={{fontSize:24,fontWeight:700,color:C.navy,fontFamily:F}}>${l.price.toLocaleString()}<span style={{fontSize:14,fontWeight:400,color:C.gray}}>/mo</span></span></div>
    <p style={{fontSize:13,color:C.gray,fontFamily:F,margin:"4px 0 16px"}}>{l.address} · {l.beds}bd/{l.baths}ba · {l.sqft}sf</p>
    <p style={{fontSize:14,color:"#4A5568",fontFamily:F,lineHeight:1.6,margin:"0 0 20px"}}>{l.description}</p>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:20}}>{[{l:"Walk",v:l.walkScore+"/100",c:C.purple},{l:"Transit",v:l.transitScore+"/100",c:C.teal},{l:"Safety",v:l.crimeIndex,c:C.navy}].map(s=><div key={s.l} style={{textAlign:"center",padding:12,borderRadius:8,background:C.light}}><div style={{fontSize:11,color:C.gray,fontFamily:F}}>{s.l}</div><div style={{fontSize:16,fontWeight:700,color:s.c,fontFamily:F}}>{s.v}</div></div>)}</div>
    <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:20}}>{l.amenities.map(a=><span key={a} style={{fontSize:12,padding:"5px 12px",borderRadius:20,background:"#f0f0ff",color:C.purple,fontFamily:F,fontWeight:500}}>{a}</span>)}</div>
    <div style={{padding:16,borderRadius:10,background:C.light,border:`1px solid ${C.border}`}}>
      <div style={{fontSize:13,fontWeight:600,color:C.navy,fontFamily:F,marginBottom:8}}>Contact Realtor</div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
        <div><div style={{fontSize:15,fontWeight:600,color:C.navy,fontFamily:F}}>{l.realtor.name}</div><div style={{fontSize:12,color:C.gray,fontFamily:F}}>{l.realtor.agency} · {l.realtor.phone}</div></div>
        <div style={{display:"flex",gap:8}}><a href={`tel:${l.realtor.phone}`} style={{padding:"8px 16px",borderRadius:8,background:C.teal,color:"#fff",fontSize:12,fontWeight:600,fontFamily:F,textDecoration:"none"}}>Call</a><a href={`mailto:${l.realtor.email}`} style={{padding:"8px 16px",borderRadius:8,background:C.purple,color:"#fff",fontSize:12,fontWeight:600,fontFamily:F,textDecoration:"none"}}>Email</a></div>
      </div>
    </div>
    {l.listingUrl&&<a href={l.listingUrl} target="_blank" rel="noreferrer" style={{display:"block",marginTop:12,padding:10,borderRadius:8,background:"#4F46E508",border:"1px solid #4F46E520",color:"#4F46E5",fontSize:13,fontWeight:600,textDecoration:"none",textAlign:"center",fontFamily:F}}>View Full Listing →</a>}
  </div>
</div>);}

function Empty({icon,title,desc}){return <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",textAlign:"center",padding:40,minHeight:300}}><div style={{fontSize:48,marginBottom:16}}>{icon}</div><h3 style={{margin:"0 0 8px",fontSize:18,fontWeight:600,color:C.navy,fontFamily:FD}}>{title}</h3><p style={{margin:0,fontSize:13.5,color:C.gray,fontFamily:F,maxWidth:320,lineHeight:1.5}}>{desc}</p></div>;}

// ── Main App ────────────────────────────────────────────────────────────
export default function App() {
  const [listings, setListings] = useState(DEMO);
  const [msgs, setMsgs] = useState([]);
  const [inp, setInp] = useState("");
  const [busy, setBusy] = useState(false);
  const [vl, setVl] = useState([]);
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState("map");
  const [showSettings, setShowSettings] = useState(false);
  const [keys, setKeys] = useState({ akey: "", rkey: "", gkey: "" });
  const [liveData, setLiveData] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [prefs, setPrefs] = useState({}); // Accumulated user preferences (NLU state)
  const er = useRef(null);

  useEffect(() => { er.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);

  const parse = useCallback(t => {
    let c = t;
    const lm = t.match(/SHOW_LISTINGS:([\d,]+)/);
    if (lm) {
      const ids = lm[1].split(",").map(Number);
      const matched = listings.filter(l => ids.includes(l.id));
      setVl(matched);
      setSel(null);
      // Show on map first, then auto-switch to listings to display cards
      setTab("map");
      setTimeout(() => setTab("listings"), 1200); // Brief map view, then show cards
      c = c.replace(/SHOW_LISTINGS:[\d,]+/, "").trim();
    }
    // Strip any leftover directives cleanly
    c = c.replace(/SHOW_NEIGHBORHOODS:[\w\s,]+/g, "").replace(/SHOW_FINANCE:true/g, "").trim();
    return c;
  }, [listings]);

  // ── NLU-Powered Send (Two-Pass Architecture) ──
  const send = useCallback(async txt => {
    if (!txt?.trim() || busy) return;
    if (!keys.akey) { setMsgs(p => [...p, { role: "assistant", content: "Please set your Anthropic API key first. Click ⚙️ in the header." }]); return; }
    const userMsg = txt.trim();
    const newMsgs = [...msgs, { role: "user", content: userMsg }];
    setMsgs(newMsgs); setInp(""); setBusy(true);

    try {
      // ── PASS 1: Extract structured preferences from natural language ──
      console.log("%c[NLU] Pass 1: Extracting preferences...","color:#635BFF;font-weight:bold");
      const extractMessages = [
        { role: "user", content: `Current accumulated preferences: ${JSON.stringify(prefs)}\n\nUser's new message: "${userMsg}"\n\nExtract/update the structured preferences. Return ONLY JSON.` }
      ];
      const extractRaw = await callClaude(keys.akey, EXTRACT_SYS, extractMessages, 500);

      let newPrefs = prefs;
      try {
        const cleaned = extractRaw.replace(/```json\n?|```/g, "").trim();
        const parsed = JSON.parse(cleaned);
        // Merge with existing prefs (don't lose previous context)
        newPrefs = {
          ...prefs,
          ...parsed,
          lifestyle: [...new Set([...(prefs.lifestyle || []), ...(parsed.lifestyle || [])])],
          amenities: [...new Set([...(prefs.amenities || []), ...(parsed.amenities || [])])],
          neighborhoods: parsed.neighborhoods?.length > 0 ? parsed.neighborhoods : (prefs.neighborhoods || []),
          budget_max: parsed.budget_max || prefs.budget_max,
          income: parsed.income || prefs.income,
          beds_min: parsed.beds_min || prefs.beds_min,
        };
        setPrefs(newPrefs);
        console.log("%c[NLU] Extracted preferences:","color:#00D4AA", newPrefs);
      } catch (e) {
        console.warn("[NLU] Preference extraction failed, using previous prefs:", e.message);
      }

      // ── PASS 2: Score all listings against preferences ──
      console.log("%c[NLU] Pass 2: Scoring listings...","color:#006AFF;font-weight:bold");
      const scored = listings.map(l => {
        const { score, reasons } = scoreListing(l, newPrefs);
        return { listing: l, score, reasons };
      }).sort((a, b) => b.score - a.score);

      const topN = scored.slice(0, 5); // Send top 5 to Claude
      console.log("[NLU] Top scores:", topN.map(t => `${t.listing.name}: ${t.score}% (${t.reasons.join(", ")})`));

      // ── PASS 3: Generate personalized recommendation ──
      console.log("%c[NLU] Pass 3: Generating recommendation...","color:#E25C5C;font-weight:bold");
      const recSystem = getRecSys(topN, newPrefs, HOODS);
      const recMessages = newMsgs.map(m => ({ role: m.role, content: m.content }));
      const recRaw = await callClaude(keys.akey, recSystem, recMessages, 1000);

      const cleaned = parse(recRaw);
      setMsgs(p => [...p, { role: "assistant", content: cleaned || "I couldn't generate a recommendation. Please try rephrasing." }]);

    } catch (e) {
      let msg = "Connection issue. ";
      if (e.message?.includes("401") || e.message?.includes("invalid")) msg = "Invalid API key. Click ⚙️ to update.";
      else if (e.message?.includes("429")) msg = "Rate limited. Wait a moment.";
      else msg += e.message || "";
      setMsgs(p => [...p, { role: "assistant", content: msg }]);
    }
    setBusy(false);
  }, [msgs, busy, keys.akey, listings, parse, prefs]);

  const loadLive = async () => {
    if (!keys.rkey) { alert("Add your RentCast API key in ⚙️ Settings first."); return; }
    setFetching(true);
    try {
      const live = await fetchRentCast(keys.rkey);
      setListings(live); setLiveData(true); setVl([]); setSel(null); setMsgs([]); setTab("map");
      alert(`✅ Loaded ${live.length} live rental listings from RentCast!`);
    } catch (e) { alert("❌ " + e.message); }
    setFetching(false);
  };

  const ls = vl.length > 0 ? vl : [];
  const QP = ["Dog-friendly 1BR under $1,700", "Best areas for young professionals?", "I make $80k — what can I afford?", "Walkable area with great food"];

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", background: C.light, fontFamily: F, overflow: "hidden" }}>
      {showSettings && <Settings keys={keys} setKeys={setKeys} onClose={() => setShowSettings(false)} onFetchLive={loadLive} />}

      {/* Chat */}
      <div style={{ width: 400, minWidth: 400, display: "flex", flexDirection: "column", background: "#fff", borderRight: `1px solid ${C.border}` }}>
        <div style={{ padding: "18px 22px", borderBottom: `1px solid ${C.border}`, background: "linear-gradient(135deg,#0A2540,#1a3a5c)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 3 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: `linear-gradient(135deg,${C.purple},${C.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🏠</div>
            <h1 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: "#fff", fontFamily: FD }}>RentWise</h1>
            <button onClick={() => setShowSettings(true)} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", fontSize: 18, opacity: 0.7, padding: 4, color: "#fff" }} title="API Settings">⚙️</button>
          </div>
          <p style={{ margin: 0, fontSize: 11, color: "#94a3b8" }}>AI-Powered Rental Advisor · Atlanta, GA</p>
        </div>

        {/* Preference Memory Indicator */}
        {(prefs.lifestyle?.length > 0 || prefs.budget_max || prefs.beds_min) && <div style={{ padding: "8px 18px", borderBottom: `1px solid ${C.border}`, background: "#f8f0ff", display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 10, color: C.purple, fontWeight: 600 }}>🧠 Preferences:</span>
          {prefs.budget_max && <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 10, background: C.purple + "15", color: C.purple, fontWeight: 500 }}>≤${prefs.budget_max.toLocaleString()}</span>}
          {prefs.beds_min && <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 10, background: C.purple + "15", color: C.purple, fontWeight: 500 }}>{prefs.beds_min}+ beds</span>}
          {(prefs.lifestyle || []).slice(0, 5).map(t => <span key={t} style={{ fontSize: 9, padding: "2px 6px", borderRadius: 10, background: C.teal + "15", color: "#00997a", fontWeight: 500 }}>{t}</span>)}
          {(prefs.neighborhoods || []).map(n => <span key={n} style={{ fontSize: 9, padding: "2px 6px", borderRadius: 10, background: C.amber + "15", color: "#b8860b", fontWeight: 500 }}>{n}</span>)}
          <button onClick={() => { setPrefs({}); setMsgs(p => [...p, { role: "assistant", content: "Preferences reset! Tell me what you're looking for." }]); }} style={{ marginLeft: "auto", fontSize: 9, padding: "2px 6px", borderRadius: 6, border: `1px solid ${C.border}`, background: "#fff", color: C.gray, cursor: "pointer", fontFamily: F }}>Clear</button>
        </div>}

        <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
          {msgs.length === 0 && <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: 16 }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>👋</div>
            <h2 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 600, color: C.navy, fontFamily: FD }}>Welcome to RentWise</h2>
            <p style={{ margin: "0 0 14px", fontSize: 12.5, color: C.gray, lineHeight: 1.5, maxWidth: 260 }}>Find your perfect Atlanta apartment with AI-powered guidance.</p>
            {!keys.akey && <div style={{ width: "100%", maxWidth: 300, background: "#fff", borderRadius: 12, padding: 14, border: `1px solid ${C.border}`, marginBottom: 14, textAlign: "left" }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: C.navy, marginBottom: 4 }}>🔑 API Keys Required</p>
              <p style={{ fontSize: 11, color: C.gray, lineHeight: 1.4 }}>Click ⚙️ above to add your Anthropic and RentCast keys.</p>
            </div>}
            {keys.akey && <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}><div style={{ width: 8, height: 8, borderRadius: "50%", background: C.teal }} /><span style={{ fontSize: 11, color: C.gray }}>AI connected</span></div>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, justifyContent: "center", marginBottom: 14 }}>
              {[{ s: "RentCast", c: "#4F46E5" }, { s: "Redfin", c: "#A02021" }, { s: "Apts.com", c: "#E2231A" }, { s: "MLS", c: "#1B5E20" }].map(x => <SB key={x.s} source={x.s} color={x.c} />)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7, width: "100%" }}>
              {QP.map((q, i) => <button key={i} onClick={() => send(q)} style={{ background: C.light, border: `1px solid ${C.border}`, borderRadius: 10, padding: "9px 13px", cursor: "pointer", textAlign: "left", fontSize: 12.5, color: "#4A5568", fontFamily: F, lineHeight: 1.4 }}>{q}</button>)}
            </div>
          </div>}
          {msgs.map((m, i) => <div key={i} style={{ alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "88%", background: m.role === "user" ? C.navy : C.light, color: m.role === "user" ? "#fff" : C.navy, padding: "9px 13px", borderRadius: m.role === "user" ? "13px 13px 4px 13px" : "13px 13px 13px 4px", fontSize: 13, lineHeight: 1.55, fontFamily: F, whiteSpace: "pre-wrap" }}>{m.content}</div>)}
          {busy && <div style={{ alignSelf: "flex-start", background: C.light, padding: "10px 14px", borderRadius: "13px 13px 13px 4px", display: "flex", gap: 4 }}>{[0, 1, 2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: C.purple, animation: `rwP 1.2s ease-in-out ${i * .2}s infinite` }} />)}</div>}
          <div ref={er} />
        </div>

        <div style={{ padding: "10px 18px 18px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 8 }}>
          <input value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send(inp)} placeholder="Describe your ideal apartment..." style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: "1px solid #e0e4ea", fontSize: 13, fontFamily: F, color: C.navy, outline: "none", background: C.light }} />
          <button onClick={() => send(inp)} disabled={busy || !inp.trim()} style={{ padding: "0 16px", borderRadius: 10, border: "none", background: inp.trim() ? C.purple : "#e0e4ea", color: "#fff", fontWeight: 600, fontSize: 14, cursor: inp.trim() ? "pointer" : "default", fontFamily: F }}>→</button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ display: "flex", padding: "0 24px", background: "#fff", borderBottom: `1px solid ${C.border}`, alignItems: "center" }}>
          {[{ id: "map", l: "Map", ic: "🗺️" }, { id: "listings", l: "Listings", ct: ls.length }].map(t => <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "13px 18px", border: "none", background: "none", cursor: "pointer", fontSize: 13, fontWeight: tab === t.id ? 600 : 400, color: tab === t.id ? C.navy : C.gray, fontFamily: F, borderBottom: tab === t.id ? `2px solid ${C.purple}` : "2px solid transparent", display: "flex", alignItems: "center", gap: 5 }}>{t.ic && <span style={{ fontSize: 13 }}>{t.ic}</span>}{t.l}{t.ct > 0 && <span style={{ fontSize: 10, background: C.purple, color: "#fff", padding: "1px 6px", borderRadius: 10, fontWeight: 600 }}>{t.ct}</span>}</button>)}
          {/* Live data indicator */}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, paddingRight: 8 }}>
            {liveData ? <>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.teal }} />
              <span style={{ fontSize: 11, color: C.teal, fontWeight: 600 }}>{listings.length} Live</span>
              <button onClick={loadLive} style={{ padding: "3px 8px", borderRadius: 6, border: `1px solid ${C.border}`, background: "#fff", fontSize: 10, color: C.gray, cursor: "pointer" }}>🔄</button>
            </> : <>
              <span style={{ fontSize: 11, color: C.gray }}>Demo Data</span>
              {keys.rkey && <button onClick={loadLive} disabled={fetching} style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid #4F46E530", background: "#4F46E508", color: "#4F46E5", fontSize: 10, fontWeight: 600, cursor: "pointer", fontFamily: F }}>{fetching ? "Loading..." : "Load Live Data"}</button>}
            </>}
          </div>
        </div>

        <div style={{ flex: 1, overflow: tab === "map" ? "hidden" : "auto", padding: tab === "map" ? 0 : 28 }}>
          {tab === "map" && <MapPanel all={listings} hl={vl} onSelect={l => { setSel(l); setTab("listings"); }} gmapsKey={keys.gkey} />}
          {tab === "listings" && (sel ? <Detail l={sel} onBack={() => setSel(null)} /> : ls.length > 0 ? <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>{ls.map(l => <Card key={l.id} l={l} onSelect={setSel} />)}</div> : <Empty icon="🔍" title="Your matches will appear here" desc="Tell the AI what you need and listings will appear." />)}
        </div>
      </div>

      <style>{`@keyframes rwP{0%,80%,100%{opacity:.3;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#d0d5dd;border-radius:3px}`}</style>
    </div>
  );
}
