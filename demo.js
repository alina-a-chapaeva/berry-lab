const chart = document.querySelector('.chart');
const metrics = {Views:[120,265,430,810,1020,1240,1480],Comments:[2,4,10,14,16,19,24]};
function show(metric) {
  const values=metrics[metric];
  chart.replaceChildren(...values.map(value=>{
    const bar=document.createElement('div'), label=document.createElement('span');
    bar.className='bar';
    bar.style.height=(value/values[6]*83)+'%';
    label.textContent=value.toLocaleString('en-US');
    bar.append(label);return bar;
  }));
  chart.setAttribute('aria-label',metric+' by day since posting: '+values.join(', '));
  document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.value===metric)));
}
document.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>show(b.value)));
show('Views');
