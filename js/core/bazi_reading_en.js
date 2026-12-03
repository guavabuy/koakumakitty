/**
 * 八字结果的英文解读（只在英文版 /en/ 使用）
 *
 * 这个文件是干什么的：
 *   中文版的解读文案写在 js/bazi.js 的 generateInterpretation() 里。
 *   以前英文版是"把中文短句替换成英文"，中文文案重写后替换表全部失效，英文访客看到的是中文。
 *   这里按同样的 8 段结构，直接用英文写一份，英文版不再依赖中文文案。
 *
 * 输入：BaZi.calculate() 算好的 result（日主、强弱、五行个数、生肖、十神、大运）
 * 输出：英文的 [{ title, content }]，以及大运表要用的几个英文小工具
 *
 * 注意：中文版和日文版不走这里，改这个文件不会影响它们。
 * 如果以后改了 bazi.js 里中文解读的"判断条件"（不是措辞），这里要同步改。
 */

import { TEN_GODS_EN, ZODIAC_EN, ELEMENT_EN } from './constants.js';

// ===== 基础对照表 =====

/** 十天干：拼音 + 阴阳五行 */
const STEM_EN = {
    '甲': { pinyin: 'Jiǎ', type: 'Yang Wood' },
    '乙': { pinyin: 'Yǐ', type: 'Yin Wood' },
    '丙': { pinyin: 'Bǐng', type: 'Yang Fire' },
    '丁': { pinyin: 'Dīng', type: 'Yin Fire' },
    '戊': { pinyin: 'Wù', type: 'Yang Earth' },
    '己': { pinyin: 'Jǐ', type: 'Yin Earth' },
    '庚': { pinyin: 'Gēng', type: 'Yang Metal' },
    '辛': { pinyin: 'Xīn', type: 'Yin Metal' },
    '壬': { pinyin: 'Rén', type: 'Yang Water' },
    '癸': { pinyin: 'Guǐ', type: 'Yin Water' }
};

/** 四柱标签 */
export const PILLAR_LABELS_EN = { year: 'Year Pillar', month: 'Month Pillar', day: 'Day Pillar', hour: 'Hour Pillar' };

/** 十神所在位置 */
const POSITION_EN = { '年干': 'Year Stem', '月干': 'Month Stem', '时干': 'Hour Stem' };

/** 二十四节气（顺序和 js/core/solar_terms.js 的 SOLAR_TERM_NAMES 一致） */
const SOLAR_TERMS_EN = [
    'Minor Cold', 'Major Cold', 'Start of Spring', 'Rain Water', 'Awakening of Insects', 'Spring Equinox',
    'Clear and Bright', 'Grain Rain', 'Start of Summer', 'Grain Buds', 'Grain in Ear', 'Summer Solstice',
    'Minor Heat', 'Major Heat', 'Start of Autumn', 'End of Heat', 'White Dew', 'Autumn Equinox',
    'Cold Dew', "Frost's Descent", 'Start of Winter', 'Minor Snow', 'Major Snow', 'Winter Solstice'
];

// ===== 小工具 =====

/** 五行英文名，例如 '木' → 'Wood' */
export function elementEn(el) {
    return ELEMENT_EN[el] || el;
}

/** 十神英文名，保留汉字方便对照，例如 '偏财' → 'Indirect Wealth (偏财)' */
export function tenGodEn(god) {
    return TEN_GODS_EN[god] ? `${TEN_GODS_EN[god]} (${god})` : god;
}

/** 十神英文名（短，不带汉字），大运表格子小，用这个 */
export function tenGodShortEn(god) {
    return TEN_GODS_EN[god] || god;
}

