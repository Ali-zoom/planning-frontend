import MakawenatDetailsForm from '@/componants/makawenat-details/MakawenatDetailsForm'
import React, { Suspense } from 'react'

const MakawenDetails = () => {
  return (
    <main className="myContainer mt-4">
        <Suspense>
        <MakawenatDetailsForm/>

        </Suspense>
    </main>
  )
}

export default MakawenDetails