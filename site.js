// GoofyCore Studio website - shared script for every page
// Download buttons go to download.html, which reads catalog.json and starts the
// newest launcher setup from GitHub Releases.
const DOWNLOAD_URL = 'download.html';

const GAMES = [
  {
    id: 'pea-story', title: 'The Pea Story', icon: 'images/pea_icon.png', header: 'images/pea_header.png',
    shots: ['images/pea_shot_boss.jpg', 'images/pea_shot_plains.jpg', 'images/pea_shot_bathroom.jpg'],
    genre: 'Platformer · Adventure · Comedy', tagline: 'A tiny pea. A giant journey. Through the farmer.',
    description: 'A farmer picks a little pea, scrubs it and eats it. Now the pea has to get all the way through his body: mouth, throat, stomach, small intestine and large intestine. Then it gets caught by a giant poop, flushed down the toilet into the sewer, climbs out of a manhole and crosses the Plains to get home.',
    features: ['World 1 – Inside the Farmer: 14 levels from the lips to the POOP CHASE', 'World 2 – The Sewer: warp pipe hatches, valves, rats, and the Rat King', 'World 3 – The Plains: day, sunset and night, with The Crow as boss', "World 4 – The Farmer's Dog: fleas, tapeworms and kibble on acid", 'Online co-op runs: host a room and share the code (like PEA-7K3Q) with a friend'],
    controls: 'A/D or arrows roll · Space/W jump · S go through a door · E bomb · Q use item · F special attack (runs) · Esc pause',
  },
  {
    id: 'house-across', title: 'The House Across the Street', icon: 'images/house_icon.png', header: 'images/house_header.png',
    shots: ['images/house_header.png', 'images/house_cover.png'],
    genre: 'Stealth · Horror · Puzzle', tagline: 'Your new neighbor is hiding something. Find out what.',
    description: "Your new neighbor, Mr. Grimsby, boards up his windows and drags something heavy into his basement at night. Sneak into his house, solve its puzzles and find out what he's hiding, without letting him see you. Hide, distract him and run, because when he catches you... he really catches you.",
    features: ['First-person stealth horror across four acts', 'A crooked tower, a sealed wing, and a basement that goes far too deep', '7 different endings and secrets hidden in the dark', 'The Tall Man waiting on the road'],
    controls: 'WASD move · Mouse look · E interact · Ctrl crouch · Shift run',
  },
  {
    id: 'wedding-cake', title: 'Wedding Cake Delivery', icon: 'images/wedding_icon.png', header: 'images/wedding_shot_city.jpg',
    shots: ['images/wedding_shot_city.jpg', 'images/wedding_shot_fair.jpg', 'images/wedding_shot_night.jpg'],
    genre: 'Co-op · Party · Comedy', tagline: "Co-op chaos for 2–5 bakers. Don't drop the cake!",
    description: 'Your bakers carry a 7-layer wedding cake on a shared tray all the way to the wedding. Move together, or the cake leans, wobbles, loses layers, or slides off the tray completely. Dodge banana peels, pigeons, dogs, skateboarders and revolving doors, then everyone holds LOWER to place the cake on the table.',
    features: ['6 maps: City Rooftop, Seaside Boardwalk, Snowy Village, Old Town Market, Fun Fair and the Moonlit Night Wedding', 'Modes: Classic, Endless, Versus and a Daily Challenge', 'Couch co-op (keyboard + up to 5 gamepads) or online with a room code, LAN or Quick Match, with bots filling empty seats', 'S–F ranks, coins, a shop with skins, cases with keys, baker levels and titles'],
    controls: 'P1: WASD · Q/E · Space · Shift   P2: Arrows · Num1/Num2 · RCtrl · Enter   C: camera',
  },
  {
    id: 'cashier', title: "The Cashier's Daily Routine", icon: 'images/cashier_icon.png', header: 'images/cashier_shot_storefront.jpg',
    shots: ['images/cashier_shot_storefront.jpg', 'images/cashier_shot_freak.jpg', 'images/cashier_shot_robbery.jpg'],
    genre: 'Horror · Simulation · Comedy', tagline: 'A night shift at SEVEN-HELL-EVEN. Open 24/7. Closed never.',
    description: "You are the cashier at SEVEN-HELL-EVEN. Serve normal customers: scan every item and press the green PAY key. Freaks, robbers and anyone breaking today's rule get the RED BUTTON. Every day there is a new rule, and you only find out about your mistakes at the end of the day. Send away an ordinary customer twice, or serve a freak, and you're fired.",
    features: ['A new rule every day: read the board on the counter (or press R)', 'Freaks, robbers and rule-breakers mixed in with normal customers', "Robbers pull a gun: hit the RED BUTTON, and don't just hand over the cash", 'Your mistakes are only revealed at the end of the day: LAST CHANCE, then fired'],
    controls: 'Mouse look · WASD move · Left click / E use hands · Right click inspect · F wave · R rules · Esc pause',
  },
  {
    id: 'hearthwood', title: 'Hearthwood', icon: 'images/hearth_icon.png', header: 'images/hearth_header.jpg',
    shots: ['images/hearth_shot_house.jpg', 'images/hearth_shot_night.jpg', 'images/hearth_shot_bluewood.jpg', 'images/hearth_shot_lab.jpg', 'images/hearth_shot_tower.jpg', 'images/hearth_shot_camp.jpg'],
    genre: 'Survival · Village builder · Adventure', tagline: 'Build a home. Grow a village. Survive the night.',
    description: 'A top-down cozy survival game and village builder with side-view caves. Explore an endless world of biomes, seasons and weather, build houses, and watch settlers move in, build, trade and give quests. Loot abandoned buildings, dive into caves and dungeons, and fight their bosses.',
    features: ['Endless world with many biomes, seasons, weather and a day/night cycle', 'Build houses: settlers move in once you have 2 free houses, then build, trade and give quests', '60 structures: 6 kinds of landmarks and 54 abandoned buildings to walk into and loot', 'Side-view caves and dungeons with bosses', 'Dodge roll, XP, levels and a skill tree with 12 perks', 'Fishing, cooking, mounts, pets and boats'],
    controls: 'WASD move · LMB tool · RMB/E interact · Shift dodge · Space jump (caves) · F eat · Tab inventory · B build · K skills · J journal · V village · M map · F5 save · Esc menu',
  },
  {
    id: 'crazy-train', title: 'The Crazy Train', icon: 'images/train_icon.png', header: 'images/train_header.jpg',
    shots: ['images/train_shot_combat.jpg', 'images/train_shot_boss.jpg', 'images/train_shot_circus.jpg', 'images/train_shot_saloon.jpg', 'images/train_shot_armory.jpg', 'images/train_shot_desert.jpg'],
    genre: 'Roguelike · Shooter · Wild West', tagline: 'A wild-west roguelike on rails.',
    description: 'A runaway train full of zombies, bandits and worse is tearing across the desert. Fight your way from wagon to wagon with a gun in each hand, dash out of trouble, and blast the baddies apart. Every wagon is different, from passenger wagons and saloons to the circus wagon, the armory and the meat wagon, and bosses wait along the way.',
    features: ['25 to 100 train wagons per run, plus an Endless mode and run modifiers', '7 classes: the Outlaw, Bushwhacker, Demolitionist, Wrangler, Tinkerer, Blacksmith and Trapper', '12 bosses and 35 achievements to earn', 'Bosses like the Iron Conductor, the Ringmaster and the Bone Beast', 'Dual-wield guns: a different weapon in each hand', 'Zombies on springy ragdoll joints that blow apart (contains blood and gore)', 'Hats, boots, capes and other pick-ups that change your run'],
    controls: 'WASD/arrows move · Mouse aim · LMB shoot · RMB/Space/Shift dash · E/F interact · C camera · Esc/P pause',
  },
  {
    id: 'laser-lag', title: 'Laser Lag', icon: 'images/laser_icon.png', header: 'images/laser_header.jpg',
    shots: ['images/laser_shot_duel.jpg', 'images/laser_shot_zombies.jpg', 'images/laser_shot_football.jpg'],
    genre: 'Shooter · Arena · Comedy', tagline: 'Neon laser tag where the game itself keeps breaking.',
    description: 'Laser tag in glowing neon arenas against a squad of bots, in a game that cannot stop lagging. Sooner or later something breaks: gravity switches off, the textures go missing, or Trojan.exe fills your screen with ads. Race through 23 weapons, hold off pixel zombies, hide as a coffee mug, or shoot a giant ball into the enemy goal.',
    features: ['8 modes: Deathmatch, Weapon Race, Infection, Boss Lag, Zombie Waves, Capture the USB, Hide and Seek and Laser Football', '23 weapons, from the laser pistol to the black hole launcher, plus grenades and black holes', 'Game Lagged events, and a 7 kill streak lets you start one yourself', '7 maps, up to 19 bots and 4 difficulties', '20 ranks, a coin shop, gun skins, hats, taunts and loot chests (no real money)', '35 achievements to earn (contains cartoon blood and gore)'],
    controls: 'WASD move · Mouse aim · LMB shoot · RMB aim · Shift sprint · Space jump · R reload · G grenade · B black hole · E open drop · T taunt · Q start a lag · Tab scores · Esc pause',
  },
  {
    id: 'dump-ways-to-fish', title: 'dump ways to fish', icon: 'images/fish_icon.png', header: 'images/fish_header.jpg',
    shots: ['images/fish_shot_swamp.jpg', 'images/fish_shot_cave.jpg', 'images/fish_shot_graveyard.jpg'],
    genre: 'Fishing · Adventure · Comedy', tagline: 'Is that... a banana?',
    description: 'A cozy, very odd fishing game. You are Grandpa, with a cane pole, a dock and a swamp full of things that should not have fins. Catch bananafish, pizza rays and a fish that is also a front door, sell them at the bazaar, build stranger rods, and read the letters in the bottles to find out what went wrong with the water.',
    features: ['150 kinds of fish, from bluegill to the Galaxy Catfish', '5 legendary bosses, including Old Dumpy, the Bone Widow and the Storm Queen', '4 places to explore by boat: the swamp, a sunken village, a foggy graveyard and a crystal cave', '21 rods to build, buy or win that get better the more you fish, and baits from worms to used socks', 'Run your own fish stall and haggle, help the neighbours, and recycle big trash to clean the swamp', 'Day and night, fog, rain and thunderstorms: some fish only bite at the right moment', 'A story told in 12 bottled letters, with a choice at the end', 'Upgrade your boat with motors, lights, a fish finder and paint', 'Six scary fish that only bite at night (contains jumpscares, you can turn them off in Settings)', '35 achievements to earn'],
    controls: 'WASD move / paddle · Mouse look · LMB cast and reel · RMB pull out · E use · Q bait · Tab bag · G fish guide · J notebook · Space jump · Esc menu',
  },
  {
    id: 'the-stalker', title: 'The Stalker Horror', icon: 'images/stalker_icon.png', header: 'images/stalker_shot_hospital.jpg',
    shots: ['images/stalker_shot_hospital.jpg', 'images/stalker_shot_cult.jpg', 'images/stalker_shot_hall.jpg'],
    genre: 'Horror · Stealth · Exploration', tagline: 'They forgot those buildings. You didn\'t.',
    description: 'You explore the abandoned buildings of an old city with a film camera. Sneak past the guards, photograph what was left behind and bring the film home to develop it, because if you are caught the pictures are gone. At night the empty buildings are not always empty: people in hoods stand around their candles, and somebody walks the corridors with a knife.',
    features: ['A whole city to walk, with more than 20 abandoned places: hospitals, factories, schools, cinemas, a prison and an observatory', 'Over 100 photographs to take, develop at home and hang on your wall', 'Guards and dogs that see and hear you: crouch, lean round corners, hide, or cut a hole in the fence', 'A cult that meets at night: film them, sell the story, or keep quiet and see what they want', 'Sell prints to the newspaper and buy film, batteries, tools, lenses and pepper spray', 'Day, dusk and night, rain and snow, a bicycle and a moped', '35 achievements to earn', 'Contains scary scenes, violence and blood. Large download, needs a graphics card with Vulkan or Direct3D 12'],
    controls: 'WASD walk · Shift run · Ctrl/C crouch · Space jump · Q lean · E use · RMB raise camera · LMB take photo · Wheel zoom · F flashlight · R battery · X cut fence · 1/2/3 hands, light, spray · V change camera · B backpack · Tab map · Esc pause',
  },
  {
    id: 'hearthwood-mod-editor', title: 'Hearthwood Mod Editor', icon: 'images/modeditor_icon.png', header: 'images/modeditor_header.jpg',
    shots: ['images/modeditor_header.jpg', 'images/modeditor_shot_recipes.jpg'],
    genre: 'Tool · Modding · Hearthwood', tagline: 'Items, armor, blocks, mobs, structures and scripts: make Hearthwood yours.',
    description: "Make mods for Hearthwood. Add foods, materials, tools and multi-tools, clothes and armor; paint their pixel art; build new blocks, ruins with loot and bosses, and mobs with their own stats, colors, sprites, drops and spawns; write recipes; and use Godot scripts for new right-click actions, GUI windows, animations and events. Mods save straight into the Hearthwood mods folder and load the next time you play.",
    features: ["Pixel painters for item icons, block textures, clothes and mob sprites (with walk frames)","Items, tools, multi-tools, clothes and armor (8 slots: head to feet), or changes to any game item","Blocks, structures with loot chests and bosses, loot lists, and removing game structures","New mobs that look like a game mob or your own picture, or changes to the game\u0027s mobs","Godot script editor with templates: right-click actions, tool powers, GUI windows, animations, events","Recipes, start items, and turning mods on or off with one switch"],
    controls: 'B pencil · E eraser · G fill · I color picker · Right-click erase · Ctrl+Z undo · Ctrl+S save',
  },
  {
    id: 'desktop-friend', title: 'Desktop Friend', icon: 'images/desktopfriend_icon.png', header: 'images/desktopfriend_header.jpg',
    shots: ['images/desktopfriend_header.jpg', 'images/desktopfriend_shot_modes.jpg', 'images/desktopfriend_shot_chat.jpg', 'images/desktopfriend_shot_settings.jpg'],
    genre: 'App · Companion · AI', tagline: 'A little pixel man who lives on your desktop and really talks.',
    description: "Smudge is a small grey pixel man who walks around on your screen. He talks out loud, answers in a chat or by voice, remembers what you talked about, notices what you are watching or playing and helps you find things on the PC. The AI runs on your own computer, so your talks stay with you. On the first start he offers to download his AI, voices and microphone part (about 4 to 13 GB, depending on your PC). Without them he still walks around and chats with ready lines. Aggressive mode swears and is for adults only: it is off until you switch it on and confirm.",
    features: ["Three modes: peaceful, normal and aggressive (18+, strong language, off by default)","Talk by typing or with your voice; he answers with feelings and remembers your talks","English, British, Russian, Hebrew, Arabic, Portuguese and Brazilian","16 more characters from The Pea Story, The House Across the Street, The Crazy Train and Dump Ways to Fish","Hats, outfits, faces and thousands of voice settings","Finds files, opens programs and websites, sets timers. Never deletes, buys or sends anything","Looks at the screen only if you allow it; pictures never leave the PC","Best with 16 GB of memory and a graphics card with 4 GB or more; slower PCs get a smaller AI"],
    controls: 'Right-click him for the menu · Drag to carry him · Click to poke · Ctrl+Alt+J to talk',
  },
];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s) => document.querySelector(s);