/** 把一组词连成英文列表：['Wood','Fire','Earth'] → 'Wood, Fire and Earth' */
function joinEn(list) {
    if (list.length <= 1) return list.join('');
    return `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
}

/** 从一组里随机挑一个（猫咪总结用，中文版也是随机的） */
function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
}

// ===== 1. 日主特质 =====

const DAY_MASTER_EN = {
    '甲': `🌳 The Towering Tree

Core nature: 甲 is Yang Wood, a tall tree growing straight toward the sky. You are upright, kind and dependable. You hold to your principles and do not bend easily.

💼 Work that suits you: roles that call for leadership and decisions, such as management, founding a business or teaching. People lean on you the way a team leans on its strongest pillar.

💕 Relationships: sincere, but sometimes stubborn. Listening more will help. In love you are reliable; just watch that you do not take over.

✨ Tip: a tree needs sunlight and water. Time in nature recharges you.`,

    '乙': `🌿 The Flower and the Vine

Core nature: 乙 is Yin Wood, soft like flowers, grass and climbing vines. You are gentle, perceptive and flexible, and you know how to win by yielding.

💼 Work that suits you: art and design, copywriting, counselling, gardening or beauty work, anything that needs a fine sense of feeling. You adapt quickly and find your place almost anywhere.

💕 Relationships: you read people well and are easy to like. You can lean on others too much, so practise making your own decisions. In love you are tender and a good listener.

✨ Tip: a vine is soft but very hard to break. When things get difficult, do not give up early. You are tougher than you think.`,

    '丙': `☀️ The Sun

Core nature: 丙 is Yang Fire, bright like the sun. You are warm, open and infectious, and you tend to end up at the centre of the room.

💼 Work that suits you: public relations, sales, performing, teaching and training, anything that rewards expression and energy. You have natural stage presence.

💕 Relationships: lots of friends and an easy social life. You can shine so brightly that you miss how others feel. In love you burn hot, so remember to give your partner space.

✨ Tip: even the sun sets. Rest and steady your moods so you do not burn yourself out.`,

    '丁': `🕯️ The Candle Flame

Core nature: 丁 is Yin Fire, a warm candle in a dark room. You are gentle, careful and insightful, and you see what lies underneath things.

💼 Work that suits you: research, writing, psychology, traditional medicine, any work that rewards deep thought. You do your best work out of the spotlight, supporting from behind the scenes.

💕 Relationships: quiet on the outside, warm inside. Few friends, but close ones. In love you are thoughtful and romantic, and good at small surprises.

✨ Tip: a small flame can still show the way. Trust your intuition. Your insight is your greatest strength.`,

    '戊': `⛰️ The Mountain

Core nature: 戊 is Yang Earth, a great mountain. You are solid, steady and reliable. Friends describe you as the one they can count on.

💼 Work that suits you: property, construction, investment, administration, fields built on stability and trust. You make people feel safe, and you do well in careers that grow slowly over many years.

💕 Relationships: trustworthy, though sometimes slow to react and shy about feelings. In love you are a dependable partner. Say what you feel out loud more often.

✨ Tip: the mountain does not move, and everything rests on it. Your steadiness anchors the people around you. Let yourself be playful now and then.`,

    '己': `🌾 The Garden Soil

Core nature: 己 is Yin Earth, rich soil in a field. You are accepting, practical and attentive to detail, and you make room for all kinds of people.

💼 Work that suits you: farming and food, hospitality, service work, human resources, anything that needs care and patience. You are good at growing and looking after others, which makes you a natural coordinator.

💕 Relationships: understanding and easy to confide in. You can worry about others too much, so learn when to let go. In love you are attentive. Remember your own needs too.

✨ Tip: soil is not showy, but everything grows from it. What you give will come back to you.`,

    '庚': `⚔️ The Sword

Core nature: 庚 is Yang Metal, a sharp blade. You are firm, decisive and bold. You act fast and do not drag things out.

💼 Work that suits you: law, finance, the military or police, surgery, work that demands clear decisions. You can make hard calls, and you do well in competitive fields.

💕 Relationships: direct, with no patience for hints. Your edge can hurt people without your meaning to. In love, learn to soften. Meeting force with force rarely solves anything.

✨ Tip: a sword needs a sheath. Knowing when to put the edge away is part of your strength.`,

    '辛': `💎 The Jewel

Core nature: 辛 is Yin Metal, fine jewellery and polished jade. You are sharp, refined and tasteful, with your own strong sense of beauty.

💼 Work that suits you: jewellery design, financial analysis, brand strategy, art appraisal, work that needs a precise eye. You aim for perfection and fit well in high-end, carefully made things.

💕 Relationships: cool on the outside, soft inside. A small circle of well-chosen friends. In love you are selective, but once you commit you give everything.

✨ Tip: a gem only shines after it has been cut and polished. Hardship is part of what makes you bright.`,

    '壬': `🌊 The River

Core nature: 壬 is Yang Water, a great river in motion. You are clever, quick and adaptable, with a lively mind full of ideas.

💼 Work that suits you: trade, logistics, media, technology, anything that rewards flexibility. You spot openings early and do well where things flow and change.

💕 Relationships: friends everywhere and strong social skills. You can change direction so often that people find you hard to pin down. In love, practise staying with one thing.

✨ Tip: a river runs free, but it still needs banks. Finding your direction lets you get twice as far with half the effort.`,

    '癸': `💧 The Rain and Dew

Core nature: 癸 is Yin Water, gentle rain and morning dew that feed everything they touch. You are sensitive, imaginative and have a rich inner world.

💼 Work that suits you: writing, counselling, performing arts, healing work, fields that rely on perception. Your intuition is sharp, and you do well where influence is quiet and gradual.

💕 Relationships: you listen and understand, and people come to you for support. You can be oversensitive and overthink. In love you feel deeply. Learn to protect yourself too.

✨ Tip: rain is small, but it keeps everything alive. Do not underestimate what you can do. The world needs your gentleness.`
};

// ===== 2. 命格强弱 =====

const STRENGTH_EN = {
    '身强': `💪 A Strong Day Master

What it means: your chart has plenty of energy that supports you. Think of a person with lots of stamina and confidence, who can sometimes come on too strong.

How to balance it:
• At work: you suit independent ventures and competitive fields. Teamwork is the skill to practise.
• In daily life: spend your energy on purpose. Sport, travel and learning new skills all help.
• In attitude: let yourself yield and listen. You do not have to come first in everything.

🎨 Lucky direction: lean toward the colours and directions of the elements that draw on or restrain your own element (see the Five Elements section).`,

    '中和': `☯️ A Balanced Chart

What it means: good news. Your chart is fairly even, with the five elements spread out well. This is the pattern traditional readers like most to see: steady, with quiet good fortune.

How to live with it:
• At work: steady growth suits you. There is no need to take big risks.
• In daily life: keep the rhythm you have and let things unfold.
• In attitude: take things as they come and adjust a little as each year's luck changes.

🎨 Lucky direction: simply keep the balance. If one element is on the light side, add a little of it.`,

    '身弱': `🌱 A Weak Day Master

What it means: your chart has less energy supporting you. Picture a young sapling that needs extra sunlight and water to grow. "Weak" describes the balance of your chart, not your character.

How to balance it:
• At work: partner with others and use the strength of a team. Avoid going it alone.
• In daily life: rest well, look after your health and do not overwork. Let others carry part of the load.
• In attitude: rely on mentors and friends. You do not have to shoulder everything yourself.

🎨 Lucky direction: lean toward the colours and directions of the elements that feed and support your own element (see the Five Elements section).`
};

// ===== 3. 五行调节 =====

const ELEMENT_REMEDY_EN = {
    '木': '🌳 To add Wood: wear green, spend time around plants and trees, keep houseplants at home, consider work in education, culture or the environment, and face east.',
    '火': '🔥 To add Fire: wear red or purple, get more sunlight, bring warm colours into your home, consider work in media, energy or food, and face south.',
    '土': '⛰️ To add Earth: wear yellow or brown, get your hands in the ground (hiking, gardening), keep ceramics at home, consider work in property, construction or farming, and favour the centre, northeast or southwest.',
    '金': '⚔️ To add Metal: wear white or gold, wear gold or silver jewellery, keep metal craft pieces at home, consider work in finance, engineering or tech, and face west.',
    '水': '💧 To add Water: wear black or blue, drink more water, walk by rivers or the sea, keep a fish tank or water feature at home, consider work in trade, logistics or consulting, and face north.'
};

function elementsAdviceEn(elements) {
    const missing = Object.entries(elements).filter(([, count]) => count === 0).map(([el]) => el);
    const weak = Object.entries(elements).filter(([, count]) => count === 1).map(([el]) => el);

    if (missing.length > 0) {
        const names = joinEn(missing.map(elementEn));
        return `⚠️ Missing: ${names}

Your eight characters contain no ${names}. It can help to bring some into your life:

${missing.map(el => ELEMENT_REMEDY_EN[el]).join('\n\n')}

💡 A gentle note: balancing the elements is a way of adjusting everyday life. There is no need to force it. Let it fit in naturally.`;
    }

    if (weak.length > 0) {
        const names = joinEn(weak.map(elementEn));
        return `📉 On the light side: ${names}

Your chart has only a little ${names}. You can strengthen ${weak.length > 1 ? 'them' : 'it'} a bit:

${weak.map(el => ELEMENT_REMEDY_EN[el]).join('\n\n')}

💡 A gentle note: light does not mean missing, only that there is less of it. A little is enough.`;
    }

    return `✨ All Five Elements in Balance

Good news. The five elements are spread evenly through your chart, which is a strong foundation.

💡 To keep it that way:
• Wear any colour you like. There is no need to favour one.
• Keep a varied life and mix with different people and things.
• Go with the flow. You do not need any special adjustment.`;
}

// ===== 4. 生肖 =====

const ZODIAC_EMOJI = {
    '鼠': '🐭', '牛': '🐮', '虎': '🐯', '兔': '🐰', '龙': '🐲', '蛇': '🐍',
    '马': '🐴', '羊': '🐑', '猴': '🐵', '鸡': '🐔', '狗': '🐕', '猪': '🐷'
};

const ZODIAC_INFO_EN = {
    '鼠': `🌟 Character: quick-witted, alert and good at seizing chances. You notice what others miss and find a way through complicated situations.

💼 Career: money luck is good. You suit finance, trade, technology and other fields that reward fast thinking. You have the makings of a founder, as long as you do not gamble.

💕 Love: warm and proactive, though sometimes too calculating. A little more romance and a little less tallying will serve you well.

🍀 Luck tip: metal jewellery supports you, and working with a Dragon or a Monkey tends to bring good fortune.`,

    '牛': `🌟 Character: grounded, determined and someone who finishes what they start. You do not look for shortcuts. You believe you reap what you sow.

💼 Career: work that needs patience and persistence, such as farming, construction or long-term investing. Your luck improves with age, and early hard work pays off.

💕 Love: loyal and devoted, but reserved in showing it. Say what you feel so your partner does not have to guess.

🍀 Luck tip: wearing red lifts your energy, and working with a Snake or a Rooster helps your luck.`,

    '虎': `🌟 Character: brave, confident and a natural leader with real presence. You take risks, do not fear a challenge, and end up at the heart of the team.

💼 Career: management, starting a business, the military or police, anything that needs nerve. You are ambitious. Watch your impulses and hear other people out.

💕 Love: you like to lead in a relationship. Respect your partner and give them room.

🍀 Luck tip: wooden accessories help balance your energy, and working with a Horse or a Dog brings good luck.`,

    '兔': `🌟 Character: gentle, kind, careful and considerate. You dislike conflict, smooth over disagreements and are very well liked.

💼 Career: art, culture, diplomacy and service work, anything that needs delicate communication. Because people like you, help tends to arrive when you need it.

💕 Love: tender and sensitive, with a deep care for harmony at home. You can read too much into things. A little more trust goes a long way.

🍀 Luck tip: green plants at home support you, and working with a Goat or a Pig goes smoothly.`,

    '龙': `🌟 Character: striking, ambitious and born with a main-character glow. You are not content to stand still and want to build something big.

💼 Career: you attract helpful people, and you suit leadership or running your own venture. You inspire others, and they are willing to follow.

💕 Love: serious about love, with high standards, looking for a true match. Lower your guard and meet each relationship sincerely.

🍀 Luck tip: gold and silver jewellery strengthens your presence, and working with a Rat or a Monkey can bring unexpected rewards.`,

    '蛇': `🌟 Character: sharp, far-sighted and wise. Calm on the surface with a detailed plan underneath. You do not go into anything unprepared.

💼 Career: research, finance, strategy, work that rewards deep thinking. You spot opportunities and tend to act at exactly the right moment.

💕 Love: devoted but reserved, which can make you seem mysterious. Be more open and take the first step more often.

🍀 Luck tip: jade supports your luck, and working with an Ox or a Rooster goes more smoothly.`,

    '马': `🌟 Character: passionate, freedom-loving and full of drive. You hate being tied down, you are a natural socialiser and you have friends everywhere.

💼 Career: sales, travel, media, anything that needs energy and contact with people. You suit roles that keep you moving and meeting new things.

💕 Love: you love with fire, though you can chase novelty. Learn to settle and cherish the person in front of you.

🍀 Luck tip: wearing red boosts your energy, and working with a Tiger or a Dog keeps good luck close.`,

    '羊': `🌟 Character: gentle, kind and artistic, with deep feelings. You are sensitive and imaginative, with your own eye for beauty.

💼 Career: art, design, education, service work, anything that needs sensitivity. You do your best in a tolerant, understanding environment.

💕 Love: sincere and wholehearted, wanting to be cared for and understood. Build your independence so you do not lean on others too much.

🍀 Luck tip: keeping a small pet lifts your fortune, and working with a Rabbit or a Pig brings harmony.`,

    '猴': `🌟 Character: clever, multi-talented and extremely adaptable. You are full of ideas and are the brains of any team.

💼 Career: technology, creative work, performing, anything that needs fresh thinking. Stay focused and avoid spreading yourself too thin.

💕 Love: lively and fun, but changeable. Settle down a little and give your partner a greater sense of security.

🍀 Luck tip: crystal jewellery supports your luck, and working with a Rat or a Dragon makes sparks fly.`,

    '鸡': `🌟 Character: hard-working, responsible and attentive to appearance and detail. You chase perfection and do things properly, which makes you a reliable partner.

💼 Career: accounting, law, media, work that needs precision and accountability. Recognition comes easily. Keep an eye on your working relationships.

💕 Love: serious and responsible, but sometimes too critical. Learn to accept your partner's small flaws.

🍀 Luck tip: wearing gold or white lifts your fortune, and working with an Ox or a Snake helps you both succeed.`,

    '狗': `🌟 Character: loyal, upright and fair, someone people can trust. You value friends and family, and everyone knows you as one of the good ones.

💼 Career: law, charity and service work, fields that need a sense of justice and duty. You are the dependable backbone of a team.

💕 Love: faithful and devoted, guarding the people you love with everything you have. You can be stubborn. A little flexibility helps.

🍀 Luck tip: get outdoors and into nature, and you will find an easy rhythm working with a Tiger or a Horse.`,

    '猪': `🌟 Character: honest, kind, optimistic and blessed with good fortune. You do not keep score, you treat people sincerely and you are easy to be around.

💼 Career: food, entertainment, service work, anything that needs warmth. Money luck is good, and gains often come from places you did not expect.

💕 Love: very accepting, and you give a lot to your family. Just make sure nobody takes advantage of your kindness.

🍀 Luck tip: a tidy home helps draw in wealth, and working with a Rabbit or a Goat is a real pleasure.`
};

// ===== 5. 十神 =====

const TEN_GOD_MEANING_EN = {
    '比肩': '🤝 Stands for siblings, friends and peers who compete with you. With this star you are loyal and have many friends, and you also feel competitive pressure.',
    '劫财': '⚡ Stands for competition, rivalry and a taste for risk. With this star you dare to go for it. Watch your finances, because money can slip away.',
    '食神': '🍜 Stands for talent, good food and enjoying life. With this star you have an artistic gift, love to eat well and keep a high quality of life.',
    '伤官': '💫 Stands for creativity, rebellion and the urge to perform. With this star you are bright and gifted, but your sharp tongue can offend people.',
    '偏印': '📚 Stands for unusual knowledge, inspiration and special skills. With this star you think differently and suit niche fields of study.',
    '正印': '🎓 Stands for education, protection from elders and helpful mentors. With this star you are respected and tend to be lifted up by seniors.',
    '偏官': '⚔️ Also called Seven Killings (七杀). Stands for authority, pressure and challenge. With this star you can lead, and you also carry heavy pressure, so learn to release it.',
    '正官': '👔 Stands for career, reputation and social standing. With this star you respect rules and do well inside established organisations.',
    '偏财': '💰 Stands for windfalls, investments and popularity. With this star money luck is good, though it can go as quickly as it comes.',
    '正财': '💵 Stands for steady income, salary and wealth earned properly. With this star you manage money well and your income is stable.'
};

function tenGodsEn(tenGods) {
    let content = `🌟 Your Ten Gods\n\n`;

    tenGods.forEach(god => {
        const stem = STEM_EN[god.stem];
        const stemNote = stem ? `${god.stem} ${stem.type}` : god.stem;
        content += `${POSITION_EN[god.position] || god.position} (${stemNote}) → ${tenGodEn(god.god)}\n`;
        content += `${TEN_GOD_MEANING_EN[god.god] || ''}\n\n`;
    });

    // 找出出现次数最多的十神（和中文版同样的算法）
    const counts = {};
    tenGods.forEach(god => { counts[god.god] = (counts[god.god] || 0) + 1; });
    const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (dominant) {
        content += `\n💡 ${tenGodEn(dominant[0])} stands out in your chart, and it will shape your character and your luck in an important way.`;
    }
    return content;
}

// ===== 6. 事业财运 =====

const CAREER_EN = {
    '甲': { industry: 'education, culture, environmental work, landscaping, timber', direction: 'East' },
    '乙': { industry: 'floristry, fashion design, copywriting, consulting', direction: 'East' },
    '丙': { industry: 'media, energy, food and dining, performing, electricity', direction: 'South' },
    '丁': { industry: 'research, counselling, traditional medicine, writing', direction: 'South' },
    '戊': { industry: 'property, construction, mining, agriculture', direction: 'Centre / close to home' },
    '己': { industry: 'service work, food and dining, human resources, warehousing', direction: 'Centre / close to home' },
    '庚': { industry: 'finance, law, machinery, computer hardware', direction: 'West' },
    '辛': { industry: 'jewellery, financial analysis, brand strategy, medical devices', direction: 'West' },
    '壬': { industry: 'trade, logistics, travel, software, media', direction: 'North' },
    '癸': { industry: 'creative arts, counselling, fisheries, wine and spirits', direction: 'North' }
};

function careerEn(dayMaster, strengthLevel, tenGods) {
    const career = CAREER_EN[dayMaster] || { industry: 'a wide range of fields', direction: 'wherever life takes you' };

    let content = `💼 Career Direction\n\n`;
    content += `✨ Fields that suit you: ${career.industry}\n\n`;
    content += `🧭 Favourable direction: ${career.direction}\n\n`;

    if (strengthLevel === '身强') {
        content += `💪 Career advice for a strong Day Master:\n`;
        content += `• You have energy to spare, so you suit founding a business or a leadership post\n`;
        content += `• You can choose a competitive field. You have what it takes to stand out\n`;
        content += `• Take on work that uses up your energy, and point that energy in the right direction\n`;
        content += `• Go after opportunities. Do not play it too safe\n\n`;
    } else if (strengthLevel === '身弱') {
        content += `🌱 Career advice for a weak Day Master:\n`;
        content += `• Join an established team or a large company and grow with the strength of the platform\n`;
        content += `• Build relationships with mentors and borrow their momentum. Do not go it alone\n`;
        content += `• Choose a stable career path and avoid high-risk ventures\n`;
        content += `• Rest and look after your health. Keeping your energy up is what takes you far\n\n`;
    } else {
        content += `⚖️ Career advice for a balanced chart:\n`;
        content += `• Your development is even, so either a business of your own or a job can work\n`;
        content += `• Choose a direction by what interests you and let it unfold\n`;
        content += `• Grow steadily. There is no need to take big risks\n`;
        content += `• Adjust course a little as each year's luck changes\n\n`;
    }

    content += `💰 Wealth\n\n`;

    // 十神里有没有财星（和中文版同样的判断）
    const hasWealth = tenGods.some(g => g.god === '正财' || g.god === '偏财');
    if (hasWealth) {
        content += `🎉 A wealth star appears in your chart, which is a good foundation for money luck.\n`;
        content += `• Strong Direct Wealth (正财): steady income. A regular job is a good way to build savings\n`;
        content += `• Strong Indirect Wealth (偏财): windfalls are possible, and investing suits you\n\n`;
    } else {
        content += `📊 The wealth stars are not prominent in your chart, so money comes through effort.\n`;
        content += `• Advice: focus on building your skills and let your ability earn your wealth\n`;
        content += `• Speculation does not suit you. Slow and steady works better\n\n`;
    }

    content += `💡 Luck tip: spend time with people who work in the fields that suit you. A helpful person may already be nearby.`;
    return content;
}

