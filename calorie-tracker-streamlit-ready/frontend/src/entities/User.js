
let user = { id:'u1', full_name:'علی', email:'user@example.com', role:'admin', height:175, weight:70, daily_calories_goal:2000, target_weight:65 };
export const User = {
  me: async ()=> user,
  updateMyUserData: async (data)=> { user = {...user,...data}; return user; }
}
export default User
