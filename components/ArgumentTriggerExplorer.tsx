'use client'

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"

const triggers = [
{
title: "Feeling Criticised",
insight:
"When we feel criticised, our brain moves quickly into defence mode.",
stage: "Interpretation"
},
{
title: "Money Conversations",
insight:
"Financial stress activates deep security fears.",
stage: "Emotional Surge"
},
{
title: "Feeling Ignored",
insight:
"When we feel unseen, even small comments can feel like rejection.",
stage: "Trigger"
},
{
title: "Different Expectations",
insight:
"Arguments often begin when expectations are not spoken clearly.",
stage: "Interpretation"
},
{
title: "Emotional Overload",
insight:
"When stress is already high, reactions become faster.",
stage: "Reaction"
}
]

export default function ArgumentTriggerExplorer(){

const [selected,setSelected] = useState<number | null>(null)

return(

<section className="max-w-4xl mx-auto px-6 py-20 text-center">

<p className="text-xs font-semibold tracking-widest uppercase text-amber-600 mb-2">
Interactive Reflection
</p>

<h3 className="font-serif text-3xl text-slate-900 mb-4">
What Usually Starts Your Arguments?
</h3>

<p className="text-slate-600 max-w-xl mx-auto mb-12">
Many conflicts begin with small emotional triggers.
Select what feels closest to your experience.
</p>

<div className="grid md:grid-cols-3 gap-6">

{triggers.map((t,i)=>(
<motion.button
key={i}
whileHover={{y:-4}}
onClick={()=>setSelected(i)}
className={`p-6 rounded-2xl border text-left transition
${selected===i
? "border-amber-400 bg-amber-50"
: "border-slate-200 bg-white hover:border-amber-300"}
`}
>

<h4 className="font-semibold text-slate-900 mb-2">
{t.title}
</h4>

<p className="text-sm text-slate-600">
{t.insight}
</p>

</motion.button>
))}

</div>

{selected !== null && (

<motion.div
initial={{opacity:0,y:10}}
animate={{opacity:1,y:0}}
className="mt-12 bg-white border border-amber-200 rounded-2xl p-8 shadow"
>

<p className="text-slate-600 mb-4">
This trigger usually escalates during the stage:
</p>

<p className="text-lg font-semibold text-amber-700 mb-6">
{triggers[selected].stage}
</p>

<Link
href="/argument-lab"
className="inline-flex px-6 py-3 rounded-xl
bg-gradient-to-r from-amber-500 to-orange-500
text-white font-semibold"
>
Explore the Argument Lab
</Link>

</motion.div>

)}

</section>

)
}