// ===== 7. 健康养生 =====

const HEALTH_EN = {
    '木': {
        organ: 'liver and gallbladder, eyes, tendons',
        weak: 'pent-up tension, tired eyes, stiff muscles and joints',
        advice: 'eat plenty of green vegetables, keep your mood light, avoid late nights and do stretching exercise'
    },
    '火': {
        organ: 'heart, small intestine, circulation',
        weak: 'restlessness, poor sleep with vivid dreams, blood-pressure trouble',
        advice: 'keep an even temper, avoid getting worked up, go easy on spicy food and drink plenty of water'
    },
    '土': {
        organ: 'stomach and spleen, muscles, mouth',
        weak: 'poor digestion, low appetite, slack muscles',
        advice: 'eat at regular times, go easy on raw and cold food, and exercise to strengthen digestion'
    },
    '金': {
        organ: 'lungs, large intestine, skin',
        weak: 'breathing trouble, sensitive skin, constipation',
        advice: 'get plenty of fresh air, keep your skin clean and eat foods that are gentle on the lungs'
    },
    '水': {
        organ: 'kidneys, bladder, bones',
        weak: 'fatigue, an aching lower back and knees, urinary trouble',
        advice: 'avoid overwork, get enough sleep and eat dark-coloured foods such as black beans and black sesame'
    }
};

