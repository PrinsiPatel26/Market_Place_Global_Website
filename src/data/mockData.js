export const products = [
  { id:'indian-groundnut', name:'Indian Groundnut', category:'Oilseeds', company:'AgroPrime Exports', country:'India', flag:'🇮🇳', image:'https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=900&q=85', quantity:'500 MT', moq:'10 MT', price:'$1,180 / MT', verified:true },
  { id:'premium-basmati-rice', name:'Premium Basmati Rice', category:'Grains & Cereals', company:'Golden Harvest Foods', country:'India', flag:'🇮🇳', image:'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85', quantity:'1,200 MT', moq:'20 MT', price:'Ask for Price', verified:true },
  { id:'raw-cotton', name:'Raw Cotton', category:'Cotton & Fibres', company:'TexGlobal Commodities', country:'India', flag:'🇮🇳', image:'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=900&q=85', quantity:'850 MT', moq:'25 MT', price:'$0.92 / kg', verified:true },
  { id:'organic-turmeric', name:'Organic Turmeric', category:'Spices', company:'SpiceRoot Organics', country:'India', flag:'🇮🇳', image:'https://images.unsplash.com/photo-1615485737651-580c2a7f0f6b?auto=format&fit=crop&w=900&q=85', quantity:'220 MT', moq:'5 MT', price:'Ask for Price', verified:true },
  { id:'white-sesame-seeds', name:'White Sesame Seeds', category:'Oilseeds', company:'Nile Valley Trade', country:'Egypt', flag:'🇪🇬', image:'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=900&q=85', quantity:'300 MT', moq:'10 MT', price:'$1,460 / MT', verified:false },
  { id:'indian-cumin-seeds', name:'Indian Cumin Seeds', category:'Spices', company:'Aroma Trade Co.', country:'India', flag:'🇮🇳', image:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85', quantity:'180 MT', moq:'5 MT', price:'$2,850 / MT', verified:true },
  { id:'fresh-red-onion', name:'Fresh Red Onion', category:'Fruits & Vegetables', company:'FreshRoute International', country:'India', flag:'🇮🇳', image:'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=85', quantity:'420 MT', moq:'15 MT', price:'Ask for Price', verified:true },
  { id:'yellow-maize', name:'Yellow Maize', category:'Grains & Cereals', company:'Continental Grains', country:'Ukraine', flag:'🇺🇦', image:'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=85', quantity:'2,500 MT', moq:'100 MT', price:'$260 / MT', verified:true }
]
export const categories = [
  ['Grains & Cereals','https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80','2,480'],
  ['Fruits & Vegetables','https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=700&q=80','1,860'],
  ['Spices','https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80','1,420'],
  ['Pulses & Legumes','https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80','980'],
  ['Oilseeds','https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=700&q=80','760'],
  ['Cotton & Fibres','https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=700&q=80','640'],
  ['Organic Products','https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80','1,120'],
  ['Seeds','https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=700&q=80','890'],
  ['Fertilizers','https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80','430'],
  ['Agriculture Equipment','https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&w=700&q=80','520']
]
export const requirements = [
  { id:'rfq-1001', title:'Premium Basmati Rice', country:'Saudi Arabia', flag:'🇸🇦', quantity:'250 MT', target:'$1,050 / MT', status:'Open', deadline:'18 Dec 2026' },
  { id:'rfq-1002', title:'Raw Cotton Bales', country:'Bangladesh', flag:'🇧🇩', quantity:'500 MT', target:'Negotiable', status:'Quotation Received', deadline:'22 Dec 2026' },
  { id:'rfq-1003', title:'Organic Turmeric Powder', country:'Germany', flag:'🇩🇪', quantity:'40 MT', target:'€3,200 / MT', status:'Under Negotiation', deadline:'29 Dec 2026' }
]
export const companies = [
  { id:'agroprime', name:'AgroPrime Exports', country:'India', flag:'🇮🇳', city:'Rajkot, Gujarat', type:'Exporter', verified:true, description:'Exporter of oilseeds, pulses and premium spices to over 28 global markets.' },
  { id:'golden-harvest', name:'Golden Harvest Foods', country:'India', flag:'🇮🇳', city:'Amritsar, Punjab', type:'Manufacturer', verified:true, description:'Quality rice processor serving wholesale buyers across the Middle East and Europe.' },
  { id:'nile-valley', name:'Nile Valley Trade', country:'Egypt', flag:'🇪🇬', city:'Cairo', type:'Trader', verified:true, description:'Supplier of sesame, herbs and dehydrated vegetables with reliable export operations.' }
]
