#!/usr/bin/env node

'use strict';

const readline = require('readline');
const chalk = require('chalk');

// ─── 方案库 ────────────────────────────────────────────────────────────────────

const RECIPES = [
  {
    id: 'double_espresso',
    name: '经典双份浓缩',
    brew_method: 'espresso machine',
    recipe: '咖啡粉 18g · 水温 93°C · 萃取 25-30秒 · 出液 36ml',
    caffeine_mg: 120,
    time_needed: 3,
    why: '早上能量槽见底，需要一个快速而精准的起搏器，别废话直接干',
  },
  {
    id: 'espresso_ice_americano',
    name: '冰美式提神版',
    brew_method: 'espresso machine',
    recipe: '咖啡粉 18g · 双份浓缩萃取后加冰块 200ml水',
    caffeine_mg: 120,
    time_needed: 4,
    why: '下午懒癌发作，冰的能让你假装自己还有救',
  },
  {
    id: 'pour_over_morning',
    name: '手冲清醒版',
    brew_method: 'pour over',
    recipe: '咖啡粉 15g · 水温 92°C · 总水量 250ml · 闷蒸30秒后分段注水',
    caffeine_mg: 95,
    time_needed: 8,
    why: '能量尚可，慢慢来，手冲仪式感能让大脑提前进入工作状态',
  },
  {
    id: 'pour_over_low_caf',
    name: '低因手冲慢醒版',
    brew_method: 'pour over',
    recipe: '低因咖啡粉 15g · 水温 90°C · 总水量 280ml · 放慢节奏',
    caffeine_mg: 12,
    time_needed: 10,
    why: '你已经不需要更多刺激了，这杯是喝个味道，别当借口',
  },
  {
    id: 'french_press_lazy',
    name: '法压懒人大杯',
    brew_method: 'french press',
    recipe: '咖啡粉 30g · 水温 95°C · 总水量 500ml · 浸泡4分钟',
    caffeine_mg: 180,
    time_needed: 6,
    why: '不想动脑子，法压最省力，坐等出品，大杯管够',
  },
  {
    id: 'french_press_afternoon',
    name: '法压下午场',
    brew_method: 'french press',
    recipe: '咖啡粉 20g · 水温 92°C · 总水量 350ml · 浸泡3分30秒',
    caffeine_mg: 120,
    time_needed: 6,
    why: '下午三点魔咒，法压出品醇厚，刚好顶过最后几小时',
  },
  {
    id: 'aeropress_quick',
    name: 'AeroPress 速攻版',
    brew_method: 'aeropress',
    recipe: '咖啡粉 17g · 水温 85°C · 水量 220ml · 倒置法 1分30秒',
    caffeine_mg: 110,
    time_needed: 5,
    why: '快，干净，低酸，忙着呢没时间磨蹭',
  },
  {
    id: 'moka_pot_strong',
    name: '摩卡壶浓缩替代',
    brew_method: 'moka pot',
    recipe: '咖啡粉 20g(中细研磨) · 下壶装冷水至安全阀 · 中小火',
    caffeine_mg: 130,
    time_needed: 8,
    why: '没有意式机也能喝够劲的，摩卡壶是平民英雄',
  },
  {
    id: 'cold_brew_morning',
    name: '冷萃直饮',
    brew_method: 'cold brew',
    recipe: '提前备好的冷萃原液 60ml + 冰块 + 水或牛奶 100ml',
    caffeine_mg: 150,
    time_needed: 2,
    why: '昨晚就备好了，今天直接开冰箱，聪明人才懂的超前部署',
  },
  {
    id: 'cold_brew_diluted',
    name: '冷萃稀释版',
    brew_method: 'cold brew',
    recipe: '冷萃原液 40ml + 大量冰块 + 气泡水 150ml',
    caffeine_mg: 100,
    time_needed: 2,
    why: '下午想喝又不想睡不着，稀释版恰到好处，还带点气泡的快乐',
  },
  {
    id: 'instant_emergency',
    name: '速溶应急方案',
    brew_method: 'instant',
    recipe: '速溶粉 1包 · 热水 150ml · 搅拌均匀 · 可加牛奶',
    caffeine_mg: 70,
    time_needed: 1,
    why: '手边没好器具，速溶至少能救你于水火，别嘴硬说不喝',
  },
  {
    id: 'go_buy_coffee',
    name: '出门买一杯',
    brew_method: 'none',
    recipe: '走出门口 · 找最近的咖啡馆 · 点一杯美式或拿铁',
    caffeine_mg: 150,
    time_needed: 15,
    why: '家里啥都没有，出去走走也好，顺便呼吸一下新鲜空气',
  },
  {
    id: 'drink_water',
    name: '喝水吧（认真的）',
    brew_method: 'none',
    recipe: '500ml 常温水 · 慢慢喝 · 别骗自己说咖啡能替代水',
    caffeine_mg: 0,
    time_needed: 0,
    why: '你现在根本不需要咖啡，喝咖啡只是在给焦虑浇油',
  },
  {
    id: 'decaf_night',
    name: '低因夜间版',
    brew_method: 'pour over',
    recipe: '低因咖啡粉 12g · 水温 88°C · 水量 200ml · 慢慢享受',
    caffeine_mg: 8,
    time_needed: 8,
    why: '晚上还想喝咖啡？行，低因满足你的仪式感，但别怪我没提醒你',
  },
];

