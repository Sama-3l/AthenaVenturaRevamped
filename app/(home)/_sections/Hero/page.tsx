"use client"
import React, { useEffect, useState } from 'react'
import Image from "next/image";
import { GradienBackground } from "../../../_components/gradient_background";
import styles from './hero.module.css';
import SelectedWorks from '../SelectedWorks/SelectedWorks';

type Mode = 'saas' | 'lifestyle'

const CONTENT: Record<Mode, { label: string; title: string[]; cta: string[] }> = {
    saas: {
        label: 'SaaS Concepts',
        title: ['In 45 days, your', 'idea to a branded,', 'live, launch-ready MVP', 'with real user feedback.'],
        cta: ['We can bring your app', 'idea in front of real users.'],
    },
    lifestyle: {
        label: 'Premium Lifestyle Products',
        title: ['In 90 days,', 'we build the', 'brand world needed', 'around your product.'],
        cta: ['Looking for someone to', 'guide your lifestyle brand?'],
    },
}

const MODES: Mode[] = ['saas', 'lifestyle']

/** Each word rises from below, one after another */
function AnimatedWords({ lines }: { lines: string[] }) {
    let index = 0
    return (
        <span aria-hidden="true">
            {lines.map((line) => (
                <span key={line} className="block">
                    {line.split(' ').map((word, i) => (
                        <React.Fragment key={i}>
                            {i > 0 && ' '}
                            <span className={styles.word} style={{ animationDelay: `${index++ * 60}ms` }}>
                                {word}
                            </span>
                        </React.Fragment>
                    ))}
                </span>
            ))}
        </span>
    )
}

function ButtonContent({ label, active }: { label: string, active: boolean }) {
    return (
        <>
            <span className={styles.title_dot} />
            <span className={`${styles.title_button} ${active ? styles.title_button_active : ''}`}>{label}</span>
        </>
    )
}

