/* Shared controls for the room, cart, import review and booking summary.
 * The existing calculators own every price, discount, extra and duration. */
(() => {
  'use strict';
  const en = document.documentElement.lang.startsWith('en');
  const label = (hu,english) => en ? english : hu;
  const controls = list => [...list.querySelectorAll('.ec-qty')];

  function stepper(list, row, id, count, name, change, min=0) {
    const group = document.createElement('div');
    group.className = 'ec-qty';
    group.dataset.qty = id;
    group.setAttribute('role','group');
    group.setAttribute('aria-label',name + label(' mennyisége',' quantity'));
    const number = document.createElement('b');
    number.setAttribute('aria-live','polite');
    number.textContent = String(count);
    function button(delta) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.adjust = String(delta);
      btn.textContent = delta < 0 ? '−' : '+';
      btn.disabled = delta < 0 ? count <= min : count >= 99;
      const action = delta > 0 ? label('Eggyel több','Increase quantity')
        : count === 1 && !min ? label('Eltávolítás','Remove') : label('Eggyel kevesebb','Decrease quantity');
      btn.setAttribute('aria-label',action + ' · ' + name);
      btn.onclick = () => {
        if (!group.isConnected || btn.disabled) return;
        const index = controls(list).indexOf(group);
        change(delta);
        // A price update replaces the rows, including the button that was pressed.
        queueMicrotask(() => queueMicrotask(() => {
          if (!list.isConnected || list.closest('dialog:not([open])')) return;
          const all = controls(list);
          const target = all.find(el=>el.dataset.qty===id) || all[index] || all[index-1];
          const next = target?.querySelector('[data-adjust="'+delta+'"]:enabled') ||
            target?.querySelector('button:enabled') || list.closest('dialog')?.querySelector('.ec-cart-close') ||
            list.closest('[data-studio-configurator]')?.querySelector('[data-reset]') ||
            document.getElementById('count-'+id)?.parentElement.querySelector('button:last-child');
          next?.focus({preventScroll:true});
        }));
      };
      return btn;
    }
    group.append(button(-1),number,button(1));
    const remove = row.querySelector('[data-remove-item]');
    if (remove) {
      const actions = document.createElement('div');
      actions.className = 'ec-qty-actions';
      row.append(actions);
      actions.append(group,remove);
    } else row.append(group);
  }

  function observe(list, mount) {
    if (!list) return;
    function sync() {
      for (const row of list.children) if (!row.querySelector('.ec-qty')) mount(row);
    }
    new MutationObserver(sync).observe(list,{childList:true});
    sync();
  }

  // Keys are the booking system's round-trip identifiers. Display one-way distances.
  const zones = [
    ['belvaros','Belváros','Town centre'], ['kulso','Külváros','Outskirts'],
    ['20km','10 km-ig','Up to 10 km'], ['40km','20 km-ig','Up to 20 km'],
    ['80km','40 km-ig','Up to 40 km']
  ];
  function travelSelect(where,change) {
    const field = document.createElement('label');
    field.className='ec-zone';
    const title=document.createElement('span');
    title.textContent=label('Kiszállási körzet','Travel zone');
    const select=document.createElement('select');
    select.dataset.travel=where;
    const prompt=new Option(label('Válassz körzetet','Choose a zone'),'');
    prompt.disabled=true;
    select.add(prompt);
    for(const [id,hu,eng] of zones){
      const amount=window.EcoStudioConfig.zones[id].fee;
      const price=amount.toLocaleString(en?'en-GB':'hu-HU')+label(' Ft',' HUF');
      select.add(new Option(label(hu,eng)+' · '+price,id));
    }
    select.onchange=()=>change(select.value);
    field.append(title,select);
    return {field,select};
  }
  function studioZones(root) {
    const actual=root.querySelector('[data-zone]');
    const set=value=>{
      actual.value=value;
      actual.dispatchEvent(new Event('change',{bubbles:true}));
    };
    const city=travelSelect('summary',set),cart=travelSelect('cart',set);
    root.querySelector('.med-config-breakdown').after(city.field);
    document.querySelector('.ec-cart-list ul')?.after(cart.field);
    const sync=()=>{
      city.select.value=cart.select.value=actual.value;
    };
    new MutationObserver(sync).observe(root.querySelector('.med-config-total'),{childList:true});
    // Győr used to start with a preselected district, before an address was known.
    if(actual.value==='belvaros' && !root.ecoStudioConfigurator.snapshot().items.length)set('');
    sync();
  }
  function bookingZones(details) {
    const radios=[...document.querySelectorAll('input[name="travelZone"]')];
    if(!radios.length)return;
    const {field,select}=travelSelect('booking',value=>{
      const radio=radios.find(r=>r.value===value);
      if(!radio)return;
      radio.checked=true;
      radio.dispatchEvent(new Event('change',{bubbles:true}));
    });
    details.after(field);
    const sync=()=>{
      select.value=radios.find(r=>r.checked)?.value || '';
      field.hidden=!details.querySelector('[data-qty-item]');
    };
    new MutationObserver(sync).observe(details,{childList:true});
    sync();
  }

  function start() {
    const root = document.querySelector('[data-studio-configurator]');
    const calc = root?.ecoStudioConfigurator;
    if (calc && root.querySelector('.eco-room')) {
      studioZones(root);
      for (const list of [root.querySelector('.med-config-breakdown'),document.querySelector('.ec-cart-list ul')]) {
        observe(list,row => {
          const id = row.dataset.qtyItem || row.querySelector('[data-remove-item]')?.dataset.removeItem;
          if (!id) return;
          const item = calc.snapshot().items.find(i=>i.id===id);
          const group = window.EcoStudioConfig.groups.find(g=>g.ids.includes(id));
          if (!item || !group) return;
          const card = root.querySelector('[data-group="'+group.id+'"]');
          if (!card) return;
          const name = row.querySelector('span').textContent.replace(/^\d+\s*×\s*/,'');
          stepper(list,row,id,item.count,name,delta => {
            const variant = card.querySelector('[data-variant]');
            if (variant && variant.value !== id) {
              variant.value = id;
              variant.dispatchEvent(new Event('change',{bubbles:true}));
            }
            card.querySelector('[data-delta="'+delta+'"]').click();
          });
        });
      }
    }

    const details = document.getElementById('summaryDetails');
    if(details && window.EcoStudioConfig)bookingZones(details);
    observe(details,row => {
      const id = row.dataset.qtyItem;
      if (!id) return;
      const original = document.getElementById('count-'+id)?.closest('.config-item');
      const count = Number(original?.querySelector('.counter-value')?.textContent);
      const buttons = original?.querySelectorAll('.item-counter .counter-btn');
      if (!count || buttons?.length !== 2) return;
      stepper(details,row,id,count,original.querySelector('.item-name').textContent,
        delta => buttons[delta>0 ? 1 : 0].click());
    });
  }

  // The pending order stays separate from the current booking until explicit import.
  window.EcoQuantity = {
    review(list,selection,lines,render) {
      const holder=document.createElement('li');
      holder.className='ec-zone-row';
      const {field,select}=travelSelect('review',value=>{
        selection.travelZone=value;
        render();
        history.replaceState(history.state,'',location.pathname+location.search+window.EcoStudioConfig.encode(selection));
        list.querySelector('[data-travel="review"]')?.focus({preventScroll:true});
      });
      select.value=selection.travelZone;
      holder.append(field);
      list.append(holder);
      lines.forEach((line,index)=>{
        if (!line.itemId) return;
        const item = selection.items.find(i=>i.id===line.itemId);
        const row = list.children[index];
        const name = row.textContent.split(': ')[0].replace(/^\d+\s*×\s*/,'');
        stepper(list,row,item.id,item.count,name,delta=>{
          item.count += delta;
          render();
          const hash = window.EcoStudioConfig.encode(selection);
          history.replaceState(history.state,'',location.pathname+location.search+hash);
        },1);
      });
    }
  };
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();

// The site consent banner owns analytics. No identifiers, form data, address,
// appointment details, URL parameters or booking fragments enter these events.
(() => {
  'use strict';
  function send(event,fields={}){
    try{
      if(typeof window.gtag!=='function'||localStorage.getItem('eco_consent_v1')!=='granted')return false;
      const commands=window.dataLayer;
      if(!Array.isArray(commands))return false;
      let granted=false;
      for(let i=commands.length-1;i>=0;i--){
        const v=commands[i];
        if(v?.[0]==='consent' && v[2]?.analytics_storage){
          granted=v[2].analytics_storage==='granted';break;
        }
      }
      if(!granted)return false;
      window.gtag('event',event,{
        page_location:location.origin+location.pathname,
        site_language:document.documentElement.lang==='en'?'en':'hu',
        ...fields
      });
      return true;
    }catch{return false}
  }
  let quality='photo';
  window.ecoHome={
    attempt(){send('eco_tour_attempt')},
    tour(compact,ms){
      quality=compact?'compact':'full';
      send('eco_tour_ready',{tour_quality:quality,load_ms:Math.round(ms)});
    },
    view(room){
      if(['overview','lounge','dining','kitchen','study','suite','bedroom','children'].includes(room))
        send('eco_room_view',{room_name:room,tour_quality:quality});
    },
    fallback(){quality='photo';send('eco_tour_fallback')},
    suggest(key,action){
      if(!['armchair','cushion','mattress'].includes(key)||!['seen','opened','added','dismissed'].includes(action))return false;
      return send('eco_suggestion',{suggestion:key,action});
    },
    accepted(kind,value,gyor){
      if(!Number.isFinite(value)||value<0)return;
      if(kind==='booking'){send('generate_lead',{currency:'HUF',value,lead_type:'booking_request'});if(gyor===true)send('eco_gyor_confirmed');}
      else if(kind==='largeOrder')send('eco_quote_sent',{currency:'HUF',value});
    }
  };
  function init(){
    const root=document.querySelector('[data-studio-configurator]');
    const calc=root?.ecoStudioConfigurator;
    if(calc&&root.querySelector('.eco-room')){
      const catalog=new Map(window.EcoStudioConfig.catalog.map(p=>[p.id,p]));
      const mode=()=>root.querySelector('.loft-frame')?.hidden?'photo':quality;
      const line=(i,count=i.count)=>({item_id:i.id,item_name:catalog.get(i.id).label,quantity:count,price:catalog.get(i.id).price});
      const cartFields=()=>{
        const {total,discount}=calc.calculate();
        return {currency:'HUF',value:total,cart_discount:discount,tour_quality:mode(),items:calc.snapshot().items.map(i=>line(i))};
      };
      let previous=calc.snapshot();
      new MutationObserver(()=>{
        const state=calc.snapshot();
        const deltas={add_to_cart:[],remove_from_cart:[]};
        for(const entry of catalog.values()){
          const before=previous.items.find(i=>i.id===entry.id);
          const after=state.items.find(i=>i.id===entry.id);
          const delta=(after?.count||0)-(before?.count||0);
          if(delta)deltas[delta>0?'add_to_cart':'remove_from_cart'].push(line(after||before,Math.abs(delta)));
        }
        for(const [event,items] of Object.entries(deltas))if(items.length){
          const value=items.reduce((sum,i)=>sum+i.price*i.quantity,0);
          send(event,{currency:'HUF',value,items,tour_quality:mode()});
          if(event==='add_to_cart'&&location.pathname==='/karpittisztitas-gyor.html')send('eco_gyor_cart');
        }
        if(state.extras.length>previous.extras.length)send('eco_extra_added',{tour_quality:mode()});
        previous=state;
      }).observe(root.querySelector('.med-config-breakdown'),{childList:true});
      root.addEventListener('click',e=>{
        if(e.target.closest('[data-booking-handoff][href]')&&calc.snapshot().items.length)
          {send('begin_checkout',cartFields());if(location.pathname==='/karpittisztitas-gyor.html')send('eco_gyor_checkout');}
      },true);
      document.querySelector('.ec-cart-tab')?.addEventListener('click',()=>send('view_cart',cartFields()));
    }
    const panel=document.querySelector('.studio-handoff');
    if(panel){
      const imported=new MutationObserver(()=>{
        if(panel.isConnected&&!panel.querySelector('[data-studio-import]')&&panel.querySelector('[role=status]')?.textContent){
          send('eco_import_complete');imported.disconnect();
        }
      });
      if(panel.querySelector('[data-studio-import]'))imported.observe(panel,{childList:true,subtree:true});
    }
  }
  if(document.readyState==='complete')init();
  else window.addEventListener('DOMContentLoaded',()=>setTimeout(init,0),{once:true});
})();
