import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/src/components/ui/accordion'
import { Clock, CreditCard, Dumbbell, ShieldCheck, Zap } from 'lucide-react'

type FAQItem = {
    id: string
    icon: React.ReactNode
    question: string
    answer: string
}

export default function FAQsThree() {
    const faqItems: FAQItem[] = [
        {
            id: 'item-1',
            icon: <Clock size={16} />,
            question: 'What are your gym hours?',
            answer: 'Elite Fitness is open Mon-Sat from 5:00 AM to 11:00 PM and Sundays from 7:00 AM to 5:00 PM. We also offer early morning specialized camps starting at 6 AM.',
        },
        {
            id: 'item-2',
            icon: <CreditCard size={16} />,
            question: 'How do membership payments work?',
            answer: 'Membership fees are typically charged on a monthly cycle. We accept UPI, Credit Cards, and Cash. You can set up auto-pay at the front desk for a 5% discount on annual plans.',
        },
        {
            id: 'item-3',
            icon: <Dumbbell size={16} />,
            question: 'Can I bring a guest?',
            answer: 'Yes! Platinum members get 2 guest passes per month. Basic members can bring a guest for a nominal fee of ₹200 per day.',
        },
        {
            id: 'item-4',
            icon: <ShieldCheck size={16} />,
            question: 'What is your hygiene protocol?',
            answer: 'We maintain a strict hygiene policy. All equipment is sanitized every 2 hours, and we require all members to carry a personal gym towel and clean indoor-only shoes.',
        },
        {
            id: 'item-5',
            icon: <Zap size={16} />,
            question: 'Are personal trainers certified?',
            answer: 'Absolutely. 100% of our trainers hold certifications from recognized fitness associations. They undergo regular training in the latest exercise sciences and nutrition.',
        },
    ]

    return (
        <section className="bg-zinc-900/30 py-20">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="flex flex-col gap-10 md:flex-row md:gap-16">
                    <div className="md:w-1/3">
                        <div className="sticky top-24">
                            <h2 className="mt-4 text-4xl font-black italic uppercase text-white leading-none">
                                Frequently <br/> <span className="text-[#CCFF00]">Asked</span> Questions
                            </h2>
                            <p className="text-zinc-500 mt-6 text-sm font-medium">
                                Can't find what you're looking for? Reach out to our
                                <a
                                    href="#contact"
                                    className="text-[#CCFF00] font-bold hover:underline ml-1">
                                    support squad
                                </a>
                            </p>
                        </div>
                    </div>
                    <div className="md:w-2/3">
                        <Accordion
                            type="single"
                            collapsible
                            className="w-full space-y-3">
                            {faqItems.map((item) => (
                                <AccordionItem
                                    key={item.id}
                                    value={item.id}
                                    className="bg-black/40 shadow-xl rounded-2xl border border-zinc-800 px-6 overflow-hidden">
                                    <AccordionTrigger className="cursor-pointer items-center py-6 hover:no-underline group">
                                        <div className="flex items-center gap-4">
                                            <div className="flex size-8 bg-zinc-900 border border-zinc-800 rounded-lg items-center justify-center text-[#CCFF00] group-data-[state=open]:bg-[#CCFF00] group-data-[state=open]:text-black transition-colors">
                                                {item.icon}
                                            </div>
                                            <span className="text-sm font-black uppercase italic tracking-tight text-white group-data-[state=open]:text-[#CCFF00] transition-colors">{item.question}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-6">
                                        <div className="pl-12">
                                            <p className="text-sm text-zinc-400 font-medium leading-relaxed">{item.answer}</p>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    )
}
