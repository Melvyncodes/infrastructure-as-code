import { plan } from './plan.mjs';
const select = id => document.getElementById(id);
let current = 2;
function draw() {
  const target = Number(select('desired').value);
  const rows = plan(current, target);
  select('target').value = target;
  select('current').textContent = 'Applied inventory: ' + current;
  select('slots').replaceChildren(...rows.map(({name, action}) => {
    const tile = document.createElement('li');
    tile.className = action.toLowerCase();
    const caption = document.createElement('small');
    caption.textContent = action;
    tile.append(name, caption);
    return tile;
  }));
  select('summary').textContent = ['Create','Keep','Remove'].map(action =>
    action + ' ' + rows.filter(row => row.action === action).length).join(' · ');
  select('apply').disabled = target === current;
}
select('desired').addEventListener('input', draw);
select('apply').addEventListener('click', () => {
  current = Number(select('desired').value);
  draw();
});
draw();

const revert=document.createElement('button');
revert.id='revert';
revert.type='button';
revert.textContent='Discard preview';
select('apply').after(revert);
revert.onclick=()=>{
 select('desired').value=String(current);
 draw();
 select('desired').focus();
};
const reflect=()=>{revert.disabled=select('apply').disabled;};
new MutationObserver(reflect).observe(select('apply'),{attributes:true,attributeFilter:['disabled']});
reflect();
