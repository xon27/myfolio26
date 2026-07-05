import { useProjectTransition } from '../context/ProjectTransitionContext'

export default function ProjectTransitionOverlay() {
  const { activeProject, overlayRef, panelRef, titleRef, curtainRef } = useProjectTransition()

  return (
    <div
      ref={overlayRef}
      className="proj-transition"
      aria-hidden="true"
    >
      <div ref={panelRef} className="proj-transition-panel" aria-hidden="true" />
      <div ref={titleRef} className="proj-transition-title">
        <span className="proj-transition-title-inner">{activeProject?.name}</span>
      </div>
      <div ref={curtainRef} className="proj-transition-curtain" />
    </div>
  )
}
