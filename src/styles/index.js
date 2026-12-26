// 每樣物品的其他款式：代號 → [[名稱, 造型]…]。存檔記的是第幾款，只能往後加，不要改順序或刪除
import living from './living.js';
import bed from './bed.js';
import kitchen from './kitchen.js';
import bath from './bath.js';
import study from './study.js';
import kids from './kids.js';
import deco from './deco.js';
import wallart from './wallart.js';
import fest from './fest.js';
import green from './green.js';
import yard from './yard.js';
import out from './out.js';

export const STYLES = { ...living, ...bed, ...kitchen, ...bath, ...study, ...kids, ...deco, ...wallart, ...fest, ...green, ...yard, ...out };
