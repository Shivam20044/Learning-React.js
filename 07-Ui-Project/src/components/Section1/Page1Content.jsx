import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='px-18  h-[90vh] flex  items-center gap-10  py-10'>
        <LeftContent/>
        <RightContent users={props.users} />
        
    </div>
  )
}

export default Page1Content 