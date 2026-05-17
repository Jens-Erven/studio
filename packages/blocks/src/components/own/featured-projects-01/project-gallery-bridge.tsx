"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

import type { FeaturedProjects01Item } from "./types"

type ProjectGalleryController = {
  openById: (projectId: string) => void
}

type FeaturedProjectGalleryBridgeContextValue = {
  registerController: (controller: ProjectGalleryController | null) => void
  openProject: (projectId: string) => void
  setSectionId: (sectionId: string) => void
}

const FeaturedProjectGalleryBridgeContext =
  createContext<FeaturedProjectGalleryBridgeContextValue | null>(null)

function parseProjectIdFromHash(sectionId: string): string | null {
  if (typeof window === "undefined") return null

  const raw = window.location.hash.slice(1)
  const queryIndex = raw.indexOf("?")
  const hashSection = queryIndex >= 0 ? raw.slice(0, queryIndex) : raw
  if (hashSection !== sectionId) return null

  const params = new URLSearchParams(queryIndex >= 0 ? raw.slice(queryIndex + 1) : "")
  return params.get("project")
}

export type FeaturedProjectGalleryBridgeProviderProps = {
  children: ReactNode
  /** Matches `sectionId` on FeaturedProjects01. */
  defaultSectionId?: string
}

export function FeaturedProjectGalleryBridgeProvider({
  children,
  defaultSectionId = "projects",
}: FeaturedProjectGalleryBridgeProviderProps) {
  const controllerRef = useRef<ProjectGalleryController | null>(null)
  const sectionIdRef = useRef(defaultSectionId)
  const [sectionId, setSectionIdState] = useState(defaultSectionId)

  const setSectionId = useCallback((nextSectionId: string) => {
    sectionIdRef.current = nextSectionId
    setSectionIdState(nextSectionId)
  }, [])

  const openProject = useCallback((projectId: string) => {
    document.getElementById(sectionIdRef.current)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })

    controllerRef.current?.openById(projectId)

    const hash = `${sectionIdRef.current}?project=${encodeURIComponent(projectId)}`
    window.history.replaceState(null, "", `${window.location.pathname}#${hash}`)
  }, [])

  const registerController = useCallback((controller: ProjectGalleryController | null) => {
    controllerRef.current = controller

    if (!controller) return

    const projectId = parseProjectIdFromHash(sectionIdRef.current)
    if (!projectId) return

    document.getElementById(sectionIdRef.current)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
    controller.openById(projectId)
  }, [])

  const tryOpenFromHash = useCallback(() => {
    const projectId = parseProjectIdFromHash(sectionIdRef.current)
    if (!projectId) return
    controllerRef.current?.openById(projectId)
  }, [])

  useEffect(() => {
    sectionIdRef.current = sectionId
    tryOpenFromHash()
  }, [sectionId, tryOpenFromHash])

  useEffect(() => {
    const onHashChange = () => {
      const projectId = parseProjectIdFromHash(sectionIdRef.current)
      if (!projectId) return

      document.getElementById(sectionIdRef.current)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      controllerRef.current?.openById(projectId)
    }

    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  return (
    <FeaturedProjectGalleryBridgeContext.Provider
      value={{ registerController, openProject, setSectionId }}
    >
      {children}
    </FeaturedProjectGalleryBridgeContext.Provider>
  )
}

export function useFeaturedProjectGalleryBridge() {
  const context = useContext(FeaturedProjectGalleryBridgeContext)
  if (!context) {
    throw new Error(
      "useFeaturedProjectGalleryBridge must be used within FeaturedProjectGalleryBridgeProvider"
    )
  }
  return context
}

export function useFeaturedProjectGalleryBridgeOptional() {
  return useContext(FeaturedProjectGalleryBridgeContext)
}

export function findFeaturedProjectById(
  projects: FeaturedProjects01Item[],
  projectId: string
): FeaturedProjects01Item | undefined {
  return projects.find((project) => project.id === projectId)
}