function healthEn(dayMasterElement, elements) {
    const health = HEALTH_EN[dayMasterElement];

    let content = `🏥 What to Look After\n\n`;
    content += `🔍 Your Day Master belongs to ${elementEn(dayMasterElement)} (${dayMasterElement}).\n\n`;
    content += `📍 Linked in traditional Chinese medicine to: ${health.organ}\n\n`;
    content += `⚠️ Tradition says to watch for: ${health.weak}\n\n`;
    content += `💊 Wellness advice: ${health.advice}\n\n`;

    const missing = Object.entries(elements).filter(([, count]) => count === 0).map(([el]) => el);
    if (missing.length > 0) {
        content += `\n🌿 For the Elements You Are Missing\n\n`;
        missing.forEach(el => {
            const h = HEALTH_EN[el];
            content += `No ${elementEn(el)} → look after your ${h.organ}: ${h.advice}.\n\n`;
        });
    }

    content += `\n🍂 Through the Seasons\n\n`;
    content += `• Spring (Wood rises): care for the liver and eyes, eat more greens\n`;
    content += `• Summer (Fire rises): calm the heart and mind, keep cool\n`;
    content += `• Late summer and the turn of each season (Earth rises): support digestion, eat regularly\n`;
    content += `• Autumn (Metal rises): keep the lungs moist, eat more white foods such as pear and lily bulb\n`;
    content += `• Winter (Water rises): keep warm, go to bed early and rise late\n\n`;
    content += `This is traditional five-element wellness lore, not medical advice. See a doctor for any health concern.`;
    return content;
}

