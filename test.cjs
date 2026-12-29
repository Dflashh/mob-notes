const fs=require("fs"),assert=require('assert')
const vm=require("vm")
const {mobs,items,recipes}=vm.runInNewContext(fs.readFileSync('data.js','utf8')+'DB')
assert.equal(Object.keys(mobs).length,91)
const src=new Set
for(const [x,m] of Object.entries(mobs)){
 assert(m.name&&m.place&&m.desc&&m.en)
 for(const [i,n,stats] of m.drops){
  src.add(i);assert(items[i]);assert.equal(4,stats.length)
  for(const [p,s] of stats)assert(p>0&&p<=100&&s)
 }
}
for(const [o,t,a,n,d,e] of recipes){
 assert(items[o]&&n>0&&a.length<=9&&a.concat(e).every(i=>!i||items[i])&&a.concat(e).some(i=>src.has(i)))
}
for(const [m,i,p,p3] of [['wither_skeleton','wither_skeleton_skull',2.5,5.5],['zombie','iron_ingot',.833,1.833],['spider','spider_eye',33.333,88.889],['blaze','blaze_rod',50,91.667],['drowned','trident',8.5,11.5],['witch','stick',33.488,44.915]]){
 const stats=mobs[m].drops.find(v=>v[0]===i)[2];assert.equal(stats[0][0],p);assert.equal(stats[3][0],p3)
}
console.log(src.size,recipes.length)
