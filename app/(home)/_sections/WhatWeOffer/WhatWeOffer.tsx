import PageHeader from '@/app/_components/page_header'
import React from 'react'
import PackageCard from './_components/PackageCard/PackageCard'

export default function WhatWeOffer() {
  return (
    <div className='pb-24'>
      <PageHeader title="What we offer" className="text-(--color-foreground) border-(--color-foreground) pt-12" />
      <div className='py-8 md:py-16 sm:px-6 px-4'>
        <p className='font-(family-name:--font-fustat) tracking-[-0.5%] text-[12px] sm:text-[16px]'>Every engagement starts with a scoping call. Prices are starting points.</p>
        <div className='lg:items-start columns-1 sm:columns-2 gap-4 pt-6 lg:grid lg:grid-cols-4 lg:gap-4'>
          <PackageCard title="Branding" deadline={'2-4 weeks'} description={'Curating first impressions.'} core={{
            "Core": [
              "Logo Suite",
              "Typography",
              "Brand Strategy",
              "Brand Patterns",
              "Brand Concepts",
              "Visual Direction",
              "Brand Guidelines",
              "Creative Direction",
              "Brand Moodboards",
              "Photography Direction",
              "Comprehensive Color Palette",
            ]
          }} expansion={[]} setBudget={true} amount={'$699'} />
          <PackageCard title="Web Solutions" deadline={'3-10 weeks'} description={'Get me some internet money.'} core={{
            "Core": [
              "5-7 Pages",
              "Basic SEO",
              "Custom Backend Setup",
              "Contact Form/Lead Capture",
              "GA4 + Search Console Setup",
              "Custom Responsive UI Design",
              "Webflow/Framer Development",
            ]
          }} expansion={[
            "Advanced SEO",
            "Third-party integrations",
            "Custom Web App Development",
            "E-Commerce Shopify Development",
            "Multi-language/multi-region support"
          ]} amount={'$999'} />
          <PackageCard title="App Curator" deadline={'8-12 weeks'} description={'An app built to run itself.'} core={{
            "Core": [
              "QA Testing",
              "Push Notifications",
              "Business-led Core Features",
              "On-Brand Custom UI Design",
              "No-Code Control-Room Dashboard",
              "Landing Page + Waitlist to launch from",
              "Cross-Platform Build (iOS & Android)",
              "App Release & Deployment Strategy",
            ]
          }} expansion={[
            "Control-Room access control for team members",
            "Complex logic engines",
            "Automated Shipping Pipelines",
            "Secure payment & subscriptions",
            "SDK Development",
            "Multi-sided platforms",
            "Third-party integrations"
          ]} amount={'$2,499'} />
          <PackageCard title="Monolith" deadline={'20-26 weeks'} description={'Make me one with everything.'} core={{
            "Core": [
              "Everything in Branding core",
              "Everything in App Curator core",
              "Everything in Web Solutions core",
              "Unified brand, app & web design system",
              "Single dedicated project lead",
            ]
          }} expansion={[
            "Control-Room access control for team members",
            "Complex logic engines",
            "Automated Shipping Pipelines",
            "Secure payment & subscriptions",
            "Multi-sided platforms",
            "Dynamic Content",
            "E-com Shopify Development",
            "Advanced SEO",
            "Custom Web App Development",
            "Third-party integrations",
            "Multi-language/multi-region support"
          ]} amount={'$3,999'} main={true} />
        </div>
      </div>
    </div>
  )
}