// ---------- accounts (stored in this browser only) ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
async function hash(text) {
  if (window.crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 0; for (const c of text) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h;
}
const accounts = () => store.get('gc_accounts', {});
const currentUser = () => { const k = store.get('gc_session', null); return k ? accounts()[k] || null : null; };

async function signup({ username, email, password, confirm }) {
  username = username.trim(); email = email.trim();
  if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) return 'Username must be 3–20 letters, numbers or _.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return 'Please enter a valid email.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  if (password !== confirm) return "Passwords don't match.";
  const all = accounts(); const key = username.toLowerCase();
  if (all[key]) return 'That username is taken.';
  if (Object.values(all).some((a) => a.email.toLowerCase() === email.toLowerCase())) return 'An account with that email already exists.';
  const salt = Math.random().toString(36).slice(2);
  all[key] = { username, email, salt, hash: await hash(salt + password), created: new Date().toISOString() };
  store.set('gc_accounts', all); store.set('gc_session', key);
  return null;
}
async function login({ login, password }) {
  const all = accounts(); login = login.trim().toLowerCase();
  const key = all[login] ? login : Object.keys(all).find((k) => all[k].email.toLowerCase() === login);
  const u = key && all[key];
  if (!u || (await hash(u.salt + password)) !== u.hash) return 'Wrong username/email or password.';
  store.set('gc_session', key);
  return null;
}
function logout() { store.set('gc_session', null); location.href = 'index.html'; }