// ─── 器具列表 ──────────────────────────────────────────────────────────────────

const EQUIPMENT_LIST = [
  'espresso machine',
  'pour over',
  'french press',
  'aeropress',
  'moka pot',
  'cold brew',
  'instant',
  'none',
];

// ─── 决策引擎 ──────────────────────────────────────────────────────────────────

/**
 * 根据时间段返回分类标签
 * @param {number} hour - 0~23
 * @returns {'early_morning'|'morning'|'afternoon'|'evening'|'night'}
 */
function getTimePeriod(hour) {
  if (hour >= 5 && hour < 9) return 'early_morning';
  if (hour >= 9 && hour < 14) return 'morning';
  if (hour >= 14 && hour < 18) return 'afternoon';
  if (hour >= 18 && hour < 21) return 'evening';
  return 'night';
}

/**
 * 决策引擎：根据时间段、能量值、器具列表，返回排序后的推荐方案数组
 * @param {string} timePeriod
 * @param {number} energy - 1~10
 * @param {string[]} equipment
 * @returns {object[]} 排序后的方案列表
 */
function recommend(timePeriod, energy, equipment) {
  const hasEquipment = (name) => equipment.includes(name);
  const hasAny = (...names) => names.some((n) => equipment.includes(n));
  const onlyNone = equipment.length === 1 && equipment[0] === 'none';

  // 每条规则：{ recipeId, priority, overrideWhy? }
  // priority 越小越优先
  const rules = [];

  // ── 夜间规则（最高优先级，无论能量）──
  if (timePeriod === 'night') {
    rules.push({ recipeId: 'drink_water', priority: 1, overrideWhy: '都几点了还喝咖啡？明天起不来别找我' });
    if (hasEquipment('pour over')) {
      rules.push({ recipeId: 'decaf_night', priority: 2 });
    }
    if (hasEquipment('instant')) {
      rules.push({ recipeId: 'instant_emergency', priority: 3, overrideWhy: '晚上喝速溶……随便，反正你自己的觉' });
    }
  }

  // ── 能量过高规则 ──
  if (energy >= 9) {
    rules.push({ recipeId: 'drink_water', priority: 5, overrideWhy: '能量9+还喝咖啡？你是人类还是发电机？' });
    if (hasEquipment('pour over')) {
      rules.push({ recipeId: 'pour_over_low_caf', priority: 6 });
    }
  }

  // ── 没有任何器具 ──
  if (onlyNone) {
    rules.push({ recipeId: 'go_buy_coffee', priority: 10 });
    rules.push({ recipeId: 'drink_water', priority: 11 });
  }

  // ── 早晨 6-9 点 ──
  if (timePeriod === 'early_morning') {
    if (energy < 5) {
      if (hasEquipment('espresso machine')) rules.push({ recipeId: 'double_espresso', priority: 20 });
      if (hasEquipment('moka pot')) rules.push({ recipeId: 'moka_pot_strong', priority: 21 });
      if (hasEquipment('cold brew')) rules.push({ recipeId: 'cold_brew_morning', priority: 22 });
      if (hasEquipment('aeropress')) rules.push({ recipeId: 'aeropress_quick', priority: 23 });
      if (hasEquipment('french press')) rules.push({ recipeId: 'french_press_lazy', priority: 24 });
      if (hasEquipment('pour over')) rules.push({ recipeId: 'pour_over_morning', priority: 25 });
      if (hasEquipment('instant')) rules.push({ recipeId: 'instant_emergency', priority: 26 });
    } else if (energy >= 5 && energy <= 7) {
      if (hasEquipment('pour over')) rules.push({ recipeId: 'pour_over_morning', priority: 20 });
      if (hasEquipment('aeropress')) rules.push({ recipeId: 'aeropress_quick', priority: 21 });
      if (hasEquipment('espresso machine')) rules.push({ recipeId: 'double_espresso', priority: 22 });
      if (hasEquipment('french press')) rules.push({ recipeId: 'french_press_lazy', priority: 23 });
      if (hasEquipment('moka pot')) rules.push({ recipeId: 'moka_pot_strong', priority: 24 });
    } else {
      // 能量 > 7，早上已经很亢奋
      if (hasEquipment('pour over')) rules.push({ recipeId: 'pour_over_low_caf', priority: 20 });
      if (hasEquipment('aeropress')) rules.push({ recipeId: 'aeropress_quick', priority: 21 });
      rules.push({ recipeId: 'drink_water', priority: 25, overrideWhy: '早上就这么兴奋，今天不喝咖啡也没问题' });
    }
  }

  // ── 上午 9-14 点 ──
  if (timePeriod === 'morning') {
    if (energy < 4) {
      if (hasEquipment('espresso machine')) rules.push({ recipeId: 'double_espresso', priority: 20 });
      if (hasEquipment('moka pot')) rules.push({ recipeId: 'moka_pot_strong', priority: 21 });
      if (hasEquipment('french press')) rules.push({ recipeId: 'french_press_lazy', priority: 22 });
      if (hasEquipment('cold brew')) rules.push({ recipeId: 'cold_brew_morning', priority: 23 });
      if (hasEquipment('aeropress')) rules.push({ recipeId: 'aeropress_quick', priority: 24 });
      if (hasEquipment('pour over')) rules.push({ recipeId: 'pour_over_morning', priority: 25 });
      if (hasEquipment('instant')) rules.push({ recipeId: 'instant_emergency', priority: 26 });
    } else if (energy <= 7) {
      if (hasEquipment('pour over')) rules.push({ recipeId: 'pour_over_morning', priority: 20 });
      if (hasEquipment('aeropress')) rules.push({ recipeId: 'aeropress_quick', priority: 21 });
      if (hasEquipment('espresso machine')) rules.push({ recipeId: 'espresso_ice_americano', priority: 22 });
      if (hasEquipment('french press')) rules.push({ recipeId: 'french_press_lazy', priority: 23 });
      if (hasEquipment('cold brew')) rules.push({ recipeId: 'cold_brew_morning', priority: 24 });
    } else {
      if (hasEquipment('pour over')) rules.push({ recipeId: 'pour_over_low_caf', priority: 20 });
      if (hasEquipment('cold brew')) rules.push({ recipeId: 'cold_brew_diluted', priority: 21 });
      rules.push({ recipeId: 'drink_water', priority: 25 });
    }
  }

  // ── 下午 14-18 点 ──
  if (timePeriod === 'afternoon') {
    if (energy < 4) {
      // 下午懒癌，优先冰的
      if (hasEquipment('cold brew')) rules.push({ recipeId: 'cold_brew_diluted', priority: 20, overrideWhy: '下午懒癌发作，冷萃直接喝，不用思考' });
      if (hasEquipment('espresso machine')) rules.push({ recipeId: 'espresso_ice_americano', priority: 21 });
      if (hasEquipment('french press')) rules.push({ recipeId: 'french_press_afternoon', priority: 22 });
      if (hasEquipment('moka pot')) rules.push({ recipeId: 'moka_pot_strong', priority: 23 });
      if (hasEquipment('aeropress')) rules.push({ recipeId: 'aeropress_quick', priority: 24 });
      if (hasEquipment('instant')) rules.push({ recipeId: 'instant_emergency', priority: 25, overrideWhy: '下午打工人最后的倔强，速溶续命' });
    } else if (energy <= 6) {
      if (hasEquipment('cold brew')) rules.push({ recipeId: 'cold_brew_diluted', priority: 20 });
      if (hasEquipment('pour over')) rules.push({ recipeId: 'pour_over_morning', priority: 21 });
      if (hasEquipment('aeropress')) rules.push({ recipeId: 'aeropress_quick', priority: 22 });
      if (hasEquipment('french press')) rules.push({ recipeId: 'french_press_afternoon', priority: 23 });
      if (hasEquipment('espresso machine')) rules.push({ recipeId: 'espresso_ice_americano', priority: 24 });
    } else {
      if (hasEquipment('pour over')) rules.push({ recipeId: 'pour_over_low_caf', priority: 20 });
      if (hasEquipment('cold brew')) rules.push({ recipeId: 'cold_brew_diluted', priority: 21 });
      rules.push({ recipeId: 'drink_water', priority: 25, overrideWhy: '下午能量还这么好？你今天没上班吧' });
    }
  }

  // ── 傍晚 18-21 点 ──
  if (timePeriod === 'evening') {
    if (energy < 4) {
      // 傍晚能量低，给点温柔
      if (hasEquipment('pour over')) rules.push({ recipeId: 'decaf_night', priority: 20, overrideWhy: '傍晚能量低，来杯低因暖暖的，别让咖啡因毁了今晚的睡眠' });
      if (hasEquipment('french press')) rules.push({ recipeId: 'french_press_afternoon', priority: 21, overrideWhy: '傍晚再来一杯，但今晚可能要辗转反侧了' });
      if (hasEquipment('instant')) rules.push({ recipeId: 'instant_emergency', priority: 22, overrideWhy: '傍晚速溶……你是真的在拼啊' });
      rules.push({ recipeId: 'drink_water', priority: 30, overrideWhy: '傍晚能量低建议先喝水，今晚好好睡一觉比咖啡有用' });
    } else {
      rules.push({ recipeId: 'drink_water', priority: 20, overrideWhy: '傍晚喝咖啡等于买一张失眠票，你确定吗？' });
      if (hasEquipment('pour over')) rules.push({ recipeId: 'decaf_night', priority: 21 });
    }
  }

  // ── 兜底：保证至少有推荐 ──
  if (hasEquipment('instant')) rules.push({ recipeId: 'instant_emergency', priority: 90 });
  if (hasAny('espresso machine', 'pour over', 'french press', 'aeropress', 'moka pot', 'cold brew')) {
    rules.push({ recipeId: 'go_buy_coffee', priority: 95 });
  }
  rules.push({ recipeId: 'go_buy_coffee', priority: 98 });
  rules.push({ recipeId: 'drink_water', priority: 99 });

  // 按 priority 排序，去重（保留最高优先级的同 id 规则）
  const seen = new Set();
  const sorted = rules
    .sort((a, b) => a.priority - b.priority)
    .filter((r) => {
      if (seen.has(r.recipeId)) return false;
      seen.add(r.recipeId);
      return true;
    });

  // 找到对应的 recipe 对象，并可能覆盖 why
  return sorted.map((r) => {
    const recipe = RECIPES.find((rec) => rec.id === r.recipeId);
    if (!recipe) return null;
    return r.overrideWhy ? { ...recipe, why: r.overrideWhy } : { ...recipe };
  }).filter(Boolean);
}

