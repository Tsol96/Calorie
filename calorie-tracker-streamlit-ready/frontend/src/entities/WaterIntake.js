
let items = [
  { id: 'w1', glasses:5, date: new Date().toISOString().split('T')[0], created_by:'user@example.com' }
];
export const WaterIntake = {
  filter: async (q)=> items.filter(i => (!q.created_by || i.created_by===q.created_by) && (!q.date || i.date===q.date)),
  create: async (o)=> { const id='w'+(items.length+1); items.push({id,...o}); return o; },
  update: async (id, data)=> { items = items.map(x=> x.id===id?{...x,...data}:x); return true; }
}
export default WaterIntake
