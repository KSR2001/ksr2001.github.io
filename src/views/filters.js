import { allCategory, filterGroups } from '../data/categories';

export function renderFilters({ tr, esc }, group, active, label) {
  const attribute = group === 'projects' ? 'data-filter' : group === 'research' ? 'data-research-filter' : 'data-category';
  return `<div class="filters" ${group === 'projects' ? 'id="filters"' : ''} data-filter-group="${group}" role="group" aria-label="${esc(label)}">
    ${[allCategory, ...filterGroups[group]].map(({ id, title }) =>
      `<button type="button" class="filter" ${attribute}="${esc(id)}" data-filter-value="${esc(id)}" aria-pressed="${active === id}">${esc(tr(title))}</button>`).join('')}
  </div>`;
}
