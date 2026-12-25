export const ASSETS = {
  hero_main: 'https://images.pexels.com/photos/20157985/pexels-photo-20157985.jpeg?auto=compress&cs=tinysrgb&w=2000',
  hero_plate: 'https://images.pexels.com/photos/4725632/pexels-photo-4725632.jpeg?auto=compress&cs=tinysrgb&w=1200',
  nigiri_salmon: 'https://images.pexels.com/photos/12878171/pexels-photo-12878171.jpeg?auto=compress&cs=tinysrgb&w=1200',
  nigiri_tuna: 'https://images.pexels.com/photos/32330101/pexels-photo-32330101.jpeg?auto=compress&cs=tinysrgb&w=1200',
  nigiri_prawn: 'https://images.pexels.com/photos/16167161/pexels-photo-16167161.jpeg?auto=compress&cs=tinysrgb&w=1200',
  roll_golden: 'https://images.pexels.com/photos/30776222/pexels-photo-30776222.jpeg?auto=compress&cs=tinysrgb&w=1200',
  roll_volcano: 'MISSING',
  roll_dragon: 'https://images.pexels.com/photos/17584444/pexels-photo-17584444.jpeg?auto=compress&cs=tinysrgb&w=1200',
  roll_salmon: 'https://images.pexels.com/photos/38100818/pexels-photo-38100818.jpeg?auto=compress&cs=tinysrgb&w=1200',
  roll_tempura: 'https://images.pexels.com/photos/10692535/pexels-photo-10692535.jpeg?auto=compress&cs=tinysrgb&w=1200',
  roll_avocado: 'https://images.pexels.com/photos/7432992/pexels-photo-7432992.jpeg?auto=compress&cs=tinysrgb&w=1200',
  sashimi_platter: 'https://images.pexels.com/photos/28701140/pexels-photo-28701140.jpeg?auto=compress&cs=tinysrgb&w=1200',
  hot_ramen: 'https://images.pexels.com/photos/15298781/pexels-photo-15298781.jpeg?auto=compress&cs=tinysrgb&w=1200',
  hot_gyoza: 'https://images.pexels.com/photos/2098120/pexels-photo-2098120.jpeg?auto=compress&cs=tinysrgb&w=1200',
  hot_yakitori: 'https://images.pexels.com/photos/30682903/pexels-photo-30682903.jpeg?auto=compress&cs=tinysrgb&w=1200',
  drink_yuzu: 'MISSING',
  drink_sakura: 'https://images.pexels.com/photos/34519764/pexels-photo-34519764.jpeg?auto=compress&cs=tinysrgb&w=1200',
  drink_sake: 'https://images.pexels.com/photos/18510255/pexels-photo-18510255.jpeg?auto=compress&cs=tinysrgb&w=1200',
  drink_sake_flight: 'MISSING',
  start_edamame: 'https://images.pexels.com/photos/11073466/pexels-photo-11073466.jpeg?auto=compress&cs=tinysrgb&w=1200',
  start_miso: 'https://images.pexels.com/photos/8982387/pexels-photo-8982387.jpeg?auto=compress&cs=tinysrgb&w=1200',
  start_salad: 'https://images.pexels.com/photos/26161229/pexels-photo-26161229.jpeg?auto=compress&cs=tinysrgb&w=1200',
  room_dining: 'https://images.pexels.com/photos/31326827/pexels-photo-31326827.jpeg?auto=compress&cs=tinysrgb&w=1200',
  room_counter: 'https://images.pexels.com/photos/33269326/pexels-photo-33269326.jpeg?auto=compress&cs=tinysrgb&w=1200',
  room_private: 'https://images.pexels.com/photos/29888413/pexels-photo-29888413.jpeg?auto=compress&cs=tinysrgb&w=1200',
  exp_classic: 'https://images.pexels.com/photos/11161324/pexels-photo-11161324.jpeg?auto=compress&cs=tinysrgb&w=1200',
  exp_classic_2: 'https://images.pexels.com/photos/7576023/pexels-photo-7576023.jpeg?auto=compress&cs=tinysrgb&w=1200',
  exp_classic_3: 'https://images.pexels.com/photos/8951496/pexels-photo-8951496.jpeg?auto=compress&cs=tinysrgb&w=1200',
  exp_imperial: 'https://images.pexels.com/photos/17681853/pexels-photo-17681853.jpeg?auto=compress&cs=tinysrgb&w=1200',
  exp_imperial_2: 'https://images.pexels.com/photos/17247420/pexels-photo-17247420.jpeg?auto=compress&cs=tinysrgb&w=1200',
  exp_imperial_3: 'https://images.pexels.com/photos/35243523/pexels-photo-35243523.jpeg?auto=compress&cs=tinysrgb&w=1200',
  story_chef_hands: 'https://images.pexels.com/photos/8951123/pexels-photo-8951123.jpeg?auto=compress&cs=tinysrgb&w=1200',
  story_room: 'https://images.pexels.com/photos/5900874/pexels-photo-5900874.jpeg?auto=compress&cs=tinysrgb&w=1200',
  story_table: 'https://images.pexels.com/photos/15590362/pexels-photo-15590362.jpeg?auto=compress&cs=tinysrgb&w=1200',
  cta_table: 'https://images.pexels.com/photos/5616131/pexels-photo-5616131.jpeg?auto=compress&cs=tinysrgb&w=1200',
} as const;

export type AssetKey = keyof typeof ASSETS;

export function isAssetMissing(key: AssetKey): boolean {
  const url = ASSETS[key];
  return !url || url === 'MISSING';
}
