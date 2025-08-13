document.addEventListener('DOMContentLoaded', () => {
    // =========================
    // RESOURCES
    // =========================
    let resources = {
        usd: 0,
        chemicals: 0,
        energy: 0,
        reputation: 0,
        risk: 0,
        gems: 0,
        rebirthCoins: 0,
        prestigePoints: 0,
        productionMultiplier: 1
    };

    const updateResources = () => {
        document.getElementById('usd').textContent = `💰 $${Math.floor(resources.usd)}`;
        document.getElementById('chemicals').textContent = `🧪 ${Math.floor(resources.chemicals)}`;
        document.getElementById('energy').textContent = `⚡ ${Math.floor(resources.energy)}`;
        document.getElementById('reputation').textContent = `⭐ ${Math.floor(resources.reputation)}`;
        document.getElementById('risk').textContent = `🚨 ${Math.floor(resources.risk)}`;
        document.getElementById('gems-info').textContent = `💎 ${resources.gems}`;
        document.getElementById('rebirth-info').textContent = `🔹 ${resources.rebirthCoins}`;
        document.getElementById('prestige-info').textContent = `Prestige Points: ${resources.prestigePoints}`;
    };

    // =========================
    // PRODUCTS
    // =========================
    const productNames = ["WeedBud","Xanabro","Percylean","Morphizzle","Adderallium","Oxyflux","Shroomies","Cocaineo","HerbKing","LSDream","Bluntster","CrystalZ","HashHit","Ketaminix","DankLeaf","EcstasyX","Jointly","Marijuanix","PsycheShroom","WeedWhiz"];
    let products = productNames.map((name,i)=>({
        name,
        price: Math.floor(10*Math.pow(1.5,i)),
        production: Math.floor(1*Math.pow(1.3,i)),
        owned:0,
        upgrades:[],
        managers:[]
    }));

    const productList = document.getElementById('product-list');

    // create per-product upgrades (5–12) & managers (1–3)
    products.forEach(prod=>{
        // upgrades
        let upgradeCount = 5 + Math.floor(Math.random()*8);
        for(let i=0;i<upgradeCount;i++){
            let cost = Math.floor(prod.price*(1.5+i));
            let boost = Math.floor(prod.production*(1+Math.random()*i));
            let infinite = Math.random()<0.2; // 20% chance infinite
            prod.upgrades.push({
                name:`${prod.name} Upgrade ${i+1}`,
                cost,
                effect:()=>{prod.production += boost;},
                infinite
            });
        }
        // managers
        let managerCount = 1 + Math.floor(Math.random()*3);
        for(let i=0;i<managerCount;i++){
            let cost = Math.floor(prod.price*50*(i+1));
            let production = Math.floor(prod.production*(i+1)*2);
            prod.managers.push({
                name:`${prod.name} Manager ${i+1}`,
                cost,
                production,
                owned:0
            });
        }
    });

    // create buttons for products, upgrades, managers
    products.forEach(prod=>{
        let btn = document.createElement('button');
        btn.textContent = `Buy ${prod.name} ($${prod.price})`;
        btn.style.display="block"; btn.style.margin="2px 0";
        btn.addEventListener('click',()=>{
            if(resources.usd>=prod.price){
                resources.usd-=prod.price;
                prod.owned++;
                resources.chemicals+=prod.production;
                showEffect(btn,"✨");
                updateResources();
            }
        });
        productList.appendChild(btn);

        prod.upgrades.forEach(upg=>{
            let upgBtn = document.createElement('button');
            upgBtn.textContent = `${upg.name} ($${upg.cost})`;
            upgBtn.style.display="block"; upgBtn.style.margin="1px 0 1px 10px";
            upgBtn.addEventListener('click',()=>{
                if(resources.usd>=upg.cost){
                    resources.usd-=upg.cost;
                    upg.effect();
                    if(!upg.infinite){upg.cost = Math.floor(upg.cost*2);} // stackable with limit
                    showEffect(upgBtn,"💥");
                    updateResources();
                }
            });
            productList.appendChild(upgBtn);
        });

        prod.managers.forEach(mgr=>{
            let mgrBtn = document.createElement('button');
            mgrBtn.textContent = `Hire ${mgr.name} ($${mgr.cost})`;
            mgrBtn.style.display="block"; mgrBtn.style.margin="1px 0 1px 15px";
            mgrBtn.addEventListener('click',()=>{
                if(resources.usd>=mgr.cost){
                    resources.usd-=mgr.cost;
                    mgr.owned++;
                    showEffect(mgrBtn,"🤖");
                    updateResources();
                }
            });
            productList.appendChild(mgrBtn);
        });
    });

    // =========================
    // GLOBAL UPGRADES / MINIONS
    // =========================
    let upgrades = [
        {name:"Better Lab",cost:500,effect:()=>{resources.productionMultiplier*=1.5;}},
        {name:"Energy Drinks",cost:300,effect:()=>{resources.energy+=50;}},
        {name:"Reputation Boost",cost:400,effect:()=>{resources.reputation+=20;}},
        {name:"Advanced Chemistry",cost:800,effect:()=>{products.forEach(p=>p.production*=2);}},
        {name:"Automation AI",cost:1500,effect:()=>{resources.productionMultiplier*=2;}}
    ];
    const upgradeList=document.getElementById('upgrade-list');
    upgrades.forEach(upg=>{
        let btn=document.createElement('button');
        btn.textContent=`Upgrade: ${upg.name} ($${upg.cost})`;
        btn.style.display="block"; btn.style.margin="3px 0";
        btn.addEventListener('click',()=>{
            if(resources.usd>=upg.cost){resources.usd-=upg.cost; upg.effect(); showEffect(btn,"💥"); updateResources();}
        });
        upgradeList.appendChild(btn);
    });

    let minions = [
        {name:"Dealer",cost:100,production:2,owned:0},
        {name:"Lab Assistant",cost:500,production:10,owned:0}
    ];
    const automationList=document.getElementById('automation-list');
    minions.forEach(m=>{
        let btn=document.createElement('button');
        btn.textContent=`Hire ${m.name} ($${m.cost})`;
        btn.style.display="block"; btn.style.margin="3px 0";
        btn.addEventListener('click',()=>{
            if(resources.usd>=m.cost){resources.usd-=m.cost; m.owned++; showEffect(btn,"🤖"); updateResources();}
        });
        automationList.appendChild(btn);
    });

    // =========================
    // MINI-GAMES
    // =========================
    document.getElementById('hack-btn').addEventListener('click',()=>{
        let gain=Math.floor(Math.random()*100)+50;
        resources.usd+=gain; addEvent(`Hack success! +$${gain}`); updateResources();
    });
    document.getElementById('smuggle-btn').addEventListener('click',()=>{
        let riskRoll=Math.random();
        if(riskRoll<0.3){resources.risk+=20; addEvent("Smuggle failed! Risk +20 🚨");}
        else{let gain=Math.floor(Math.random()*200)+100; resources.usd+=gain; addEvent(`Smuggle success! +$${gain}`);}
        updateResources();
    });
    document.getElementById('research-btn').addEventListener('click',()=>{
        resources.chemicals+=50; addEvent("Research improved production 🧪"); updateResources();
    });

    // =========================
    // PRESTIGE & REBIRTH
    // =========================
    document.getElementById('prestige-btn').addEventListener('click',()=>{
        if(resources.usd>10000){
            let points=Math.floor(resources.usd/10000);
            resources.rebirthCoins+=points;
            resources.usd=0; resources.chemicals=0; resources.energy=0; resources.reputation=0; resources.risk=0;
            resources.productionMultiplier=1+resources.prestigePoints*0.1;
            addEvent(`Rebirthed! Earned ${points} rebirth coins 🔹`);
            updateResources();
        } else addEvent("Need at least $10,000 to rebirth ❌");
    });

    // =========================
    // GEMS & ENDLESS ACHIEVEMENTS
    // =========================
    const achievementList=document.getElementById('achievement-list');
    const achievements=[
        {name:"First Buy",condition:()=>products.some(p=>p.owned>0),awarded:false},
        {name:"Money Maker",condition:()=>resources.usd>=1000,awarded:false},
        {name:"Automation King",condition:()=>minions.some(m=>m.owned>=5),awarded:false}
    ];
    const checkAchievements=()=>{
        achievements.forEach(a=>{
            if(!a.awarded && a.condition()){
                a.awarded=true; resources.gems+=1; // reward gem
                let div=document.createElement('div'); div.textContent=`💎 ${a.name}`; achievementList.appendChild(div);
                addEvent(`Achievement unlocked: ${a.name}, +1 gem`);
            }
        });
    };
    setInterval(checkAchievements,1000);

    // =========================
    // AUTOMATIC PRODUCTION
    // =========================
    setInterval(()=>{
        products.forEach(p=>{resources.usd += p.production*p.owned*resources.productionMultiplier;});
        minions.forEach(m=>{resources.usd += m.production*m.owned*resources.productionMultiplier;});
        products.forEach(p=>p.managers.forEach(mgr=>{resources.usd += mgr.production*mgr.owned*resources.productionMultiplier;}));
        updateResources();
    },500); // super fast loop

    // =========================
    // EVENTS
    // =========================
    const eventLog=document.getElementById('event-log');
    const addEvent=(msg)=>{
        let div=document.createElement('div'); div.textContent=msg; div.style.marginBottom="3px"; eventLog.prepend(div);
    };
    const randomEvent=()=>{
        let roll=Math.random();
        if(roll<0.05){resources.risk+=15; addEvent("Cops spotted nearby! Risk +15 🚨");}
        else if(roll<0.1){let gain=Math.floor(Math.random()*200)+50; resources.usd+=gain; addEvent(`Lucky deal! +$${gain}`);}
        updateResources();
    };
    setInterval(randomEvent,8000);

    // =========================
    // HELPER EFFECT
    // =========================
    function showEffect(el,symbol){
        let span=document.createElement('span'); span.textContent=symbol; span.style.position='absolute'; span.style.color='#00ffcc';
        span.style.fontSize='24px'; span.style.opacity=1; span.style.transition="all 1s ease-out"; el.appendChild(span);
        setTimeout(()=>{span.style.transform="translateY(-30px)"; span.style.opacity=0;},50);
        setTimeout(()=>{el.removeChild(span);},1000);
    }

    updateResources();
});