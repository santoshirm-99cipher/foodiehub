require('node:dns/promises').setServers(['8.8.8.8','1.1.1.1']);
require('dotenv').config();
const mongoose=require('mongoose');
const bcrypt=require('bcryptjs');
const User=require('./models/User');
const Category=require('./models/Category');
const Food=require('./models/FoodItem');
const data=[
  {name:'Classic Veg Burger',description:'Crispy veggie patty, lettuce and house sauce',price:149,category:'Burgers',isVeg:true,image:'/images/foods/classic-veg-burger.jpg'},
  {name:'Crispy Chicken Burger',description:'Crunchy chicken, slaw and smoky mayo',price:189,category:'Burgers',isVeg:false,image:'/images/foods/crispy-chicken-burger.jpg'},
  {name:'Paneer Crunch Burger',description:'Spiced paneer, crisp lettuce and mint sauce',price:179,category:'Burgers',isVeg:true,image:'/images/foods/paneer-crunch-burger.jpg'},
  {name:'Margherita Pizza',description:'Tomato, mozzarella and fresh basil',price:249,category:'Pizza',isVeg:true,image:'/images/foods/margherita-pizza.jpg'},
  {name:'Farmhouse Pizza',description:'Garden vegetables, cheese and herbs',price:329,category:'Pizza',isVeg:true,image:'/images/foods/farmhouse-pizza.jpg'},
  {name:'BBQ Chicken Pizza',description:'Smoky chicken, onion and BBQ sauce',price:369,category:'Pizza',isVeg:false,image:'/images/foods/bbq-chicken-pizza.jpg'},
  {name:'Paneer Tikka Bowl',description:'Smoky paneer with rice and fresh salad',price:229,category:'Indian',isVeg:true,image:'/images/foods/paneer-tikka-bowl.jpg'},
  {name:'Butter Paneer & Naan',description:'Creamy paneer curry with soft naan',price:259,category:'Indian',isVeg:true,image:'/images/foods/butter-paneer-naan.jpg'},
  {name:'Chicken Biryani',description:'Aromatic rice, spices and tender chicken',price:279,category:'Indian',isVeg:false,image:'/images/foods/chicken-biryani.jpg'},
  {name:'Veg Biryani',description:'Fragrant basmati rice and seasonal vegetables',price:199,category:'Indian',isVeg:true,image:'/images/foods/veg-biryani.jpg'},
  {name:'Dal Tadka Meal',description:'Comforting dal, rice and salad',price:179,category:'Indian',isVeg:true,image:'/images/foods/dal-tadka-meal.jpg'},
  {name:'Classic Fries',description:'Golden crispy fries with seasoning',price:99,category:'Sides',isVeg:true,image:'/images/foods/classic-fries.jpg'},
  {name:'Peri Peri Fries',description:'Crispy fries tossed in peri peri spice',price:129,category:'Sides',isVeg:true,image:'/images/foods/peri-peri-fries.jpg'},
  {name:'Garlic Bread',description:'Toasted bread with garlic butter',price:119,category:'Sides',isVeg:true,image:'/images/foods/garlic-bread.jpg'},
  {name:'Cheese Garlic Bread',description:'Garlic bread topped with melted cheese',price:159,category:'Sides',isVeg:true,image:'/images/foods/cheese-garlic-bread.jpg'},
  {name:'Chocolate Brownie',description:'Rich chocolate brownie',price:99,category:'Desserts',isVeg:true,image:'/images/foods/chocolate-brownie.jpg'},
  {name:'New York Cheesecake',description:'Creamy cheesecake with a biscuit base',price:169,category:'Desserts',isVeg:true,image:'/images/foods/new-york-cheesecake.jpg'},
  {name:'Chocolate Lava Cake',description:'Warm chocolate cake with a molten centre',price:149,category:'Desserts',isVeg:true,image:'/images/foods/chocolate-lava-cake.jpg'},
  {name:'Vanilla Ice Cream',description:'Classic smooth vanilla scoop',price:79,category:'Desserts',isVeg:true,image:'/images/foods/vanilla-ice-cream.jpg'},
  {name:'Masala Lemon Soda',description:'Fresh lemon soda with Indian spices',price:69,category:'Drinks',isVeg:true,image:'/images/foods/masala-lemon-soda.jpg'},
  {name:'Mango Shake',description:'Creamy mango milkshake',price:129,category:'Drinks',isVeg:true,image:'/images/foods/mango-shake.jpg'},
  {name:'Cold Coffee',description:'Chilled coffee with creamy foam',price:139,category:'Drinks',isVeg:true,image:'/images/foods/cold-coffee.jpg'},
  {name:'Fresh Lime Water',description:'Refreshing lime with a hint of mint',price:59,category:'Drinks',isVeg:true,image:'/images/foods/fresh-lime-water.jpg'},
  {name:'Caesar Salad',description:'Fresh greens, croutons and creamy dressing',price:189,category:'Healthy',isVeg:true,image:'/images/foods/caesar-salad.jpg'},
  {name:'Grilled Chicken Salad',description:'Grilled chicken with crisp greens',price:249,category:'Healthy',isVeg:false,image:'/images/foods/grilled-chicken-salad.jpg'},
  {name:'Fruit & Yogurt Bowl',description:'Seasonal fruit with chilled yogurt',price:159,category:'Healthy',isVeg:true,image:'/images/foods/fruit-yogurt-bowl.jpg'},
];
(async()=>{
 try{
  await mongoose.connect(process.env.MONGODB_URI);
  const adminEmail=(process.env.ADMIN_EMAIL||'admin@foodiehub.test').toLowerCase();
  const adminPassword=process.env.ADMIN_PASSWORD||'ChangeThisPassword123!';
  const adminName=process.env.ADMIN_NAME||'FoodieHub Admin';
  const hashed=await bcrypt.hash(adminPassword,12);
  await User.findOneAndUpdate({email:adminEmail},{$set:{name:adminName,email:adminEmail,password:hashed,role:'admin'}},{upsert:true,new:true,setDefaultsOnInsert:true});
  const categoryNames=[...new Set(data.map(x=>x.category))];
  const categories={};
  for(const name of categoryNames){categories[name]=await Category.findOneAndUpdate({name},{name},{upsert:true,new:true,setDefaultsOnInsert:true});}
  for(let i=0;i<data.length;i++){
   const item=data[i];
   await Food.findOneAndUpdate({name:item.name},{$set:{name:item.name,description:item.description,price:item.price,category:categories[item.category]._id,isVeg:item.isVeg,image:item.image,featured:i<8},$setOnInsert:{stock:40,available:true}},{upsert:true,new:true,setDefaultsOnInsert:true});
  }
  console.log(`SEED SUCCESS: ${data.length} menu items added/updated across ${categoryNames.length} categories.`);
  console.log(`ADMIN ACCOUNT READY: ${adminEmail} (password is the ADMIN_PASSWORD in your .env)`);
 }catch(e){console.error('Seed failed:',e.message);process.exitCode=1;}
 finally{await mongoose.disconnect();}
})();
