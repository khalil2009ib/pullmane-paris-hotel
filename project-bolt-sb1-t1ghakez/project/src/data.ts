import type { RoomServiceItem, MenuItem } from '@/types';

export const ROOM_SERVICE_MENU: RoomServiceItem[] = [
  { id: 'rs-1', name: 'Continental Breakfast', description: 'Croissant, pain au chocolat, fresh fruit, yogurt, and orange juice', price: 24, category: 'Breakfast' },
  { id: 'rs-2', name: 'Eggs Benedict', description: 'Poached eggs, smoked salmon, hollandaise on an English muffin', price: 26, category: 'Breakfast' },
  { id: 'rs-3', name: 'Avocado Toast', description: 'Sourdough, smashed avocado, cherry tomatoes, and poached egg', price: 18, category: 'Breakfast' },
  { id: 'rs-4', name: 'French Onion Soup', description: 'Caramelized onion broth, croutons, and melted Gruyère', price: 16, category: 'Starters' },
  { id: 'rs-5', name: 'Burrata & Heirloom Tomato', description: 'Creamy burrata, vine tomatoes, basil oil, and aged balsamic', price: 22, category: 'Starters' },
  { id: 'rs-6', name: 'Steak Frites', description: 'Grilled sirloin, café de Paris butter, and hand-cut fries', price: 38, category: 'Mains' },
  { id: 'rs-7', name: 'Pan-Seared Salmon', description: 'Atlantic salmon, lemon-dill sauce, and seasonal vegetables', price: 32, category: 'Mains' },
  { id: 'rs-8', name: 'Mushroom Risotto', description: 'Carnaroli rice, wild mushrooms, Parmesan, and truffle oil', price: 28, category: 'Mains' },
  { id: 'rs-9', name: 'Crème Brûlée', description: 'Classic vanilla custard with a caramelized sugar crust', price: 14, category: 'Desserts' },
  { id: 'rs-10', name: 'Tarte Tatin', description: 'Caramelized apple tart with a scoop of vanilla bean ice cream', price: 16, category: 'Desserts' },
  { id: 'rs-11', name: 'Fresh Fruit Plate', description: 'Seasonal fruits with honey and mint', price: 12, category: 'Desserts' },
  { id: 'rs-12', name: 'Champagne Billecart-Salmon', description: 'A glass of brut champagne', price: 28, category: 'Drinks' },
  { id: 'rs-13', name: 'Red Wine — Bordeaux', description: 'A glass of Château Margaux', price: 18, category: 'Drinks' },
  { id: 'rs-14', name: 'Espresso', description: 'Double shot of Italian espresso', price: 6, category: 'Drinks' },
  { id: 'rs-15', name: 'Sparkling Water', description: '750ml bottle of Perrier', price: 7, category: 'Drinks' },
];

export const BRASSERIE_MENU: MenuItem[] = [
  { id: 'm-1', name: 'Oysters Platter', description: 'A dozen fine de claire oysters with mignonette and lemon', price: 34, category: 'Starters' },
  { id: 'm-2', name: 'Foie Gras Terrine', description: 'House-made foie gras, fig jam, and toasted brioche', price: 28, category: 'Starters' },
  { id: 'm-3', name: 'Beef Tartare', description: 'Hand-cut beef, capers, shallots, quail egg, and fries', price: 26, category: 'Starters' },
  { id: 'm-4', name: 'Roast Chicken', description: 'Free-range chicken, jus naturel, and pommes purée', price: 32, category: 'Mains' },
  { id: 'm-5', name: 'Bouillabaisse', description: 'Provençal fish stew with saffron, rouille, and croutons', price: 42, category: 'Mains' },
  { id: 'm-6', name: 'Duck Confit', description: 'Slow-cooked duck leg, sarladaise potatoes, and salad', price: 36, category: 'Mains' },
  { id: 'm-7', name: 'Ratatouille', description: 'Provençal vegetables, basil, and olive oil', price: 24, category: 'Mains' },
  { id: 'm-8', name: 'Soufflé au Chocolat', description: 'Warm chocolate soufflé with vanilla crème anglaise', price: 16, category: 'Desserts' },
  { id: 'm-9', name: 'Île Flottante', description: 'Poached meringue floating on crème anglaise with caramel', price: 14, category: 'Desserts' },
  { id: 'm-10', name: 'Cheese Selection', description: 'Three French cheeses, walnut bread, and fig compote', price: 18, category: 'Desserts' },
  { id: 'm-11', name: 'Champagne Ruinart', description: 'A glass of Ruinart Blanc de Blancs', price: 32, category: 'Drinks' },
  { id: 'm-12', name: 'Bordeaux Glass', description: 'Château Lynch-Bages, Pauillac', price: 22, category: 'Drinks' },
  { id: 'm-13', name: 'Café Gourmand', description: 'Espresso with three petite mignardises', price: 12, category: 'Drinks' },
];

export const HERO_SLIDES = [
  {
    image: 'https://images.pexels.com/photos/31482953/pexels-photo-31482953.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920',
    title: 'Paris at your doorstep',
    subtitle: 'Steps from the Eiffel Tower, in the heart of the 15th arrondissement',
  },
  {
    image: 'https://images.pexels.com/photos/30187613/pexels-photo-30187613.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920',
    title: 'Wake to the Iron Lady',
    subtitle: 'Rooms and suites with breathtaking views of the Eiffel Tower',
  },
  {
    image: 'https://images.pexels.com/photos/38058526/pexels-photo-38058526.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920',
    title: 'A Parisian address, elevated',
    subtitle: 'Contemporary luxury with the soul of the City of Light',
  },
];

export const HOTEL_INFO = {
  name: 'Pullman Paris Tour Eiffel',
  address: '18 Avenue de Suffren, 75015 Paris, France',
  phone: '+33 1 44 38 56 00',
  email: 'h8515@accor.com',
  checkInTime: '15:00',
  checkOutTime: '12:00',
  wifiNetwork: 'Pullman_Guest',
  wifiPassword: 'ParisEiffel2024',
  meetingRooms: 23,
};