// ===== 8. 猫咪小总结 =====

const CAT_FACES = ['(=^･ω･^=)', '(=´∇｀=)', '(=ＴェＴ=)', '(=^-ω-^=)', 'ฅ^•ﻌ•^ฅ', '(^・ω・^)', '₍˄·͈༝·͈˄₎'];
const CAT_ENDINGS = [' meow~', ' nya~', ' purr~', ', meow!', ' mew~'];

const ELEMENT_TRAIT_EN = {
    '木': 'You are a gentle little sapling with a strong core',
    '火': 'You are a warm, bright little flame',
    '土': 'You are a steady little hill people can rely on',
    '金': 'You are a sparkling little gem',
    '水': 'You are a quick, clever little stream'
};

function catSummaryEn(result) {
    const face = pick(CAT_FACES);
    const end = pick(CAT_ENDINGS);
    const zodiac = ZODIAC_EN[result.zodiac] || result.zodiac;
    const strength = result.dayMasterStrength.level;

    let summary = `${face}\n\n`;
    summary += `All done! Kitty has finished reading your chart${end}\n\n`;
    summary += `🐾 Kitty's verdict:\n\n`;
    summary += `🌟 ${ELEMENT_TRAIT_EN[result.dayMasterElement]}${end}\n\n`;

    if (strength === '身强') {
        summary += `💪 You are brimming with energy, like Kitty after a full bowl of dried fish${end} Put the extra energy somewhere useful, or you will end up like Kitty doing zoomies at 3 a.m.\n\n`;
    } else if (strength === '身弱') {
        summary += `🌱 You need plenty of rest and recharging, the way Kitty needs to lie in the sun${end} Ask good people for help, and do not carry everything by yourself.\n\n`;
    } else {
        summary += `☯️ Your chart is beautifully balanced. Kitty is jealous${end} Keep doing what you are doing. Letting things unfold is the best plan.\n\n`;
    }

    summary += `🐾 As a lovely little ${zodiac}, you have real charm. Kitty can tell${end}\n\n`;

    const encouragements = [
        `Remember, your fate is in your own hands. Kitty believes in you${end}`,
        `Whatever the chart says, people who work hard are rarely unlucky for long${end}`,
        `Kitty has done the maths. The rest is up to you. Go for it${end}`,
        `Whatever comes your way, Kitty will be right here${end}`,
        `That is all for today's reading. Remember to enjoy each day${end}`
    ];
    summary += `✨ ${pick(encouragements)}\n\n`;

    summary += `🐱 Kitty's note: this reading is for fun and reflection. Please do not use it for big decisions about marriage, money or anything else that matters. BaZi is an ancient study, and Kitty follows the Tian Ji (天纪) approach taught by Master Ni Haixia. Fate can change. Your choices and your effort are what count.\n\n`;
    summary += `${face} Come back and play with Kitty soon! ✿✿ヽ(°▽°)ノ✿`;
    return summary;
}

