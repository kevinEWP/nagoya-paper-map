const transitTimes={
  'land:ngo':['桃園 → 中部國際機場','約 2 小時 35 分','直飛航程估算'],
  'meitetsu:mt':['中部國際機場 → 名鐵名古屋','最快 28 分','μSKY 2000 系'],
  'reunion:meetup':['廣島 → JR 名古屋','約 2 小時 15 分','直達 Nozomi・N700S'],
  'bus:shira':['名古屋 → 白川鄉','約 2 小時 40 分','遊覽車估時'],
  'bus:tak':['白川鄉 → 飛驒高山','約 50 分','遊覽車估時'],
  'bus:meetup':['高山 → 名古屋','約 2 小時 45 分','遊覽車估時'],
  'meitetsu:inu':['名鐵名古屋 → 犬山遊園','約 28–38 分','車程依種別・2200 系示意'],
  'meitetsu:meetup':['犬山 → 名鐵名古屋','約 25–31 分','特急／急行・2200 系示意'],
  'meitetsu:ats':['名鐵名古屋 → 神宮前','約 6–7 分','名鐵 2200 系示意'],
  'subway:osu':['名古屋城站 → 上前津站','約 7–9 分','名城線 2000 形'],
  'subway:mitsu':['名古屋站 → 榮站','約 5 分','東山線 N1000 形'],
  'subway:mt':['榮站 → 名古屋站','約 5 分','東山線 N1000 形'],
  'meitetsu:ngo':['名鐵名古屋 → 中部國際機場','最快 28 分','μSKY 2000 系'],
  'takeoff:ngo':['中部國際機場 → 桃園','約 3 小時 35 分','參考公開直飛班表']
};
function renderTransitTime(state){
  const {id,mode,u,elapsed,from}=state;
  let trip=transitTimes[mode+':'+id];
  if(mode==='meitetsu'&&id==='meetup'&&from==='eel')trip=['神宮前 → 名鐵名古屋','約 6–7 分','名鐵 2200 系示意'];
  if(mode==='linimo'){
    trip=ease(u)<.66?['名古屋站 → 藤之丘','約 28 分','東山線 N1000 形']:
      ['藤之丘 → 愛・地球博記念公園','約 13 分','Linimo 100 形'];
  }
  if(mode==='subway'&&id==='dinner'){
    trip=ease(u)<.4?['愛・地球博記念公園 → 藤之丘','約 13 分','Linimo 100 形']:
      ['藤之丘 → 名古屋站','約 28 分','東山線 N1000 形'];
  }
  if(!trip||u>=1&&(id!=='mt'||elapsed>2.83)&&mode!=='takeoff')return;
  const [routing,time,basis]=trip, tint=modes[mode][2];
  box(68,1510,944,127,16,'rgba(253,246,226,.97)');
  box(68,1510,9,127,4,tint);
  label(routing,104,1556,30,'#293e36',750);
  label(basis,105,1606,25,'#5e685a',600);
  ctx.save();ctx.textAlign='right';
  label(time,977,1605,36,tint,780);ctx.restore();
}