// ---------- shared layout ----------
function renderNav(active) {
  // drawn icons (icons.js) for static <span data-icon="..."> spots
  document.querySelectorAll('[data-icon]').forEach((el) => { el.outerHTML = icon(el.dataset.icon); });
  const u = currentUser();
  const link = (href, label, key) => `<a href="${href}" class="${active === key ? 'active' : ''}">${label}</a>`;
  document.body.insertAdjacentHTML('afterbegin', `
    <header class="nav"><div class="wrap">
      <a href="index.html"><img class="logo" src="images/logo_cropped.png" alt="GoofyCore Studio"></a>
      <a class="brand" href="index.html">GOOFYCORE STUDIO</a>
      <nav>
        ${link('index.html#games', 'GAMES', 'games')}
        ${link('index.html#download', 'DOWNLOAD', 'download')}
        ${u ? `<a href="account.html" class="${active === 'account' ? 'active' : ''}" style="display:flex;gap:8px;align-items:center"><span class="avatar">${esc(u.username[0].toUpperCase())}</span>${esc(u.username)}</a>`
            : `${link('login.html', 'LOG IN', 'login')}${link('signup.html', 'SIGN UP', 'signup')}`}
      </nav>
    </div></header>`);
  document.body.insertAdjacentHTML('beforeend', `
    <footer><div class="wrap">
      <img src="images/logo_cropped.png" alt="">
      <span>© ${new Date().getFullYear()} GoofyCore Studio · Weird, funny and spooky indie games.</span>
      <a href="${DOWNLOAD_URL}" style="margin-left:auto">Download the launcher</a>
    </div></footer>`);
}

function gameCard(g) {
  return `<a class="card" href="game.html?id=${g.id}">
    <div class="card-img" style="background-image:url('${g.header}')"></div>
    <div class="card-body">
      <img class="game-icon" src="${g.icon}" alt="">
      <div><h3>${esc(g.title)}</h3><small>${esc(g.genre)}</small></div>
      <span class="tag">FREE</span>
    </div></a>`;
}

function bindForm(form, fn, redirect) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const err = await fn(data);
    if (err) form.querySelector('.error').textContent = err;
    else location.href = redirect;
  });
}