// ===== 对外：生成 8 段英文解读 =====

/**
 * 生成英文版八字解读
 * @param {Object} result - BaZi.calculate() 的结果
 * @returns {Array<{title: string, content: string}>} 8 段解读，顺序和中文版一致
 */
export function generateInterpretationEn(result) {
    const stem = STEM_EN[result.dayMaster];
    const dayMasterHeader = stem
        ? `Your Day Master is ${result.dayMaster} (${stem.pinyin}), ${stem.type}.\n\n`
        : '';

    return [
        { title: 'Your Day Master', content: dayMasterHeader + (DAY_MASTER_EN[result.dayMaster] || '') },
        { title: 'Chart Strength', content: STRENGTH_EN[result.dayMasterStrength.level] || '' },
        { title: 'Five Elements Balance', content: elementsAdviceEn(result.elements) },
        {
            title: 'Your Zodiac Sign',
            content: `Year of the ${ZODIAC_EN[result.zodiac] || result.zodiac} ${ZODIAC_EMOJI[result.zodiac] || ''}\n\n${ZODIAC_INFO_EN[result.zodiac] || ''}`
        },
        { title: 'Ten Gods', content: tenGodsEn(result.tenGods) },
        { title: 'Career & Wealth', content: careerEn(result.dayMaster, result.dayMasterStrength.level, result.tenGods) },
        { title: 'Health & Wellness', content: healthEn(result.dayMasterElement, result.elements) },
        { title: "🐱 Kitty's Summary", content: catSummaryEn(result) }
    ];
}

