
let db = [
  { id: 'f1', name_fa: 'سیب', name_en:'Apple', calories_per_100g:52, category:'میوه', unit_conversions:{piece:150} },
  { id: 'f2', name_fa: 'نان', name_en:'Bread', calories_per_100g:265, category:'نان', unit_conversions:{piece:30} },
];
export const Food = {
  list: async ()=> db,
  create: async (obj)=> { const id='f'+(db.length+1); db.push({...obj,id}); return obj; },
  update: async (id, data)=> { db = db.map(x=> x.id===id?{...x,...data}:x); return true; },
  delete: async (id)=> { db = db.filter(x=> x.id!==id); return true; }
}
export default Food
