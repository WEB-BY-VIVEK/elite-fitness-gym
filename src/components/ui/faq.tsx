export default function FAQs() {
    return (
        <section className="scroll-py-16 py-16 md:scroll-py-32 md:py-32 bg-zinc-950">
            <div className="mx-auto max-w-5xl px-6">
                <div className="grid gap-y-12 px-2 lg:[grid-template-columns:1fr_auto]">
                    <div className="text-center lg:text-left">
                        <h2 className="mb-4 text-3xl font-black italic uppercase md:text-4xl text-white">
                            Frequently <br className="hidden lg:block" /> Asked <br className="hidden lg:block" />
                            Questions
                        </h2>
                        <p className="text-zinc-500 font-bold uppercase text-xs tracking-widest">Everything you need to know to start your journey.</p>
                    </div>

                    <div className="divide-y divide-zinc-800 divide-dashed sm:mx-auto sm:max-w-lg lg:mx-0">
                        <div className="pb-6">
                            <h3 className="font-black italic uppercase text-[#CCFF00]">What is the refund policy?</h3>
                            <p className="text-zinc-400 mt-4 text-sm font-medium">We offer a 3-day trial period. If you are not satisfied with the gym atmosphere, you can request a cancellation of your initial membership within 3 days.</p>

                            <ol className="list-outside list-decimal space-y-2 pl-4 mt-4">
                                <li className="text-zinc-500 text-xs font-medium">To request a refund, please visit our front desk with your membership ID.</li>
                                <li className="text-zinc-500 text-xs font-medium">Refunds will be processed to the original payment method within 5-7 business days.</li>
                                <li className="text-zinc-500 text-xs font-medium">Please note that joining fees are non-refundable.</li>
                            </ol>
                        </div>
                        <div className="py-6">
                            <h3 className="font-black italic uppercase text-[#CCFF00]">How do I cancel my subscription?</h3>
                            <p className="text-zinc-400 mt-4 text-sm font-medium">You can pause or cancel your subscription at any time by visiting the front desk or using our member portal on the website.</p>
                        </div>
                        <div className="py-6">
                            <h3 className="font-black italic uppercase text-[#CCFF00]">Can I upgrade my plan?</h3>
                            <p className="text-zinc-400 my-4 text-sm font-medium">Yes, you can upgrade from Basic to Premium at any time. We simple charge the pro-rated difference.</p>
                            <ul className="list-outside list-disc space-y-2 pl-4">
                                <li className="text-zinc-500 text-xs font-medium">Upgrades take effect immediately.</li>
                                <li className="text-zinc-500 text-xs font-medium">You'll get instant access to personal training and specialized classes.</li>
                            </ul>
                        </div>
                        <div className="py-6">
                            <h3 className="font-black italic uppercase text-[#CCFF00]">Do you offer personal training?</h3>
                            <p className="text-zinc-400 mt-4 text-sm font-medium">Yes! All our trainers are certified pros. You can book a assessment session right now via the appointment form above.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
