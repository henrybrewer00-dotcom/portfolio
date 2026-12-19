;(() => {
 const box=document.querySelector('[data-name="Agent box"]')
 const examples=[
  ['Find sales teams looking for a new CRM','Maya Patel','new CRMs','VP Sales','We’re moving off our CRM','w23','Want a quick look at our migration checklist?'],
  ['Find founders hiring their first sales rep','Alex Diaz','sales hiring','Founder','Hiring our first AE this month','m14','Want the scorecard we use for first hires?'],
  ['Show me marketers asking about lead scoring','Nina Park','lead scoring','VP Marketing','How do you score inbound leads?','w45','Can I share a scoring model you can try?'],
  ['Find RevOps teams comparing data providers','Evan Reed','data vendors','VP RevOps','Who has the best data coverage?','m51','Would a sample of our coverage be useful?']
 ]
 const walker=document.createTreeWalker(box,NodeFilter.SHOW_TEXT)
 const nodes=[]
 while(walker.nextNode())nodes.push([walker.currentNode,walker.currentNode.nodeValue])
 let index=0
 function render(){
  const [prompt,full,topic,role,quote,image,message]=examples[index]
  for(const [node,original] of nodes){
   node.nodeValue=original.replace('Find RevOps leaders talking about offer testing',prompt)
    .replace('Sarah Chen',full).replace('Sarah',full.split(' ')[0])
    .replace('offer testing',topic).replace('VP RevOps',role)
    .replace('The real value of…',quote).replace('Same problem space. Worth a quick chat?',message)
  }
  for(const img of box.querySelectorAll('img[src*="/portrait/"]'))img.src='https://usefolio.sh/api/portrait/'+image
 }
 render()
 box.addEventListener('animationiteration',e=>{
  if(e.target!==box||e.animationName!=='wrap')return
  index=(index+1)%examples.length
  render()
 })
})()
