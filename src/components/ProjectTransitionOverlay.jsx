import { useProjectTransition } from '../context/ProjectTransitionContext'

export default function ProjectTransitionOverlay() {
  const { transitionMeta, overlayRef, panelRef, titleRef, curtainRef } = useProjectTransition()

  return (
    <div ref={overlayRef} className="proj-transition" aria-hidden="true">
      <div ref={panelRef} className="proj-transition-panel" aria-hidden="true" />
      <div ref={titleRef} className="proj-transition-title">
        <div className="proj-transition-title-block">
          {transitionMeta.num ? (
            <span className="proj-transition-num">{transitionMeta.num}</span>
          ) : null}
          <span className="proj-transition-title-inner">{transitionMeta.title}</span>
        </div>
      </div>
      <div ref={curtainRef} className="proj-transition-curtain" />
    </div>
  )
}