// ===== 对外：大运表的英文说明 =====

/**
 * 起运信息的英文说明（直接用算好的数字拼，不再从中文句子里替换）
 * @param {Object} qiYun - DaYunCalculator 返回的 qiYun
 */
export function describeQiYunEn(qiYun) {
    const term = SOLAR_TERMS_EN[qiYun.targetTermIndex] || '';
    const days = Math.round(qiYun.daysDiff);
    const months = qiYun.startAgeMonths > 0 ? `, ${qiYun.startAgeMonths} month${qiYun.startAgeMonths > 1 ? 's' : ''}` : '';
    const way = qiYun.direction === 'forward' ? 'Counting forward' : 'Counting backward';
    return ` ${way}, your birth is ${days} day${days === 1 ? '' : 's'} from the solar term ${term}. Your luck cycles begin at ${qiYun.startAge} year${qiYun.startAge === 1 ? '' : 's'}${months} old.`;
}

/**
 * 大运方向的英文说明
 * @param {Object} direction - DaYunCalculator 返回的 direction
 */
export function describeDirectionEn(direction) {
    const year = direction.yearYinYang === '阳' ? 'Yang' : 'Yin';
    const gender = direction.gender === '男' ? 'male' : 'female';
    const way = direction.direction === 'forward' ? 'forward' : 'backward';
    return ` Born in a ${year} year, ${gender}: the cycles run ${way}.`;
}

/** 大运每一步的年龄段，例如 'Ages 3–12' */
export function ageRangeEn(dy) {
    return `Ages ${dy.startAge}–${dy.endAge}`;
}
