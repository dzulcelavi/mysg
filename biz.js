/* MYSG Business: a directory of companies by industry, linking supply and demand. Edit here.
   Industries: {k, name, short, icon}. The first 4 show as big tiles on Home (Business), the next 7 as icons.
   Listings: {type:'offer' or 'need', ind:'<industry k>', title, desc, area, web:'https://...' (optional), wa:'60123456789' (optional, digits only)}
   'offer' = a company supplying something; 'need' = a business looking for a supplier.
   New posts sent from the app arrive on WhatsApp at MYSG_BIZ_ADMIN for review. */
window.MYSG_BIZ_ADMIN = '6597883460';
window.MYSG_INDUSTRIES = [
 {k:'logistics', name:'Logistics & Transport', short:'Logistics', icon:'truck'},
 {k:'manufacturing', name:'Manufacturing', short:'Factories', icon:'factory'},
 {k:'construction', name:'Construction & Renovation', short:'Construction', icon:'crane'},
 {k:'professional', name:'Accounting & Legal', short:'Accounting & Legal', icon:'briefcase'},
 {k:'fnb', name:'Food & Beverage', short:'F&B', icon:'bowl'},
 {k:'it', name:'IT & Digital', short:'IT & Digital', icon:'laptop'},
 {k:'manpower', name:'Recruitment & Manpower', short:'Manpower', icon:'helmet'},
 {k:'finance', name:'Finance & Grants', short:'Finance', icon:'coins'},
 {k:'energy', name:'Energy & Solar', short:'Energy', icon:'bolt'},
 {k:'agri', name:'Agriculture & Plantation', short:'Agriculture', icon:'leaf'},
 {k:'industrial', name:'Industrial Property', short:'Industrial Land', icon:'building'},
 {k:'retail', name:'Retail & Wholesale', short:'Wholesale', icon:'bag'},
 {k:'hospitality', name:'Tourism & Hospitality', short:'Hospitality', icon:'bed'},
 {k:'automotive', name:'Automotive', short:'Automotive', icon:'car'},
 {k:'facilities', name:'Cleaning & Facilities', short:'Facilities', icon:'broom'},
 {k:'events', name:'Events & Media', short:'Events', icon:'mic'},
 {k:'others', name:'Others', short:'Others', icon:'dots'}
];
window.MYSG_BIZ = [
 {type:'offer', ind:'logistics', title:'Port of Tanjung Pelepas', desc:'Major container port in Johor for shipping and transhipment.', area:'Gelang Patah', web:'https://www.ptp.com.my'},
 {type:'offer', ind:'logistics', title:'Johor Port', desc:'Multi-purpose port in Pasir Gudang for bulk, liquid and container cargo.', area:'Pasir Gudang', web:'https://www.johorport.com.my'},
 {type:'offer', ind:'logistics', title:'Tiong Nam Logistics', desc:'Johor-based trucking, warehousing and cross-border logistics.', area:'Johor Bahru', web:'https://www.tiongnam.com'},
 {type:'offer', ind:'logistics', title:'DHL Malaysia', desc:'Express, freight and supply chain services.', area:'Nationwide', web:'https://www.dhl.com/my-en/home.html'},
 {type:'offer', ind:'manufacturing', title:'VS Industry', desc:'Johor-based contract manufacturer for electronics and plastics.', area:'Johor Bahru', web:'https://www.vs-i.com'},
 {type:'offer', ind:'manufacturing', title:'SKP Resources', desc:'Johor-based plastic injection and product assembly manufacturer.', area:'Johor', web:'https://www.skpres.com'},
 {type:'offer', ind:'manufacturing', title:'MIDA', desc:'Malaysian Investment Development Authority: incentives and help setting up a factory.', area:'Nationwide', web:'https://www.mida.gov.my'},
 {type:'offer', ind:'construction', title:'Gamuda', desc:'Engineering, construction and infrastructure.', area:'Nationwide', web:'https://gamuda.com.my'},
 {type:'offer', ind:'construction', title:'IJM Corporation', desc:'Construction, property and infrastructure group.', area:'Nationwide', web:'https://www.ijm.com'},
 {type:'offer', ind:'construction', title:'Sunway Construction', desc:'Building, civil works and precast concrete.', area:'Nationwide', web:'https://www.sunwayconstruction.com.my'},
 {type:'offer', ind:'professional', title:'SSM', desc:'Companies Commission of Malaysia: register a company or business.', area:'Online', web:'https://www.ssm.com.my'},
 {type:'offer', ind:'professional', title:'Deloitte Malaysia', desc:'Audit, tax and advisory.', area:'Nationwide', web:'https://www.deloitte.com/my'},
 {type:'offer', ind:'professional', title:'PwC Malaysia', desc:'Audit, tax and advisory.', area:'Nationwide', web:'https://www.pwc.com/my'},
 {type:'offer', ind:'professional', title:'KPMG Malaysia', desc:'Audit, tax and advisory.', area:'Nationwide', web:'https://kpmg.com/my'},
 {type:'offer', ind:'fnb', title:'QL Resources', desc:'Food supplier: eggs, seafood, surimi and more.', area:'Nationwide', web:'https://www.ql.com.my'},
 {type:'offer', ind:'fnb', title:'Kawan Food', desc:'Frozen food manufacturer (parathas and pastries).', area:'Nationwide', web:'https://www.kawanfood.com'},
 {type:'offer', ind:'fnb', title:'Gardenia Malaysia', desc:'Bread and bakery products supplier.', area:'Nationwide', web:'https://www.gardenia.com.my'},
 {type:'offer', ind:'it', title:'Exabytes', desc:'Web hosting, domains, cloud and e-commerce tools.', area:'Online', web:'https://www.exabytes.my'},
 {type:'offer', ind:'it', title:'TM One', desc:'Business connectivity, cloud and data centres.', area:'Nationwide', web:'https://www.tmone.com.my'},
 {type:'offer', ind:'manpower', title:'JobStreet Malaysia', desc:'Post jobs and find candidates.', area:'Online', web:'https://www.jobstreet.com.my'},
 {type:'offer', ind:'manpower', title:'Hiredly', desc:'Hiring platform for Malaysian talent.', area:'Online', web:'https://my.hiredly.com'},
 {type:'offer', ind:'manpower', title:'Randstad Malaysia', desc:'Recruitment and staffing agency.', area:'Nationwide', web:'https://www.randstad.com.my'},
 {type:'offer', ind:'finance', title:'SME Bank', desc:'Financing for small and medium businesses.', area:'Nationwide', web:'https://www.smebank.com.my'},
 {type:'offer', ind:'finance', title:'SME Corp Malaysia', desc:'Government agency for SME programmes and grants.', area:'Nationwide', web:'https://www.smecorp.gov.my'},
 {type:'offer', ind:'finance', title:'Enterprise Singapore', desc:'Grants and support for Singapore companies expanding overseas.', area:'Singapore', web:'https://www.enterprisesg.gov.sg'},
 {type:'offer', ind:'energy', title:'Solarvest', desc:'Solar PV installation for businesses and homes.', area:'Nationwide', web:'https://solarvest.my'},
 {type:'offer', ind:'energy', title:'TNB', desc:'Electricity supply and business accounts.', area:'Nationwide', web:'https://www.tnb.com.my'},
 {type:'offer', ind:'agri', title:'FAMA', desc:'Federal Agricultural Marketing Authority: links farmers and buyers.', area:'Nationwide', web:'https://www.fama.gov.my'},
 {type:'offer', ind:'agri', title:'Kulim (Malaysia)', desc:'Johor-based palm oil plantation group.', area:'Johor', web:'https://www.kulim.com.my'},
 {type:'offer', ind:'industrial', title:'Iskandar Investment', desc:'Developer of business and industrial land in Iskandar Malaysia.', area:'Iskandar Puteri', web:'https://www.iskandarinvestment.com'},
 {type:'offer', ind:'industrial', title:'IRDA', desc:'Iskandar Regional Development Authority: investment help for the region.', area:'Iskandar Puteri', web:'https://www.irda.com.my'},
 {type:'offer', ind:'retail', title:'Mydin', desc:'Wholesale and retail hypermarkets.', area:'Nationwide', web:'https://www.mydin.com.my'},
 {type:'offer', ind:'retail', title:'Lotus\'s Malaysia', desc:'Hypermarkets, with supplier sign-up.', area:'Nationwide', web:'https://www.lotuss.com.my'}
];
