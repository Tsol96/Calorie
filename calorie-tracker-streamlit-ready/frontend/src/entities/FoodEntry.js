
let entries = [
  { id:'e1', food_id:'f1', food_name:'سیب', amount:150, calories:78, meal_type:'صبحانه', date: new Date().toISOString().split('T')[0], created_by:'user@example.com' }
];
export const FoodEntry = {
  filter: async (q)=> entries.filter(e => (!q.created_by || e.created_by===q.created_by) && (!q.date || e.date===q.date)),
  create: async (obj)=> { const id='e'+(entries.length+1); entries.push({id,...obj}); return obj; },
  list: async ()=> entries
}
export default FoodEntry
