import React from 'react'

const page = () => {
  return (
    <div>
      <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md: md:rounded-none rounded-full mx-auto" src="/zaibe.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Aurang zaib jappa Tehsil Bhowana District Chiniot Student PAIB My Course Trainer Sir Mian Asif langra Sahb.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Zaibe jappa
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, Mian asif langra sahb
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page