export default function HeroSection() {
    const [active, setActive] = useState<Mode>('saas')

    const formatter = new Intl.DateTimeFormat('en', { month: 'long' });
    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1);
    const [brand, setBrand] = useState<'deve' | 'paisa' | null>(null)

    const logoState = (name: 'deve' | 'paisa') => {
        if (!brand) return 'translate-x-0 scale-100'
        if (brand === name) {
            return `z-10 scale-[1.2] ${name === 'deve' ? 'translate-x-2.5' : '-translate-x-2.5'}`
        }
        return `z-0 scale-75 opacity-60 ${name === 'deve' ? '-translate-x-1.5' : 'translate-x-1.5'}`
    }

        const hoverProps = (name: 'deve' | 'paisa') => ({
        tabIndex: 0,
        'data-brand': name,
        // mouse: follow the pointer
        onPointerEnter: (e: React.PointerEvent) => {
            if (e.pointerType === 'mouse') setBrand(name)
        },
        onPointerLeave: (e: React.PointerEvent) => {
            if (e.pointerType === 'mouse') setBrand(null)
        },
        // touch and pen: tap to select
        onPointerUp: (e: React.PointerEvent) => {
            if (e.pointerType !== 'mouse') setBrand(name)
        },
        // keyboard only, so a mouse click doesn't count
        onFocus: (e: React.FocusEvent) => {
            if (e.currentTarget.matches(':focus-visible')) setBrand(name)
        },
        onBlur: () => setBrand(null),
    })

    useEffect(() => {
        const reset = (e: PointerEvent) => {
            if (!(e.target as Element).closest('[data-brand]')) setBrand(null)
        }
        document.addEventListener('pointerdown', reset)
        return () => document.removeEventListener('pointerdown', reset)
    }, [])

    const next = () => setActive((mode) => (mode === 'saas' ? 'lifestyle' : 'saas'))

    return (
        <section id="home">
            <div className="relative min-h-screen">
                <GradienBackground />
                <div className='flex flex-row justify-between w-full p-8 max-lg:p-6 max-sm:flex-col max-sm:gap-8'>
                    <div className={`w-full max-sm:order-2 ${styles.para}`}>
                        Branding, software, storefronts,<br />
                        marketing, content & ads, all in<br />
                        one place. We control as many<br />
                        variables as we can to consistently<br />
                        deliver results.
                    </div>
                    <div className='flex flex-col align-middle w-full items-center max-sm:order-1 max-sm:items-start'>
                        <div className='flex flex-col w-fit gap-6 max-lg:gap-4'>
                            <div className={`${styles.cta_note} w-fit`}>
                                <div className={styles.dot}></div>
                                <p>2 slots available for {formatter.format(nextMonth)}&apos;{String(nextMonth.getFullYear()).slice(-2)}</p>
                            </div>
                            <div className={`flex flex-row ${styles.trust_title} items-center gap-3 max-lg:gap-2 w-fit`}>
                                <div className='flex flex-row'>
                                    <div className={`relative flex bg-deve-primary w-9 h-9 max-lg:w-7 max-lg:h-7 shrink-0 items-center justify-center rounded-4xl border border-[#FFF9F2] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${logoState('deve')}`}>
                                        <Image src="/Deve/logo.svg" alt="" width={12} height={12} />
                                    </div>
                                    <div className={`relative flex bg-[#FF6D28] w-9 h-9 max-lg:w-7 max-lg:h-7 shrink-0 items-center justify-center rounded-4xl border border-[#FFF9F2] -ml-4 max-lg:-ml-3 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${logoState('paisa')}`}>
                                        <Image src="/PaisaRupay/logo.svg" alt="" width={12} height={12} />
                                    </div>
                                </div>
                                <div className='w-auto'>
                                    Currently working with{' '}
                                    <a href='https://deve.co.in/' target="_blank" rel="noopener noreferrer"><u className='cursor-pointer' {...hoverProps('deve')}>Devé</u></a>
                                    {' '}and{' '}
                                    <a href='https://paisarupay.com/' target="_blank" rel="noopener noreferrer"><u className='cursor-pointer' {...hoverProps('paisa')}>Paisa Rupay</u></a>
                                </div>
                            </div>

                            {/* Both titles share one grid cell, so the column never changes width */}
                            <div className='grid w-fit'>
                                {MODES.map((mode) => {
                                    // the hidden copy only holds the space, so it doesn't need to be a heading
                                    const Tag = mode === active ? 'h1' : 'div'
                                    return (
                                        <Tag
                                            key={mode}
                                            className={`col-start-1 row-start-1 ${styles.hero_title} ${mode === active ? '' : 'invisible'}`}
                                            aria-hidden={mode !== active}
                                            aria-label={mode === active ? CONTENT[mode].title.join(' ') : undefined}
                                        >
                                            {/* key restarts the animation on every switch */}
                                            <AnimatedWords key={`${mode}-${active}`} lines={CONTENT[mode].title} />
                                        </Tag>
                                    )
                                })}
                            </div>

                            <div className='flex flex-row flex-wrap w-fit gap-3 max-lg:gap-2 items-center'>
                                {MODES.map((mode) => (
                                    <button
                                        key={mode}
                                        type="button"
                                        className={styles.mode_button}
                                        aria-pressed={mode === active}
                                        onClick={() => setActive(mode)}
                                    >
                                        {mode === active ? (
                                            <>
                                                <span className={`${styles.layer} ${styles.base}`}>
                                                    <ButtonContent label={CONTENT[mode].label} active={true} />
                                                </span>
                                                <span
                                                    className={`${styles.layer} ${styles.fill}`}
                                                    aria-hidden="true"
                                                    onAnimationEnd={next}
                                                >
                                                    <ButtonContent label={CONTENT[mode].label} active={true} />
                                                </span>
                                            </>
                                        ) : (
                                            <span className={`${styles.layer} ${styles.base} opacity-40`}>
                                                <ButtonContent label={CONTENT[mode].label} active={false}/>
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-row w-full max-sm:hidden' />
                </div>

                <h2
                    className={`w-full px-4 text-center mt-25 max-lg:mt-20 max-sm:mt-10 ${styles.cta_title}`}
                    aria-label={CONTENT[active].cta.join(' ')}
                >
                    <AnimatedWords key={active} lines={CONTENT[active].cta} />
                </h2>                

                {/* The floating CTA buttons line themselves up with this spot (40px below the title) */}
                <div id="cta-anchor" className="mt-10 max-sm:mt-6 h-12" />

                <div className="relative z-10 w-full pt-10 max-sm:pt-12 pb-32">
                    <SelectedWorks />
                </div>
            </div>
        </section>
    )
}