// ─── 输出格式化 ────────────────────────────────────────────────────────────────

function printRecommendation(rec, index) {
  const isFirst = index === 0;
  console.log('');
  if (isFirst) {
    console.log(chalk.bold.yellow('☕  今天推荐：') + chalk.bold.white(rec.name));
  } else {
    console.log(chalk.bold.cyan('☕  换一个：') + chalk.bold.white(rec.name));
  }
  console.log('');
  console.log(chalk.green('📋  配方：') + chalk.white(rec.recipe));
  console.log(chalk.red('⚡  咖啡因：') + chalk.white(`约 ${rec.caffeine_mg}mg`));
  if (rec.time_needed > 0) {
    console.log(chalk.blue('⏱   搞定时间：') + chalk.white(`${rec.time_needed} 分钟`));
  } else {
    console.log(chalk.blue('⏱   搞定时间：') + chalk.white('立刻马上'));
  }
  console.log(chalk.magenta('💡  为什么现在适合：') + chalk.white(rec.why));
  console.log('');
}

// ─── 交互式问答 ────────────────────────────────────────────────────────────────

function createRL() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function ask(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

async function main() {
  const rl = createRL();

  console.log('');
  console.log(chalk.bold.yellow('☕  Coffee Now'));
  console.log(chalk.gray('── 告诉我你现在的状态，我来决定你该喝什么 ──'));
  console.log('');

  // ── 问题 1：当前时间 ──
  const now = new Date();
  const defaultHour = now.getHours();
  const defaultMinute = now.getMinutes();
  const defaultTimeStr = `${String(defaultHour).padStart(2, '0')}:${String(defaultMinute).padStart(2, '0')}`;

  const timeInput = await ask(
    rl,
    chalk.cyan(`1. 现在几点？`) + chalk.gray(` (回车默认 ${defaultTimeStr}) `) + '> '
  );

  let hour = defaultHour;
  if (timeInput) {
    const match = timeInput.match(/^(\d{1,2})(?::(\d{2}))?$/);
    if (match) {
      hour = parseInt(match[1], 10);
      if (hour < 0 || hour > 23) {
        console.log(chalk.red('  时间格式不对，用当前时间'));
        hour = defaultHour;
      }
    } else {
      console.log(chalk.red('  时间格式不对，用当前时间'));
    }
  }

  // ── 问题 2：能量值 ──
  let energy = 5;
  while (true) {
    const energyInput = await ask(
      rl,
      chalk.cyan('2. 能量状态 1-10？') + chalk.gray(' (1=快睡着了，10=已经很亢奋) ') + '> '
    );
    const val = parseInt(energyInput, 10);
    if (!isNaN(val) && val >= 1 && val <= 10) {
      energy = val;
      break;
    }
    console.log(chalk.red('  请输入 1-10 之间的数字'));
  }

  // ── 问题 3：器具选择 ──
  console.log('');
  console.log(chalk.cyan('3. 手边有什么器具？') + chalk.gray(' (输入序号，多个用空格或逗号分隔)'));
  EQUIPMENT_LIST.forEach((item, i) => {
    console.log(chalk.gray(`   ${i + 1}. ${item}`));
  });

  let equipment = [];
  while (true) {
    const equipInput = await ask(rl, '> ');
    // 解析序号
    const nums = equipInput.split(/[\s,，]+/).map((s) => parseInt(s, 10)).filter((n) => !isNaN(n));
    if (nums.length === 0) {
      console.log(chalk.red('  请至少输入一个序号'));
      continue;
    }
    const invalid = nums.filter((n) => n < 1 || n > EQUIPMENT_LIST.length);
    if (invalid.length > 0) {
      console.log(chalk.red(`  序号 ${invalid.join(', ')} 不存在，请重新输入`));
      continue;
    }
    equipment = [...new Set(nums.map((n) => EQUIPMENT_LIST[n - 1]))];
    break;
  }

  // ── 决策 ──
  const timePeriod = getTimePeriod(hour);
  const recommendations = recommend(timePeriod, energy, equipment);

  // ── 输出第一推荐 ──
  printRecommendation(recommendations[0], 0);

  // ── 问是否换一个 ──
  if (recommendations.length > 1) {
    const again = await ask(rl, chalk.gray('要换一个方案吗？(y/n) ') + '> ');
    if (again.toLowerCase() === 'y' || again === '是') {
      printRecommendation(recommendations[1], 1);
    }
  } else {
    console.log(chalk.gray('（已经是最后一个方案了）'));
  }

  rl.close();
}

main().catch((err) => {
  console.error(chalk.red('出错了：'), err.message);
  process.exit(1);
});
