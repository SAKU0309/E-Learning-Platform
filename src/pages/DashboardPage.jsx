import React, { useEffect, useState } from 'react'
const mockFetch = async (path) => {
await new Promise((r) => setTimeout(r, 300))
if (path === '/api/courses')
return [
{ id: 101, title: 'Intro to React', progress: 0.7, instructor: 'Dr. Rao' },
{ id: 102, title: 'Data Structures', progress: 0.42, instructor: 'Prof. Kim' },
]
if (path === '/api/quiz-results')
return [
{ courseId: 101, score: 88, date: '2025-08-10' },
]
if (path === '/api/recommendations')
return [
{ id: 201, title: 'Advanced React Patterns' },
]
return []
}


export default function DashboardPage() {
const [courses, setCourses] = useState([])
const [results, setResults] = useState([])
const [recs, setRecs] = useState([])


useEffect(() => {
(async () => {
setCourses(await mockFetch('/api/courses'))
setResults(await mockFetch('/api/quiz-results'))
setRecs(await mockFetch('/api/recommendations'))
})()
}, [])


return (
<main className="layout">
<div className="main-col">
<CoursesPanel courses={courses} />
</div>
<aside className="side-col">
<QuizResults results={results} courses={courses} />
<Recommendations recs={recs} />
</aside>
</main>
)
}