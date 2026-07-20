type ConceptBrandSystemProps = {
  className: string
  flavorLabels: readonly string[]
  testId?: string
}

export function ConceptBrandSystem({ className, flavorLabels, testId }: ConceptBrandSystemProps) {
  return (
    <div aria-label="竞赛概念商标体系" className={className} data-testid={testId} role="group">
      <span className="concept-parent-brand">元气森林</span>
      <div className="concept-family-mark">
        <strong>轻气候</strong>
        <span>LIGHT CLIMATE</span>
      </div>
      <small className="concept-trademark-note">竞赛概念商标体系</small>
      <ul aria-label="概念口味">
        {flavorLabels.map((flavor) => <li key={flavor}>{flavor}</li>)}
      </ul>
    </div>
  )
}
