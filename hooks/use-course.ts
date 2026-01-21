import { useEffect, useState, useCallback } from "react"
import { courseService, Course, Lesson, UserProgress } from "@/lib/services/course-service"
import { useUser } from "./use-user"

export type CourseState = {
    course: Course | null
    lessons: Lesson[]
    progress: UserProgress[]
    loading: boolean
    error: Error | null
}

export function useCourse(courseId: string) {
    const { user } = useUser()
    const [state, setState] = useState<CourseState>({
        course: null,
        lessons: [],
        progress: [],
        loading: true,
        error: null
    })

    const fetchCourseData = useCallback(async () => {
        try {
            setState(prev => ({ ...prev, loading: true, error: null }))

            const [courseData, lessonsData] = await Promise.all([
                courseService.getCourseById(courseId),
                courseService.getLessons(courseId)
            ])

            if (!courseData) {
                throw new Error("Course not found")
            }

            let progressData: UserProgress[] = []
            if (user) {
                progressData = await courseService.getUserProgress(user.id, courseId)
            }

            setState({
                course: courseData,
                lessons: lessonsData,
                progress: progressData,
                loading: false,
                error: null
            })
        } catch (err) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: err instanceof Error ? err : new Error("Failed to fetch course")
            }))
        }
    }, [courseId, user])

    useEffect(() => {
        if (courseId) {
            fetchCourseData()
        }
    }, [courseId, fetchCourseData])

    return {
        ...state,
        refresh: fetchCourseData
    }
}
