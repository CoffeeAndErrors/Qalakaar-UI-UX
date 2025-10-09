import React from 'react'
import Sidebar from '../../../common/Sidebar'
import UserAvatar from '../../../common/userAvatar'
const coordinatorDashboard = () => {
  return (
   <div>
      <Sidebar></Sidebar>
      <div className="fixed top-4 right-4">
    <UserAvatar size={40} />
  </div>
    </div>
  )
}

export default coordinatorDashboard
