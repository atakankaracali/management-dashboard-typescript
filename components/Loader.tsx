'use client'
import React from 'react'

import CircularProgress from '@mui/material/CircularProgress'

export default function Loader() {
  return (
    <div className="flex items-center justify-center gap-2 py-6 text-m text-primary">
      <CircularProgress size={20} />
      <span>Loading...</span>
    </div>
  )
}
