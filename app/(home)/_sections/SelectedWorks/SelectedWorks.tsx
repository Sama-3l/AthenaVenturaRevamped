import React from 'react'
import styles from './selected_works.module.css'
import SolutionTag from '../WhatWeDid/_components/solution_tag'
import ImageCarousel from '../WhatWeDid/_components/image_carousel/image_carousel'

export default function SelectedWorks() {
  return (
    <div className='flex flex-col gap-6'>
        <h2 className={styles.hero_title}>Selected Works</h2>
        <div className='-mx-8'>
            <ImageCarousel dimension={400} images={["/PaisaRupay/paisa_rupay_showcase_1.png", "/Cricklo/cricklo_1.png", "/Oruphones/oruphones_2.png", "/District/district_1.png", "/BetterSplit/bettersplit_image.png"]}/> 
        </div>
    </div>
  )
}
