FoodieHub UI + Menu Upgrade

This is an overlay update for your existing FoodieHub folder. It does not include or replace .env, node_modules, or server.js.

Install:
1. Stop the server in VS Code with Ctrl+C.
2. Extract this ZIP into C:\Users\Dell\Desktop\foodiehub (the existing project folder).
3. Choose Replace files if Windows asks.
4. In VS Code terminal, run:
   npm.cmd run seed
   npm.cmd start
5. Open http://localhost:3000 and press Ctrl+F5.

Includes: expanded navigation, Offers and Help links, searchable/filterable/sortable menu, 26 sample food items across 9 categories, cart toast, and a working My Profile page (name, phone, delivery address). Profile updates use the existing /api/auth/profile endpoint.

Keep your .env file private and do not replace it.
