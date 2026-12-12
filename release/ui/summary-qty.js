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

  function start() {
    const root = document.querySelector('[data-studio-configurator]');
    const calc = root?.ecoStudioConfigurator;
    if (calc && root.querySelector('.eco-room')) {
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
